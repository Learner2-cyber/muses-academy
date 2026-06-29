from flask import Blueprint, request, jsonify, current_app
from flask_jwt_extended import jwt_required, get_jwt_identity, verify_jwt_in_request
from sqlalchemy import text, or_
from models import db, Post, User, Like, SavedPost, Follow, Notification, Category
from utils.helpers import (
    unique_slug, generate_excerpt, save_upload,
    allowed_file, sanitize_text, paginate_query
)

posts_bp = Blueprint('posts', __name__)


def _current_user_id():
    try:
        verify_jwt_in_request(optional=True)
        uid = get_jwt_identity()
        return int(uid) if uid else None
    except Exception:
        return None


@posts_bp.route('', methods=['GET'])
def get_feed():
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 12, type=int)
    category_slug = request.args.get('category')
    uid = _current_user_id()

    query = Post.query.filter_by(status='published').order_by(Post.created_at.desc())
    if category_slug:
        cat = Category.query.filter_by(slug=category_slug).first()
        if cat:
            query = query.filter_by(category_id=cat.id)

    result = paginate_query(query, page, per_page)
    return jsonify({
        'posts': [p.to_dict(current_user_id=uid) for p in result['items']],
        'total': result['total'],
        'pages': result['pages'],
        'page': result['page'],
        'has_next': result['has_next'],
        'has_prev': result['has_prev'],
    }), 200


@posts_bp.route('/following', methods=['GET'])
@jwt_required()
def get_following_feed():
    user_id = int(get_jwt_identity())
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 12, type=int)

    following_ids = [f.following_id for f in Follow.query.filter_by(follower_id=user_id).all()]
    if not following_ids:
        return jsonify({'posts': [], 'total': 0, 'pages': 0, 'page': 1, 'has_next': False, 'has_prev': False}), 200

    query = Post.query.filter(
        Post.user_id.in_(following_ids),
        Post.status == 'published'
    ).order_by(Post.created_at.desc())

    result = paginate_query(query, page, per_page)
    return jsonify({
        'posts': [p.to_dict(current_user_id=user_id) for p in result['items']],
        'total': result['total'],
        'pages': result['pages'],
        'page': result['page'],
        'has_next': result['has_next'],
        'has_prev': result['has_prev'],
    }), 200


@posts_bp.route('/search', methods=['GET'])
def search_posts():
    q = request.args.get('q', '').strip()
    category_slug = request.args.get('category', '')
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 12, type=int)
    uid = _current_user_id()

    if not q:
        return jsonify({'posts': [], 'total': 0, 'pages': 0, 'page': 1, 'has_next': False}), 200

    query = Post.query.filter(
        Post.status == 'published',
        or_(
            Post.title.ilike(f'%{q}%'),
            Post.content.ilike(f'%{q}%')
        )
    )

    if category_slug:
        cat = Category.query.filter_by(slug=category_slug).first()
        if cat:
            query = query.filter(Post.category_id == cat.id)

    query = query.order_by(Post.created_at.desc())
    result = paginate_query(query, page, per_page)
    return jsonify({
        'posts': [p.to_dict(current_user_id=uid) for p in result['items']],
        'total': result['total'],
        'pages': result['pages'],
        'page': result['page'],
        'has_next': result['has_next'],
        'query': q,
    }), 200


@posts_bp.route('/saved', methods=['GET'])
@jwt_required()
def get_saved_posts():
    user_id = int(get_jwt_identity())
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 12, type=int)

    saved = SavedPost.query.filter_by(user_id=user_id).order_by(SavedPost.created_at.desc())
    pagination = saved.paginate(page=page, per_page=per_page, error_out=False)

    posts = []
    for s in pagination.items:
        if s.post and s.post.status == 'published':
            posts.append(s.post.to_dict(current_user_id=user_id))

    return jsonify({
        'posts': posts,
        'total': pagination.total,
        'pages': pagination.pages,
        'page': pagination.page,
        'has_next': pagination.has_next,
    }), 200


@posts_bp.route('/liked', methods=['GET'])
@jwt_required()
def get_liked_posts():
    user_id = int(get_jwt_identity())
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 12, type=int)

    liked = Like.query.filter_by(user_id=user_id).order_by(Like.created_at.desc())
    pagination = liked.paginate(page=page, per_page=per_page, error_out=False)

    posts = []
    for lk in pagination.items:
        if lk.post and lk.post.status == 'published':
            posts.append(lk.post.to_dict(current_user_id=user_id))

    return jsonify({
        'posts': posts,
        'total': pagination.total,
        'pages': pagination.pages,
        'page': pagination.page,
        'has_next': pagination.has_next,
    }), 200


@posts_bp.route('/user/<username>', methods=['GET'])
def get_user_posts(username):
    user = User.query.filter_by(username=username).first()
    if not user:
        return jsonify({'error': 'User not found'}), 404

    uid = _current_user_id()
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 12, type=int)

    query = Post.query.filter_by(user_id=user.id, status='published').order_by(Post.created_at.desc())
    result = paginate_query(query, page, per_page)

    return jsonify({
        'posts': [p.to_dict(current_user_id=uid) for p in result['items']],
        'total': result['total'],
        'pages': result['pages'],
        'page': result['page'],
        'has_next': result['has_next'],
    }), 200


