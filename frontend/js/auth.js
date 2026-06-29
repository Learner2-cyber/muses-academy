/* ═══════════════════════════════════════════════════════════
   auth.js  –  Authentication guard + current user state
═══════════════════════════════════════════════════════════ */

let _currentUser = null;

function decodeJWT(token) {
  try {
    const payload = token.split('.')[1];
    return JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')));
  } catch {
    return null;
  }
}

function isTokenValid(token) {
  const payload = decodeJWT(token);
  if (!payload) return false;
  return payload.exp * 1000 > Date.now();
}

async function loadCurrentUser() {
  const token = API.getToken();
  if (!token || !isTokenValid(token)) {
    API.clearToken();
    return null;
  }
  try {
    const data = await API.auth.me();
    _currentUser = data.user;
    return _currentUser;
  } catch (err) {
    // Only clear token on explicit 401 — the request() handler already does that
    // and redirects. For network errors or rate limits, keep the token so the
    // user isn't unexpectedly logged out.
    if (err.message === 'Unauthorized') {
      API.clearToken();
    }
    return null;
  }
}

function getCurrentUser() { return _currentUser; }

function requireAuth(redirectTo = '/pages/login.html') {
  const token = API.getToken();
  if (!token || !isTokenValid(token)) {
    window.location.href = redirectTo;
    return false;
  }
  return true;
}

function requireGuest(redirectTo = '/pages/feed.html') {
  const token = API.getToken();
  if (token && isTokenValid(token)) {
    window.location.href = redirectTo;
    return false;
  }
  return true;
}

function requireAdmin() {
  const token = API.getToken();
  if (!token || !isTokenValid(token)) {
    window.location.href = '/pages/login.html';
    return false;
  }
  const payload = decodeJWT(token);
  // role is in user data, not JWT payload — check after loading user
  return true;
}

async function logout() {
  try { await API.auth.logout(); } catch {}
  API.clearToken();
  _currentUser = null;
  window.location.href = '/pages/login.html';
}

// ─── Login form handler ───────────────────────────────────────

async function handleLogin(e) {
  e.preventDefault();
  const form = e.target;
  const email = form.querySelector('[name=email]').value.trim();
  const password = form.querySelector('[name=password]').value;
  const btn = form.querySelector('[type=submit]');

  btn.disabled = true;
  btn.textContent = 'Signing in…';
  try {
    const data = await API.auth.login({ email, password });
    API.setToken(data.token);
    _currentUser = data.user;

    Utils.showToast(`Welcome back, ${data.user.full_name || data.user.username}!`, 'success');

    if (data.user.role === 'admin') {
      setTimeout(() => { window.location.href = '/pages/admin/dashboard.html'; }, 800);
    } else {
      setTimeout(() => { window.location.href = '/pages/feed.html'; }, 800);
    }
  } catch {
    btn.disabled = false;
    btn.textContent = 'Sign In';
  }
}

// ─── Register form handler ────────────────────────────────────

async function handleRegister(e) {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector('[type=submit]');

  const data = {
    username: form.querySelector('[name=username]').value.trim(),
    email: form.querySelector('[name=email]').value.trim(),
    password: form.querySelector('[name=password]').value,
    full_name: form.querySelector('[name=full_name]')?.value.trim() || '',
  };

  const pwd = data.password;
  if (pwd.length < 8) {
    Utils.showToast('Password must be at least 8 characters', 'warning');
    return;
  }
  if (!/[A-Z]/.test(pwd)) {
    Utils.showToast('Password needs at least one uppercase letter', 'warning');
    return;
  }
  if (!/\d/.test(pwd)) {
    Utils.showToast('Password needs at least one number', 'warning');
    return;
  }

  btn.disabled = true;
  btn.textContent = 'Creating account…';
  try {
    const res = await API.auth.register(data);
    API.setToken(res.token);
    _currentUser = res.user;
    Utils.showToast('Welcome to Muses\' Academy! 🎭', 'success');
    setTimeout(() => { window.location.href = '/pages/feed.html'; }, 800);
  } catch {
    btn.disabled = false;
    btn.textContent = 'Join the Academy';
  }
}

// ─── Render sidebar user info ─────────────────────────────────

function renderSidebarUser(user) {
  const el = document.getElementById('sidebar-user');
  if (!el || !user) return;
  el.innerHTML = `
    <a href="/pages/profile.html?u=${user.username}" class="user-row" style="padding:0;margin-top:auto">
      <div class="avatar-ring">
        <img class="avatar avatar-sm" src="${Utils.avatarUrl(user)}" alt="${user.username}">
      </div>
      <div class="user-row-info">
        <div class="user-row-name">${user.full_name || user.username}</div>
        <div class="user-row-handle" style="color:var(--text-secondary);font-size:0.75rem">@${user.username}</div>
      </div>
    </a>
  `;
}

// ─── Update notification badge ────────────────────────────────

async function updateNotifBadge() {
  const badge = document.getElementById('notif-badge');
  if (!badge) return;
  try {
    const data = await API.users.getNotifications({ page: 1 });
    if (data.unread_count > 0) {
      badge.textContent = data.unread_count;
      badge.style.display = 'block';
    } else {
      badge.style.display = 'none';
    }
  } catch {}
}

window.Auth = {
  loadCurrentUser,
  getCurrentUser,
  requireAuth,
  requireGuest,
  requireAdmin,
  logout,
  handleLogin,
  handleRegister,
  renderSidebarUser,
  updateNotifBadge,
};
