from flask import Blueprint, request, jsonify
from models import db, Category
from utils.helpers import sanitize_text, slugify, unique_slug
from utils.decorators import admin_required

categories_bp = Blueprint('categories', __name__)


@categories_bp.route('', methods=['GET'])
def get_categories():
    categories = Category.query.order_by(Category.name).all()
    return jsonify({'categories': [c.to_dict() for c in categories]}), 200


@categories_bp.route('/<slug>', methods=['GET'])
def get_category(slug):
    cat = Category.query.filter_by(slug=slug).first()
    if not cat:
        return jsonify({'error': 'Category not found'}), 404
    return jsonify({'category': cat.to_dict()}), 200


@categories_bp.route('', methods=['POST'])
@admin_required
def create_category():
    data = request.get_json() or {}
    name = sanitize_text(data.get('name', ''))
    description = sanitize_text(data.get('description', ''))
    color = data.get('color', '#C8860A')

    if not name:
        return jsonify({'error': 'Name is required'}), 400

    if Category.query.filter_by(name=name).first():
        return jsonify({'error': 'Category already exists'}), 409

    slug = unique_slug(name, Category)
    cat = Category(name=name, slug=slug, description=description, color=color)
    db.session.add(cat)
    db.session.commit()
    return jsonify({'message': 'Category created', 'category': cat.to_dict()}), 201


@categories_bp.route('/<int:cat_id>', methods=['PUT'])
@admin_required
def update_category(cat_id):
    cat = Category.query.get(cat_id)
    if not cat:
        return jsonify({'error': 'Category not found'}), 404

    data = request.get_json() or {}
    if 'name' in data:
        cat.name = sanitize_text(data['name'])
        cat.slug = unique_slug(cat.name, Category, existing_id=cat.id)
    if 'description' in data:
        cat.description = sanitize_text(data['description'])
    if 'color' in data:
        cat.color = data['color']

    db.session.commit()
    return jsonify({'message': 'Category updated', 'category': cat.to_dict()}), 200


@categories_bp.route('/<int:cat_id>', methods=['DELETE'])
@admin_required
def delete_category(cat_id):
    cat = Category.query.get(cat_id)
    if not cat:
        return jsonify({'error': 'Category not found'}), 404
    posts_count = cat.posts.count()
    db.session.delete(cat)
    db.session.commit()
    return jsonify({'message': f'Category deleted. {posts_count} posts uncategorized.'}), 200
