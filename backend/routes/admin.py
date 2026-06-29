from datetime import datetime, timedelta
from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from sqlalchemy import func
from models import db, User, Post, Comment, Category, Notification
from utils.decorators import admin_required
from utils.helpers import sanitize_text, validate_password, generate_random_password, paginate_query

admin_bp = Blueprint('admin', __name__)


@admin_bp.route('/stats', methods=['GET'])
@admin_required
def get_stats():
    today = datetime.utcnow().date()
    week_ago = datetime.utcnow() - timedelta(days=7)

    total_users = User.query.count()
    total_posts = Post.query.count()
    blocked_posts = Post.query.filter_by(status='blocked').count()
    new_users_today = User.query.filter(func.date(User.created_at) == today).count()
    new_posts_today = Post.query.filter(func.date(Post.created_at) == today).count()

    posts_per_day = []
    for i in range(6, -1, -1):
        day = datetime.utcnow() - timedelta(days=i)
        count = Post.query.filter(func.date(Post.created_at) == day.date()).count()
        posts_per_day.append({'date': day.strftime('%b %d'), 'count': count})

    category_dist = []
    for cat in Category.query.all():
        count = Post.query.filter_by(category_id=cat.id, status='published').count()
        category_dist.append({'name': cat.name, 'count': count, 'color': cat.color})

    return jsonify({
        'total_users': total_users,
        'total_posts': total_posts,
        'blocked_posts': blocked_posts,
        'new_users_today': new_users_today,
        'new_posts_today': new_posts_today,
        'posts_per_day': posts_per_day,
        'category_distribution': category_dist,
    }), 200


@admin_bp.route('/users', methods=['GET'])
@admin_required
def get_users():
    page = request.args.get('page', 1, type=int)
    q = request.args.get('q', '')
    per_page = request.args.get('per_page', 20, type=int)

    query = User.query
    if q:
        query = query.filter(
            User.username.ilike(f'%{q}%') |
            User.email.ilike(f'%{q}%') |
            User.full_name.ilike(f'%{q}%')
        )
    query = query.order_by(User.created_at.desc())
    result = paginate_query(query, page, per_page)

    return jsonify({
        'users': [u.to_dict(include_private=True) for u in result['items']],
        'total': result['total'],
        'pages': result['pages'],
        'page': result['page'],
        'has_next': result['has_next'],
    }), 200


@admin_bp.route('/users', methods=['POST'])
@admin_required
def create_user():
    data = request.get_json() or {}
    username = sanitize_text(data.get('username', ''))
    email = sanitize_text(data.get('email', ''))
    password = data.get('password', '')
    full_name = sanitize_text(data.get('full_name', ''))
    role = data.get('role', 'user')

    if not username or not email or not password:
        return jsonify({'error': 'username, email, password required'}), 400

    ok, msg = validate_password(password)
    if not ok:
        return jsonify({'error': msg}), 400

    if User.query.filter_by(username=username).first():
        return jsonify({'error': 'Username taken'}), 409
    if User.query.filter_by(email=email).first():
        return jsonify({'error': 'Email registered'}), 409

    user = User(username=username, email=email, full_name=full_name, role=role)
    user.set_password(password)
    db.session.add(user)
    db.session.commit()
    return jsonify({'message': 'User created', 'user': user.to_dict(include_private=True)}), 201


@admin_bp.route('/users/<int:user_id>', methods=['DELETE'])
@admin_required
def delete_user(user_id):
    current_id = int(get_jwt_identity())
    if user_id == current_id:
        return jsonify({'error': 'Cannot delete your own account'}), 400
    user = User.query.get(user_id)
    if not user:
        return jsonify({'error': 'User not found'}), 404
    db.session.delete(user)
    db.session.commit()
    return jsonify({'message': 'User deleted'}), 200


@admin_bp.route('/users/<int:user_id>/block', methods=['PUT'])
@admin_required
def block_user(user_id):
    user = User.query.get(user_id)
    if not user:
        return jsonify({'error': 'User not found'}), 404
    user.is_blocked = not user.is_blocked
    db.session.commit()
    state = 'blocked' if user.is_blocked else 'unblocked'
    return jsonify({'message': f'User {state}', 'is_blocked': user.is_blocked}), 200


@admin_bp.route('/users/<int:user_id>/reset-password', methods=['PUT'])
@admin_required
def reset_password(user_id):
    user = User.query.get(user_id)
    if not user:
        return jsonify({'error': 'User not found'}), 404
    new_pwd = generate_random_password()
    user.set_password(new_pwd)
    db.session.commit()
    return jsonify({'message': 'Password reset', 'new_password': new_pwd}), 200


@admin_bp.route('/posts', methods=['GET'])
@admin_required
def get_posts():
    page = request.args.get('page', 1, type=int)
    status = request.args.get('status', '')
    q = request.args.get('q', '')
    per_page = request.args.get('per_page', 20, type=int)

    query = Post.query
    if status:
        query = query.filter_by(status=status)
    if q:
        query = query.filter(Post.title.ilike(f'%{q}%'))
    query = query.order_by(Post.created_at.desc())

    result = paginate_query(query, page, per_page)
    return jsonify({
        'posts': [p.to_dict() for p in result['items']],
        'total': result['total'],
        'pages': result['pages'],
        'page': result['page'],
        'has_next': result['has_next'],
    }), 200


@admin_bp.route('/posts/<int:post_id>/block', methods=['PUT'])
@admin_required
def block_post(post_id):
    post = Post.query.get(post_id)
    if not post:
        return jsonify({'error': 'Post not found'}), 404

    data = request.get_json() or {}
    if post.status == 'blocked':
        post.status = 'published'
        post.block_reason = None
    else:
        reason = sanitize_text(data.get('reason', 'Violated community guidelines'))
        post.status = 'blocked'
        post.block_reason = reason
        notif = Notification(
            user_id=post.user_id,
            type='post_blocked',
            post_id=post_id,
            message=f'Your post "{post.title}" was blocked: {reason}'
        )
        db.session.add(notif)

    db.session.commit()
    return jsonify({'message': f'Post status: {post.status}', 'status': post.status}), 200


@admin_bp.route('/posts/<int:post_id>', methods=['DELETE'])
@admin_required
def delete_post(post_id):
    post = Post.query.get(post_id)
    if not post:
        return jsonify({'error': 'Post not found'}), 404
    db.session.delete(post)
    db.session.commit()
    return jsonify({'message': 'Post deleted'}), 200


@admin_bp.route('/comments', methods=['GET'])
@admin_required
def get_comments():
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 20, type=int)
    query = Comment.query.order_by(Comment.created_at.desc())
    result = paginate_query(query, page, per_page)
    return jsonify({
        'comments': [c.to_dict() for c in result['items']],
        'total': result['total'],
        'pages': result['pages'],
        'page': result['page'],
        'has_next': result['has_next'],
    }), 200


@admin_bp.route('/comments/<int:comment_id>', methods=['DELETE'])
@admin_required
def delete_comment(comment_id):
    comment = Comment.query.get(comment_id)
    if not comment:
        return jsonify({'error': 'Comment not found'}), 404
    db.session.delete(comment)
    db.session.commit()
    return jsonify({'message': 'Comment deleted'}), 200
