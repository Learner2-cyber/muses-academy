import os
from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
from flask_jwt_extended import JWTManager, verify_jwt_in_request, get_jwt_identity
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address
from config import Config
from models import db


def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

    db.init_app(app)
    jwt = JWTManager(app)
    CORS(app, origins=app.config['CORS_ORIGINS'], supports_credentials=True)

    limiter = Limiter(
        key_func=get_remote_address,
        app=app,
        default_limits=[],
        storage_uri='memory://',
    )

    from routes.auth import auth_bp
    from routes.posts import posts_bp
    from routes.comments import comments_bp
    from routes.users import users_bp
    from routes.admin import admin_bp
    from routes.categories import categories_bp

    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(posts_bp, url_prefix='/api/posts')
    app.register_blueprint(comments_bp, url_prefix='/api')
    app.register_blueprint(users_bp, url_prefix='/api/users')
    app.register_blueprint(admin_bp, url_prefix='/api/admin')
    app.register_blueprint(categories_bp, url_prefix='/api/categories')

    @app.route('/api/upload', methods=['POST'])
    def upload_file():
        try:
            verify_jwt_in_request()
            user_id = int(get_jwt_identity())
        except Exception:
            return jsonify({'error': 'Authentication required'}), 401

        if 'file' not in request.files:
            return jsonify({'error': 'No file provided'}), 400

        file = request.files['file']
        if not file or file.filename == '':
            return jsonify({'error': 'No file selected'}), 400

        from utils.helpers import save_upload, allowed_file
        filename = file.filename.lower()
        file_type = request.form.get('type', 'image')

        if not allowed_file(filename, file_type):
            return jsonify({'error': 'File type not allowed'}), 400

        url = save_upload(file, user_id)
        base = request.host_url.rstrip('/')
        full_url = f'{base}{url}'
        return jsonify({'url': full_url, 'path': url}), 200

    @app.route('/uploads/<path:filename>')
    def serve_upload(filename):
        return send_from_directory(app.config['UPLOAD_FOLDER'], filename)

    @app.errorhandler(404)
    def not_found(e):
        return jsonify({'error': 'Resource not found'}), 404

    @app.errorhandler(403)
    def forbidden(e):
        return jsonify({'error': 'Forbidden'}), 403

    @app.errorhandler(413)
    def too_large(e):
        return jsonify({'error': 'File too large. Maximum size is 50MB'}), 413

    @app.errorhandler(500)
    def internal_error(e):
        db.session.rollback()
        return jsonify({'error': 'Internal server error'}), 500

    @app.errorhandler(429)
    def rate_limit_exceeded(e):
        return jsonify({'error': 'Too many requests. Please slow down.'}), 429

    with app.app_context():
        db.create_all()
        _seed_data()

    return app


def _seed_data():
    from models import User, Category

    admin = User.query.filter_by(email='admin@musesacademy.com').first()
    if not admin:
        admin = User(
            username='admin',
            email='admin@musesacademy.com',
            full_name='Site Administrator',
            role='admin',
        )
        admin.set_password('Admin123!')
        db.session.add(admin)
        print('[Muses] Admin user created: admin@musesacademy.com / Admin123!')

    default_categories = [
        ('Visual Arts', 'visual-arts', 'Painting, drawing, sculpture and visual creations', '#C8860A'),
        ('Photography', 'photography', 'Capture the world through your lens', '#E8A020'),
        ('Music', 'music', 'Compositions, lyrics and musical journeys', '#F5C842'),
        ('Writing', 'writing', 'Poetry, prose and literary works', '#7B4A1E'),
        ('Digital Art', 'digital-art', 'NFTs, 3D art and digital creations', '#FFD580'),
        ('Film & Video', 'film-video', 'Cinematography and video art', '#5C3515'),
    ]

    for name, slug, desc, color in default_categories:
        if not Category.query.filter_by(slug=slug).first():
            cat = Category(name=name, slug=slug, description=desc, color=color)
            db.session.add(cat)

    db.session.commit()


if __name__ == '__main__':
    app = create_app()
    app.run(debug=True, port=5001, host='0.0.0.0')
