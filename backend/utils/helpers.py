import re
import os
import uuid
from datetime import datetime
from flask import current_app
from werkzeug.utils import secure_filename


def slugify(text):
    text = text.lower().strip()
    text = re.sub(r'[^\w\s-]', '', text)
    text = re.sub(r'[\s_-]+', '-', text)
    text = re.sub(r'^-+|-+$', '', text)
    return text


def unique_slug(text, model_class, existing_id=None):
    base = slugify(text)
    slug = base
    counter = 1
    while True:
        query = model_class.query.filter_by(slug=slug)
        if existing_id:
            query = query.filter(model_class.id != existing_id)
        if not query.first():
            return slug
        slug = f"{base}-{counter}"
        counter += 1


def generate_excerpt(content, length=160):
    clean = re.sub(r'[#*_`>\[\]()~]', '', content)
    clean = re.sub(r'\s+', ' ', clean).strip()
    if len(clean) <= length:
        return clean
    return clean[:length].rsplit(' ', 1)[0] + '...'


def allowed_file(filename, file_type='image'):
    if '.' not in filename:
        return False
    ext = filename.rsplit('.', 1)[1].lower()
    if file_type == 'image':
        return ext in current_app.config['ALLOWED_IMAGE_EXTENSIONS']
    if file_type == 'video':
        return ext in current_app.config['ALLOWED_VIDEO_EXTENSIONS']
    if file_type == 'audio':
        return ext in current_app.config['ALLOWED_AUDIO_EXTENSIONS']
    return False


def save_upload(file, user_id, subdir=''):
    upload_root = current_app.config['UPLOAD_FOLDER']
    user_dir = os.path.join(upload_root, str(user_id), subdir)
    os.makedirs(user_dir, exist_ok=True)

    ext = file.filename.rsplit('.', 1)[1].lower() if '.' in file.filename else 'bin'
    filename = f"{uuid.uuid4().hex}.{ext}"
    filepath = os.path.join(user_dir, filename)
    file.save(filepath)

    rel_path = f"/uploads/{user_id}/{subdir}/{filename}" if subdir else f"/uploads/{user_id}/{filename}"
    return rel_path.replace('//', '/')


def validate_password(password):
    if len(password) < 8:
        return False, 'Password must be at least 8 characters'
    if not re.search(r'[A-Z]', password):
        return False, 'Password must contain at least one uppercase letter'
    if not re.search(r'\d', password):
        return False, 'Password must contain at least one number'
    return True, None


def sanitize_text(text):
    if not text:
        return text
    clean = re.sub(r'<[^>]+>', '', str(text))
    return clean.strip()


def paginate_query(query, page, per_page=12):
    pagination = query.paginate(page=page, per_page=per_page, error_out=False)
    return {
        'items': pagination.items,
        'total': pagination.total,
        'pages': pagination.pages,
        'page': pagination.page,
        'per_page': pagination.per_page,
        'has_next': pagination.has_next,
        'has_prev': pagination.has_prev,
    }


def generate_random_password(length=12):
    import secrets
    import string
    alphabet = string.ascii_letters + string.digits
    while True:
        pwd = ''.join(secrets.choice(alphabet) for _ in range(length))
        if (any(c.isupper() for c in pwd) and
                any(c.isdigit() for c in pwd)):
            return pwd
