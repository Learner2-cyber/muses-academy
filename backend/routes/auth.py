import re
from flask import Blueprint, request, jsonify
from flask_jwt_extended import (
    create_access_token, jwt_required, get_jwt_identity
)
from models import db, User
from utils.helpers import validate_password, sanitize_text, save_upload, allowed_file

auth_bp = Blueprint('auth', __name__)


@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    if not data:
        return jsonify({'error': 'No data provided'}), 400

    username = sanitize_text(data.get('username', ''))
    email = sanitize_text(data.get('email', ''))
    password = data.get('password', '')
    full_name = sanitize_text(data.get('full_name', ''))

    if not username or not email or not password:
        return jsonify({'error': 'Username, email, and password are required'}), 400

    if not re.match(r'^[a-zA-Z0-9_]{3,50}$', username):
        return jsonify({'error': 'Username must be 3-50 chars, letters/numbers/underscore only'}), 400

    if not re.match(r'^[^@]+@[^@]+\.[^@]+$', email):
        return jsonify({'error': 'Invalid email address'}), 400

    ok, msg = validate_password(password)
    if not ok:
        return jsonify({'error': msg}), 400

    if User.query.filter_by(username=username).first():
        return jsonify({'error': 'Username already taken'}), 409

    if User.query.filter_by(email=email).first():
        return jsonify({'error': 'Email already registered'}), 409

    user = User(username=username, email=email, full_name=full_name)
    user.set_password(password)
    db.session.add(user)
    db.session.commit()

    token = create_access_token(identity=str(user.id))
    return jsonify({
        'message': 'Account created successfully',
        'token': token,
        'user': user.to_dict(include_private=True)
    }), 201


@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    if not data:
        return jsonify({'error': 'No data provided'}), 400

    email = data.get('email', '').strip()
    password = data.get('password', '')

    if not email or not password:
        return jsonify({'error': 'Email and password are required'}), 400

    user = User.query.filter_by(email=email).first()
    if not user or not user.check_password(password):
        return jsonify({'error': 'Invalid email or password'}), 401

    if user.is_blocked:
        return jsonify({'error': 'Your account has been blocked. Contact support.'}), 403

    token = create_access_token(identity=str(user.id))
    return jsonify({
        'message': 'Login successful',
        'token': token,
        'user': user.to_dict(include_private=True)
    }), 200


@auth_bp.route('/logout', methods=['POST'])
@jwt_required()
def logout():
    return jsonify({'message': 'Logged out successfully'}), 200


@auth_bp.route('/me', methods=['GET'])
@jwt_required()
def me():
    user_id = int(get_jwt_identity())
    user = User.query.get(user_id)
    if not user:
        return jsonify({'error': 'User not found'}), 404
    return jsonify({'user': user.to_dict(include_private=True)}), 200


@auth_bp.route('/profile', methods=['PUT'])
@jwt_required()
def update_profile():
    user_id = int(get_jwt_identity())
    user = User.query.get(user_id)
    if not user:
        return jsonify({'error': 'User not found'}), 404

    if request.content_type and 'multipart/form-data' in request.content_type:
        full_name = sanitize_text(request.form.get('full_name', user.full_name))
        bio = sanitize_text(request.form.get('bio', user.bio))
        profile_file = request.files.get('profile_picture')
        if profile_file and allowed_file(profile_file.filename, 'image'):
            path = save_upload(profile_file, user_id, 'avatars')
            user.profile_picture = path
    else:
        data = request.get_json() or {}
        full_name = sanitize_text(data.get('full_name', user.full_name))
        bio = sanitize_text(data.get('bio', user.bio))

    user.full_name = full_name
    user.bio = bio
    db.session.commit()

    return jsonify({'message': 'Profile updated', 'user': user.to_dict(include_private=True)}), 200


@auth_bp.route('/change-password', methods=['POST'])
@jwt_required()
def change_password():
    user_id = int(get_jwt_identity())
    user = User.query.get(user_id)
    if not user:
        return jsonify({'error': 'User not found'}), 404

    data = request.get_json() or {}
    old_password = data.get('old_password', '')
    new_password = data.get('new_password', '')

    if not user.check_password(old_password):
        return jsonify({'error': 'Current password is incorrect'}), 401

    ok, msg = validate_password(new_password)
    if not ok:
        return jsonify({'error': msg}), 400

    user.set_password(new_password)
    db.session.commit()
    return jsonify({'message': 'Password changed successfully'}), 200