@posts_bp.route('/<int:post_id>', methods=['GET'])
def get_post(post_id):
    post = Post.query.get(post_id)
    if not post or post.status == 'blocked':
        return jsonify({'error': 'Post not found'}), 404

    uid = _current_user_id()
    if uid:
        user = User.query.get(uid)
        if user and user.role == 'admin':
            pass
        elif post.status != 'published':
            return jsonify({'error': 'Post not found'}), 404

    post.view_count = (post.view_count or 0) + 1
    db.session.commit()

    return jsonify({'post': post.to_dict(current_user_id=uid)}), 200


@posts_bp.route('', methods=['POST'])
@jwt_required()
def create_post():
    user_id = int(get_jwt_identity())
    user = User.query.get(user_id)
    if not user or user.is_blocked:
        return jsonify({'error': 'Account blocked'}), 403

    data = request.get_json() or {}
    title = sanitize_text(data.get('title', ''))
    content = data.get('content', '')
    category_id = data.get('category_id')
    excerpt = sanitize_text(data.get('excerpt', ''))
    cover_image = data.get('cover_image', '')
    media_urls = data.get('media_urls', [])
    status = data.get('status', 'published')

    if not title or not content:
        return jsonify({'error': 'Title and content are required'}), 400

    if status not in ('draft', 'published'):
        status = 'published'

    slug = unique_slug(title, Post)
    if not excerpt:
        excerpt = generate_excerpt(content)

    post = Post(
        user_id=user_id,
        title=title,
        slug=slug,
        content=content,
        excerpt=excerpt,
        cover_image=cover_image,
        media_urls=media_urls,
        category_id=category_id,
        status=status,
    )
    db.session.add(post)
    db.session.commit()

    return jsonify({'message': 'Post created', 'post': post.to_dict(current_user_id=user_id)}), 201


@posts_bp.route('/<int:post_id>', methods=['PUT'])
@jwt_required()
def update_post(post_id):
    user_id = int(get_jwt_identity())
    user = User.query.get(user_id)
    post = Post.query.get(post_id)

    if not post:
        return jsonify({'error': 'Post not found'}), 404
    if post.user_id != user_id and user.role != 'admin':
        return jsonify({'error': 'Access denied'}), 403

    data = request.get_json() or {}
    if 'title' in data:
        post.title = sanitize_text(data['title'])
        post.slug = unique_slug(post.title, Post, existing_id=post.id)
    if 'content' in data:
        post.content = data['content']
    if 'excerpt' in data:
        post.excerpt = sanitize_text(data['excerpt']) or generate_excerpt(post.content)
    if 'cover_image' in data:
        post.cover_image = data['cover_image']
    if 'media_urls' in data:
        post.media_urls = data['media_urls']
    if 'category_id' in data:
        post.category_id = data['category_id']
    if 'status' in data and data['status'] in ('draft', 'published'):
        post.status = data['status']

    db.session.commit()
    return jsonify({'message': 'Post updated', 'post': post.to_dict(current_user_id=user_id)}), 200


@posts_bp.route('/<int:post_id>', methods=['DELETE'])
@jwt_required()
def delete_post(post_id):
    user_id = int(get_jwt_identity())
    user = User.query.get(user_id)
    post = Post.query.get(post_id)

    if not post:
        return jsonify({'error': 'Post not found'}), 404
    if post.user_id != user_id and user.role != 'admin':
        return jsonify({'error': 'Access denied'}), 403

    db.session.delete(post)
    db.session.commit()
    return jsonify({'message': 'Post deleted'}), 200


@posts_bp.route('/<int:post_id>/like', methods=['POST'])
@jwt_required()
def toggle_like(post_id):
    user_id = int(get_jwt_identity())
    post = Post.query.get(post_id)
    if not post or post.status != 'published':
        return jsonify({'error': 'Post not found'}), 404

    existing = Like.query.filter_by(post_id=post_id, user_id=user_id).first()
    if existing:
        db.session.delete(existing)
        db.session.commit()
        return jsonify({'liked': False, 'likes_count': post.likes.count()}), 200

    like = Like(post_id=post_id, user_id=user_id)
    db.session.add(like)

    if post.user_id != user_id:
        notif = Notification(
            user_id=post.user_id,
            from_user_id=user_id,
            type='like',
            post_id=post_id,
            message=f'liked your post "{post.title}"'
        )
        db.session.add(notif)

    db.session.commit()
    return jsonify({'liked': True, 'likes_count': post.likes.count()}), 200


@posts_bp.route('/<int:post_id>/save', methods=['POST'])
@jwt_required()
def toggle_save(post_id):
    user_id = int(get_jwt_identity())
    post = Post.query.get(post_id)
    if not post or post.status != 'published':
        return jsonify({'error': 'Post not found'}), 404

    existing = SavedPost.query.filter_by(post_id=post_id, user_id=user_id).first()
    if existing:
        db.session.delete(existing)
        db.session.commit()
        return jsonify({'saved': False}), 200

    save = SavedPost(post_id=post_id, user_id=user_id)
    db.session.add(save)
    db.session.commit()
    return jsonify({'saved': True}), 200
