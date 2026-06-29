/* ═══════════════════════════════════════════════════════════
   api.js  –  Centralized API client for Muses' Academy
═══════════════════════════════════════════════════════════ */

const _h = window.location.hostname;
const BASE_URL = (_h === 'localhost' || _h === '127.0.0.1')
  ? 'http://localhost:5001/api'
  : 'https://muses-academy-api.onrender.com/api'; // ← Render backend servis adını güncelle
const TOKEN_KEY = 'muses_token';

function getToken() { return localStorage.getItem(TOKEN_KEY); }
function setToken(t) { localStorage.setItem(TOKEN_KEY, t); }
function clearToken() { localStorage.removeItem(TOKEN_KEY); }

async function request(endpoint, options = {}) {
  const url = `${BASE_URL}${endpoint}`;
  const token = getToken();
  const headers = { ...options.headers };

  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }
  if (token) headers['Authorization'] = `Bearer ${token}`;

  let res;
  try {
    res = await fetch(url, { ...options, headers });
  } catch {
    Utils.showToast('Network error – is the server running?', 'error');
    throw new Error('Network error');
  }

  if (res.status === 401 || res.status === 422) {
    clearToken();
    if (!window.location.pathname.includes('login')) {
      window.location.href = '/pages/login.html';
    }
    throw new Error('Unauthorized');
  }

  let data;
  try { data = await res.json(); } catch { data = {}; }

  if (!res.ok) {
    const msg = data.error || data.message || 'Something went wrong';
    Utils.showToast(msg, 'error');
    throw new Error(msg);
  }
  return data;
}

function get(endpoint, params = {}) {
  const qs = new URLSearchParams(params).toString();
  return request(`${endpoint}${qs ? '?' + qs : ''}`);
}
function post(endpoint, body) {
  return request(endpoint, { method: 'POST', body: JSON.stringify(body) });
}
function put(endpoint, body) {
  return request(endpoint, { method: 'PUT', body: JSON.stringify(body) });
}
function del(endpoint) {
  return request(endpoint, { method: 'DELETE' });
}
function postForm(endpoint, formData) {
  return request(endpoint, { method: 'POST', body: formData });
}
function putForm(endpoint, formData) {
  return request(endpoint, { method: 'PUT', body: formData });
}

// ─── Auth ─────────────────────────────────────────────────────
const auth = {
  register: (data)     => post('/auth/register', data),
  login: (data)        => post('/auth/login', data),
  logout: ()           => post('/auth/logout', {}),
  me: ()               => get('/auth/me'),
  updateProfile: (fd)  => putForm('/auth/profile', fd),
  changePassword: (d)  => post('/auth/change-password', d),
};

// ─── Posts ────────────────────────────────────────────────────
const posts = {
  getFeed: (params)              => get('/posts', params),
  getFollowingFeed: (params)     => get('/posts/following', params),
  getPost: (id)                  => get(`/posts/${id}`),
  createPost: (data)             => post('/posts', data),
  updatePost: (id, data)         => put(`/posts/${id}`, data),
  deletePost: (id)               => del(`/posts/${id}`),
  searchPosts: (params)          => get('/posts/search', params),
  getUserPosts: (username, p)    => get(`/posts/user/${username}`, p),
  likePost: (id)                 => post(`/posts/${id}/like`, {}),
  savePost: (id)                 => post(`/posts/${id}/save`, {}),
  getSavedPosts: (params)        => get('/posts/saved', params),
  getLikedPosts: (params)        => get('/posts/liked', params),
};

// ─── Comments ─────────────────────────────────────────────────
const comments = {
  getComments: (postId)          => get(`/posts/${postId}/comments`),
  addComment: (postId, data)     => post(`/posts/${postId}/comments`, data),
  replyComment: (commentId, d)   => post(`/comments/${commentId}/reply`, d),
  editComment: (commentId, d)    => put(`/comments/${commentId}`, d),
  deleteComment: (commentId)     => del(`/comments/${commentId}`),
};

// ─── Users ────────────────────────────────────────────────────
const users = {
  getProfile: (username)         => get(`/users/${username}`),
  followUser: (username)         => post(`/users/${username}/follow`, {}),
  getFollowers: (username, p)    => get(`/users/${username}/followers`, p),
  getFollowing: (username, p)    => get(`/users/${username}/following`, p),
  getNotifications: (p)          => get('/users/notifications', p),
  readAllNotifications: ()       => put('/users/notifications/read-all', {}),
  getSuggestions: ()             => get('/users/suggestions'),
};

// ─── Categories ───────────────────────────────────────────────
const categories = {
  getAll: ()                     => get('/categories'),
  getBySlug: (slug)              => get(`/categories/${slug}`),
};

// ─── Upload ───────────────────────────────────────────────────
const upload = {
  uploadMedia: (file, type = 'image') => {
    const fd = new FormData();
    fd.append('file', file);
    fd.append('type', type);
    return postForm('/upload', fd);
  },
};

// ─── Admin ────────────────────────────────────────────────────
const admin = {
  getStats: ()                   => get('/admin/stats'),
  getUsers: (params)             => get('/admin/users', params),
  createUser: (data)             => post('/admin/users', data),
  deleteUser: (id)               => del(`/admin/users/${id}`),
  blockUser: (id)                => put(`/admin/users/${id}/block`, {}),
  resetPassword: (id)            => put(`/admin/users/${id}/reset-password`, {}),
  getPosts: (params)             => get('/admin/posts', params),
  blockPost: (id, reason)        => put(`/admin/posts/${id}/block`, { reason }),
  deleteAdminPost: (id)          => del(`/admin/posts/${id}`),
  getComments: (params)          => get('/admin/comments', params),
  deleteAdminComment: (id)       => del(`/admin/comments/${id}`),
  getCategories: ()              => get('/categories'),
  createCategory: (data)         => post('/categories', data),
  updateCategory: (id, data)     => put(`/categories/${id}`, data),
  deleteCategory: (id)           => del(`/categories/${id}`),
};

window.API = { auth, posts, comments, users, categories, upload, admin, getToken, setToken, clearToken };
