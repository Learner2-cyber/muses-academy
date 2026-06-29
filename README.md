# 🎭 Muses' Academy
### *where artists find their muse*

A full-stack blog platform for the creative community — built with Flask + MySQL on the backend and vanilla HTML/CSS/JS on the frontend.

---

## Tech Stack

| Layer    | Technology                                   |
|----------|----------------------------------------------|
| Backend  | Python · Flask · SQLAlchemy · JWT · Flask-Limiter |
| Database | MySQL (via PyMySQL)                          |
| Frontend | Vanilla HTML5 · CSS3 · JavaScript (ES2020)  |
| Fonts    | Playfair Display · Inter (Google Fonts)     |

---

## Project Structure

```
muses-academy/
├── backend/
│   ├── app.py            ← Flask app factory + seeder
│   ├── config.py         ← All configuration
│   ├── models.py         ← SQLAlchemy models
│   ├── routes/           ← auth, posts, comments, users, admin, categories
│   ├── utils/            ← decorators, helpers
│   ├── uploads/          ← user-uploaded files (auto-created)
│   └── requirements.txt
├── frontend/
│   ├── index.html        ← Landing page
│   ├── css/              ← main.css, components.css, animations.css
│   ├── js/               ← api.js, auth.js, feed.js, post.js, profile.js, admin.js, utils.js
│   └── pages/            ← All HTML pages + admin/
└── database/
    └── schema.sql        ← Full MySQL schema (run once)
```

---

## Setup Guide

### 1. MySQL — Create the Database

Open **MySQL Workbench** (or any MySQL client) and run:

```sql
-- Run the entire file:
SOURCE /path/to/muses-academy/database/schema.sql;
```

This creates the `muses_academy` database with all tables.

---

### 2. Backend — Python Setup

```bash
# Navigate to backend directory
cd muses-academy/backend

# Create virtual environment
python -m venv venv

# Activate it
# macOS / Linux:
source venv/bin/activate
# Windows:
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt
```

---

### 3. Environment Variables

Create a `.env` file inside `backend/`:

```env
# Database
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_HOST=localhost
DB_PORT=3306
DB_NAME=muses_academy

# Security (change these in production!)
SECRET_KEY=change-this-to-a-random-string
JWT_SECRET_KEY=change-this-jwt-secret-too
```

---

### 4. Run the Backend

```bash
cd muses-academy/backend
python app.py
```

The server starts on **http://localhost:5000**

On first run, the app automatically:
- Creates all database tables (if not already created by schema.sql)
- Seeds the admin user
- Seeds the 6 default categories

You'll see this in the console:
```
[Muses] Admin user created: admin@musesacademy.com / Admin123!
 * Running on http://0.0.0.0:5000
```

---

### 5. Run the Frontend

**Option A — VS Code Live Server (recommended)**
1. Open the `muses-academy/frontend/` folder in VS Code
2. Right-click `feed.html` → "Open with Live Server"
3. It opens at **http://localhost:5500**

**Option B — Any static file server**
```bash
cd muses-academy/frontend
python -m http.server 5500
# then open http://localhost:5500
```

---

## Default Credentials

### Admin Account
| Field    | Value                        |
|----------|------------------------------|
| Email    | `admin@musesacademy.com`     |
| Password | `Admin123!`                  |
| URL      | `/pages/admin/dashboard.html`|

### Creating Regular Users
Register at `/pages/register.html` — password requirements:
- Minimum 8 characters
- At least 1 uppercase letter
- At least 1 number

---

## API Reference (key endpoints)

| Method | Endpoint                    | Description            | Auth |
|--------|-----------------------------|------------------------|------|
| POST   | `/api/auth/register`        | Register               | No   |
| POST   | `/api/auth/login`           | Login → JWT token      | No   |
| GET    | `/api/auth/me`              | Current user info      | Yes  |
| GET    | `/api/posts`                | Paginated feed         | No   |
| GET    | `/api/posts/following`      | Following feed         | Yes  |
| POST   | `/api/posts`                | Create post            | Yes  |
| GET    | `/api/posts/search?q=`      | Full-text search       | No   |
| POST   | `/api/posts/:id/like`       | Toggle like            | Yes  |
| POST   | `/api/posts/:id/save`       | Toggle save            | Yes  |
| POST   | `/api/users/:u/follow`      | Toggle follow          | Yes  |
| GET    | `/api/users/notifications`  | Get notifications      | Yes  |
| POST   | `/api/upload`               | Upload media file      | Yes  |
| GET    | `/api/admin/stats`          | Dashboard stats        | Admin|
| PUT    | `/api/admin/users/:id/block`| Block/unblock user     | Admin|
| PUT    | `/api/admin/posts/:id/block`| Block post with reason | Admin|

JWT token: stored in `localStorage` as `muses_token`, sent as `Authorization: Bearer <token>`.

---

## Features

**User Features**
- Register / Login with JWT authentication
- Create posts with rich text, cover images, and media
- Like, save, and comment on posts
- Reply to comments (2-level threading)
- Follow / unfollow other artists
- Personal feed (all posts + following feed)
- Profile page with stats, posts grid, saved tab
- Search posts with category filtering
- Real-time-feel notifications

**Admin Features**
- Dashboard with stats and charts
- Full user management (create, block, reset password, delete)
- Post moderation (block with reason, delete)
- Category management (create, edit, color, delete)
- All actions protected with admin role check

**Design**
- Golden coffee color palette (dark espresso + liquid gold)
- Glassmorphism cards with backdrop-filter blur
- Playfair Display headers + Inter body text
- Instagram-inspired 3-column layout
- Shimmer skeleton loading animations
- Toast notification system
- Mobile-first responsive (bottom nav on mobile)
- Infinite scroll feed
- Canvas particle animation on auth pages

---

## Security

- Passwords hashed with Werkzeug (pbkdf2:sha256:600000)
- JWT tokens expire in 7 days
- Rate limiting on auth endpoints (10 req/min per IP)
- HTML sanitization on all text inputs
- File type validation on both frontend and backend
- Admin role required for all `/api/admin/*` routes
- CORS restricted to localhost:5500 / 127.0.0.1:5500

---

## Troubleshooting

**CORS errors** — Make sure Flask is running on port 5000 and frontend on port 5500.

**Database connection refused** — Check your `.env` DB credentials and that MySQL is running.

**Uploads not loading** — The `/uploads/` folder is inside `backend/`. Flask serves these at `http://localhost:5000/uploads/...`.

**Admin page shows login** — Make sure you're logged in with the admin account. The JWT is checked on every admin page load.

---

*Built with love for the creative community · Muses' Academy 2024*
