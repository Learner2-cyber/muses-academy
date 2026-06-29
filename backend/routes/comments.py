from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models import db, Comment, Post, User, Notification
from utils.helpers import sanitize_text

comments_bp = Blueprint('comments', __name__)


@comments_bp.route('/posts/<int:post_id>/comments', methods=['GET'])
def get_comments(post_id):
    post = Post.query.get(post_id)
    if not post:
        return jsonify({'error': 'Post not found'}), 404

    parents = Comment.query.filter_by(
        post_id=post_id, parent_id=None, is_blocked=False
    ).order_by(Comment.created_at.asc()).all()

    return jsonify({'comments': [c.to_dict(include_replies=True) for c in parents]}), 200


@comments_bp.route('/posts/<int:post_id>/comments', methods=['POST'])
@jwt_required()
def add_comment(post_id):
    user_id = int(get_jwt_identity())
    user = User.query.get(user_id)
    if not user or user.is_blocked:
        return jsonify({'error': 'Account blocked'}), 403

    post = Post.query.get(post_id)
    if not post or post.status != 'published':
        return jsonify({'error': 'Post not found'}), 404

    data = request.get_json() or {}
    content = sanitize_text(data.get('content', ''))
    if not content:
        return jsonify({'error': 'Comment content is required'}), 400

    comment = Comment(post_id=post_id, user_id=user_id, content=content)
    db.session.add(comment)

    if post.user_id != user_id:
        notif = Notification(
            user_id=post.user_id,
            from_user_id=user_id,
            type='comment',
            post_id=post_id,
            message=f'commented on your post "{post.title}"'
        )
        db.session.add(notif)

    db.session.commit()
    return jsonify({'message': 'Comment added', 'comment': comment.to_dict()}), 201


@comments_bp.route('/comments/<int:comment_id>/reply', methods=['POST'])
@jwt_required()
def reply_comment(comment_id):
    user_id = int(get_jwt_identity())
    user = User.query.get(user_id)
    if not user or user.is_blocked:
        return jsonify({'error': 'Account blocked'}), 403

    parent = Comment.query.get(comment_id)
    if not parent or parent.is_blocked:
        return jsonify({'error': 'Comment not found'}), 404

    data = request.get_json() or {}
    content = sanitize_text(data.get('content', ''))
    if not content:
        return jsonify({'error': 'Reply content is required'}), 400

    reply = Comment(
        post_id=parent.post_id,
        user_id=user_id,
        parent_id=comment_id,
        content=content
    )
    db.session.add(reply)

    if parent.user_id != user_id:
        notif = Notification(
            user_id=parent.user_id,
            from_user_id=user_id,
            type='comment',
            post_id=parent.post_id,
            message=f'replied to your comment'
        )
        db.session.add(notif)

    db.session.commit()
    return jsonify({'message': 'Reply added', 'comment': reply.to_dict()}), 201


@comments_bp.route('/comments/<int:comment_id>', methods=['PUT'])
@jwt_required()
def edit_comment(comment_id):
    user_id = int(get_jwt_identity())
    comment = Comment.query.get(comment_id)
    if not comment:
        return jsonify({'error': 'Comment not found'}), 404
    if comment.user_id != user_id:
        return jsonify({'error': 'Access denied'}), 403

    data = request.get_json() or {}
    content = sanitize_text(data.get('content', ''))
    if not content:
        return jsonify({'error': 'Content is required'}), 400

    comment.content = content
    db.session.commit()
    return jsonify({'message': 'Comment updated', 'comment': comment.to_dict()}), 200


@comments_bp.route('/comments/<int:comment_id>', methods=['DELETE'])
@jwt_required()
def delete_comment(comment_id):
    user_id = int(get_jwt_identity())
    user = User.query.get(user_id)
    comment = Comment.query.get(comment_id)
    if not comment:
        return jsonify({'error': 'Comment not found'}), 404
    if comment.user_id != user_id and user.role != 'admin':
        return jsonify({'error': 'Access denied'}), 403

    db.session.delete(comment)
    db.session.commit()
    return jsonify({'message': 'Comment deleted'}), 200
