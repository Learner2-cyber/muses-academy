from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity, verify_jwt_in_request
from models import db, User, Follow, Notification
from utils.helpers import paginate_query

users_bp = Blueprint('users', __name__)


def _current_user_id():
    try:
        verify_jwt_in_request(optional=True)
        uid = get_jwt_identity()
        return int(uid) if uid else None
    except Exception:
        return None


@users_bp.route('/<username>', methods=['GET'])
def get_profile(username):
    user = User.query.filter_by(username=username).first()
    if not user:
        return jsonify({'error': 'User not found'}), 404

    uid = _current_user_id()
    return jsonify({'user': user.to_dict(current_user_id=uid)}), 200


@users_bp.route('/<username>/follow', methods=['POST'])
@jwt_required()
def toggle_follow(username):
    current_user_id = int(get_jwt_identity())
    target = User.query.filter_by(username=username).first()
    if not target:
        return jsonify({'error': 'User not found'}), 404
    if target.id == current_user_id:
        return jsonify({'error': 'Cannot follow yourself'}), 400

    existing = Follow.query.filter_by(follower_id=current_user_id, following_id=target.id).first()
    if existing:
        db.session.delete(existing)
        db.session.commit()
        return jsonify({
            'following': False,
            'followers_count': target.followers.count()
        }), 200

    follow = Follow(follower_id=current_user_id, following_id=target.id)
    db.session.add(follow)

    notif = Notification(
        user_id=target.id,
        from_user_id=current_user_id,
        type='follow',
        message='started following you'
    )
    db.session.add(notif)
    db.session.commit()

    return jsonify({
        'following': True,
        'followers_count': target.followers.count()
    }), 200


@users_bp.route('/<username>/followers', methods=['GET'])
def get_followers(username):
    user = User.query.filter_by(username=username).first()
    if not user:
        return jsonify({'error': 'User not found'}), 404

    page = request.args.get('page', 1, type=int)
    uid = _current_user_id()

    follows = Follow.query.filter_by(following_id=user.id).paginate(page=page, per_page=20, error_out=False)
    users = []
    for f in follows.items:
        follower = User.query.get(f.follower_id)
        if follower:
            users.append(follower.to_dict(current_user_id=uid))

    return jsonify({
        'users': users,
        'total': follows.total,
        'pages': follows.pages,
        'page': follows.page,
        'has_next': follows.has_next,
    }), 200


@users_bp.route('/<username>/following', methods=['GET'])
def get_following(username):
    user = User.query.filter_by(username=username).first()
    if not user:
        return jsonify({'error': 'User not found'}), 404

    page = request.args.get('page', 1, type=int)
    uid = _current_user_id()

    follows = Follow.query.filter_by(follower_id=user.id).paginate(page=page, per_page=20, error_out=False)
    users = []
    for f in follows.items:
        following_user = User.query.get(f.following_id)
        if following_user:
            users.append(following_user.to_dict(current_user_id=uid))

    return jsonify({
        'users': users,
        'total': follows.total,
        'pages': follows.pages,
        'page': follows.page,
        'has_next': follows.has_next,
    }), 200


@users_bp.route('/notifications', methods=['GET'])
@jwt_required()
def get_notifications():
    user_id = int(get_jwt_identity())
    page = request.args.get('page', 1, type=int)

    notifs = Notification.query.filter_by(user_id=user_id).order_by(
        Notification.created_at.desc()
    ).paginate(page=page, per_page=20, error_out=False)

    unread_count = Notification.query.filter_by(user_id=user_id, is_read=False).count()

    return jsonify({
        'notifications': [n.to_dict() for n in notifs.items],
        'unread_count': unread_count,
        'total': notifs.total,
        'pages': notifs.pages,
        'page': notifs.page,
        'has_next': notifs.has_next,
    }), 200


@users_bp.route('/notifications/read-all', methods=['PUT'])
@jwt_required()
def read_all_notifications():
    user_id = int(get_jwt_identity())
    Notification.query.filter_by(user_id=user_id, is_read=False).update({'is_read': True})
    db.session.commit()
    return jsonify({'message': 'All notifications marked as read'}), 200


@users_bp.route('/suggestions', methods=['GET'])
@jwt_required()
def get_suggestions():
    user_id = int(get_jwt_identity())
    following_ids = [f.following_id for f in Follow.query.filter_by(follower_id=user_id).all()]
    following_ids.append(user_id)

    suggestions = User.query.filter(
        User.id.notin_(following_ids),
        User.is_blocked == False,
        User.role == 'user'
    ).order_by(User.created_at.desc()).limit(6).all()

    return jsonify({'users': [u.to_dict(current_user_id=user_id) for u in suggestions]}), 200
