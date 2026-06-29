/* ═══════════════════════════════════════════════════════════
   admin.js  –  Admin dashboard, users, posts, categories
═══════════════════════════════════════════════════════════ */

let currentUser = null;

async function initAdmin() {
  currentUser = await Auth.loadCurrentUser();
  if (!currentUser || currentUser.role !== 'admin') {
    window.location.href = '/pages/login.html';
    return;
  }

  const path = window.location.pathname;
  markActiveNav(path);
  setupLogout();

  if (path.includes('dashboard'))   initDashboard();
  else if (path.includes('/admin/users')) initUsers();
  else if (path.includes('/admin/posts')) initAdminPosts();
  else if (path.includes('categories')) initCategories();
}

function markActiveNav(path) {
  document.querySelectorAll('.admin-nav-item').forEach(item => {
    if (item.getAttribute('href') && path.includes(item.getAttribute('href').replace('../', ''))) {
      item.classList.add('active');
    }
  });
}

// ─── DASHBOARD ────────────────────────────────────────────────

async function initDashboard() {
  try {
    const data = await API.admin.getStats();
    renderStats(data);
    renderBarChart(data.posts_per_day);
    renderDonutChart(data.category_distribution);
  } catch {}
}

function renderStats(data) {
  const mapping = {
    'stat-users': [data.total_users, `+${data.new_users_today} today`],
    'stat-posts': [data.total_posts, `+${data.new_posts_today} today`],
    'stat-blocked': [data.blocked_posts, 'Blocked posts'],
    'stat-today': [data.new_posts_today, 'New today'],
  };
  Object.entries(mapping).forEach(([id, [val, sub]]) => {
    const el = document.getElementById(id);
    if (!el) return;
    const valEl = el.querySelector('.stat-card-value');
    const subEl = el.querySelector('.stat-card-sub');
    if (valEl) valEl.textContent = Utils.formatNum(val);
    if (subEl) subEl.textContent = sub;
  });
}

function renderBarChart(data) {
  const container = document.getElementById('posts-chart');
  if (!container || !data) return;
  const max = Math.max(...data.map(d => d.count), 1);
  container.innerHTML = `
    <div class="chart-bar-group">
      ${data.map(d => `
        <div class="chart-bar-wrap">
          <div class="chart-value">${d.count}</div>
          <div class="chart-bar" style="height:${Math.round((d.count / max) * 100)}px"></div>
          <div class="chart-label">${d.date}</div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderDonutChart(data) {
  const container = document.getElementById('cat-chart');
  if (!container || !data) return;
  const total = data.reduce((s, c) => s + c.count, 0) || 1;
  let offset = 0;
  const segments = data.filter(c => c.count > 0).map(c => {
    const pct = (c.count / total) * 100;
    const seg = { color: c.color, pct, offset, name: c.name, count: c.count };
    offset += pct;
    return seg;
  });

  const r = 40, cx = 50, cy = 50, circ = 2 * Math.PI * r;
  const svgPaths = segments.map(s => {
    const dash = (s.pct / 100) * circ;
    const gap = circ - dash;
    const rotate = (s.offset / 100) * 360 - 90;
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${s.color}" stroke-width="20"
      stroke-dasharray="${dash} ${gap}" stroke-dashoffset="0"
      transform="rotate(${rotate} ${cx} ${cy})" opacity="0.85"/>`;
  }).join('');

  container.innerHTML = `
    <div class="donut-wrap">
      <svg width="100" height="100" viewBox="0 0 100 100">${svgPaths}</svg>
      <div class="donut-legend">
        ${segments.map(s => `
          <div class="donut-legend-item">
            <span class="donut-dot" style="background:${s.color}"></span>
            <span>${s.name}: <strong>${s.count}</strong></span>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// ─── USERS ────────────────────────────────────────────────────

let usersPage = 1;
let usersSearch = '';

async function initUsers() {
  await renderUsersTable();
  setupUserSearch();
  document.getElementById('create-user-btn')?.addEventListener('click', showCreateUserModal);
}

async function renderUsersTable(reset = true) {
  if (reset) usersPage = 1;
  const tbody = document.getElementById('users-tbody');
  if (!tbody) return;
  tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:24px"><div class="spinner" style="margin:0 auto"></div></td></tr>`;

  try {
    const data = await API.admin.getUsers({ page: usersPage, per_page: 20, q: usersSearch });
    tbody.innerHTML = data.users.map(u => `
      <tr>
        <td>
          <div class="user-row" style="padding:0;gap:10px">
            <img class="avatar avatar-sm" src="${Utils.avatarUrl(u)}" alt="${u.username}">
            <div>
              <div style="font-weight:600;font-size:0.88rem">${u.full_name || u.username}</div>
              <div style="font-size:0.75rem;color:var(--text-secondary)">@${u.username}</div>
            </div>
          </div>
        </td>
        <td style="font-size:0.85rem">${u.email}</td>
        <td><span class="badge ${u.role === 'admin' ? 'badge-warning' : 'badge-gold'}">${u.role}</span></td>
        <td><span class="badge ${u.is_blocked ? 'badge-danger' : 'badge-success'}">${u.is_blocked ? 'Blocked' : 'Active'}</span></td>
        <td style="font-size:0.85rem">${Utils.formatNum(u.posts_count)}</td>
        <td style="font-size:0.82rem;color:var(--text-secondary)">${Utils.timeAgo(u.created_at)}</td>
        <td>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <a href="/pages/profile.html?u=${u.username}" class="btn btn-ghost btn-sm" target="_blank">View</a>
            <button class="btn btn-sm ${u.is_blocked ? 'btn-primary' : 'btn-ghost'}" onclick="toggleBlockUser(${u.id},this,'${u.username}')">${u.is_blocked ? 'Unblock' : 'Block'}</button>
            <button class="btn btn-ghost btn-sm" onclick="resetUserPassword(${u.id},'${u.username}')">Reset Pwd</button>
            <button class="btn btn-danger btn-sm" onclick="deleteUser(${u.id},'${u.username}')">Delete</button>
          </div>
        </td>
      </tr>
    `).join('') || `<tr><td colspan="8" style="text-align:center;color:var(--text-secondary);padding:24px">No users found</td></tr>`;

    renderTablePagination('users-pagination', data.pages, usersPage, (p) => { usersPage = p; renderUsersTable(false); });
  } catch {}
}

function setupUserSearch() {
  const input = document.getElementById('user-search');
  if (!input) return;
  input.addEventListener('input', Utils.debounce(() => { usersSearch = input.value; renderUsersTable(); }, 400));
}

async function toggleBlockUser(id, btn, username) {
  Utils.showModal({
    title: btn.textContent === 'Block' ? `Block @${username}?` : `Unblock @${username}?`,
    body: btn.textContent === 'Block' ? 'This user will not be able to post or comment.' : 'This will restore the user\'s access.',
    confirmText: btn.textContent,
    danger: btn.textContent === 'Block',
    onConfirm: async () => {
      try {
        const data = await API.admin.blockUser(id);
        Utils.showToast(`User ${data.is_blocked ? 'blocked' : 'unblocked'}`, 'success');
        renderUsersTable();
      } catch {}
    }
  });
}

async function resetUserPassword(id, username) {
  Utils.showModal({
    title: `Reset @${username}'s Password`,
    body: 'A new random password will be generated and shown to you.',
    confirmText: 'Reset Password',
    danger: true,
    onConfirm: async () => {
      try {
        const data = await API.admin.resetPassword(id);
        Utils.showModal({
          title: 'New Password',
          body: `The new password for @${username} is: <br><br><code style="font-family:monospace;font-size:1.1rem;color:var(--accent);background:var(--surface);padding:8px 16px;border-radius:6px">${data.new_password}</code>`,
          confirmText: 'Copy & Close',
          onConfirm: () => { navigator.clipboard.writeText(data.new_password); Utils.showToast('Password copied!', 'success'); }
        });
      } catch {}
    }
  });
}

async function deleteUser(id, username) {
  Utils.showModal({
    title: `Delete @${username}?`,
    body: 'This will permanently delete the user and all their posts, comments, and data. This cannot be undone.',
    confirmText: 'Delete Permanently',
    danger: true,
    onConfirm: async () => {
      try {
        await API.admin.deleteUser(id);
        Utils.showToast('User deleted', 'success');
        renderUsersTable();
      } catch {}
    }
  });
}

function showCreateUserModal() {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
    <div class="modal animate-scale-in" style="max-width:460px">
      <h3 class="modal-title">Create User</h3>
      <form id="create-user-form">
        <div class="form-group"><label class="form-label">Username</label><input class="form-control" name="username" required placeholder="username"></div>
        <div class="form-group"><label class="form-label">Email</label><input class="form-control" name="email" type="email" required placeholder="email@example.com"></div>
        <div class="form-group"><label class="form-label">Full Name</label><input class="form-control" name="full_name" placeholder="Full Name"></div>
        <div class="form-group"><label class="form-label">Password</label><input class="form-control" name="password" type="password" required placeholder="Min 8 chars, 1 uppercase, 1 number"></div>
        <div class="form-group"><label class="form-label">Role</label>
          <select class="form-control" name="role"><option value="user">User</option><option value="admin">Admin</option></select></div>
        <div class="modal-actions">
          <button type="button" class="btn btn-ghost" onclick="this.closest('.modal-overlay').remove()">Cancel</button>
          <button type="submit" class="btn btn-primary">Create</button>
        </div>
      </form>
    </div>
  `;
  document.body.appendChild(overlay);
  overlay.querySelector('#create-user-form').addEventListener('submit', async e => {
    e.preventDefault();
    const form = e.target;
    const btn = form.querySelector('[type=submit]');
    btn.disabled = true; btn.textContent = 'Creating…';
    try {
      await API.admin.createUser({
        username: form.username.value, email: form.email.value,
        full_name: form.full_name.value, password: form.password.value, role: form.role.value
      });
      Utils.showToast('User created!', 'success');
      overlay.remove();
      renderUsersTable();
    } catch {
      btn.disabled = false; btn.textContent = 'Create';
    }
  });
}

// ─── POSTS ────────────────────────────────────────────────────

let adminPostsPage = 1;
let adminPostsStatus = '';
let adminPostsSearch = '';

async function initAdminPosts() {
  await renderAdminPostsTable();
  setupPostFilters();
}

async function renderAdminPostsTable(reset = true) {
  if (reset) adminPostsPage = 1;
  const tbody = document.getElementById('posts-tbody');
  if (!tbody) return;
  tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:24px"><div class="spinner" style="margin:0 auto"></div></td></tr>`;

  try {
    const data = await API.admin.getPosts({ page: adminPostsPage, per_page: 20, status: adminPostsStatus, q: adminPostsSearch });
    tbody.innerHTML = data.posts.map(p => `
      <tr>
        <td style="max-width:200px">
          ${p.cover_image ? `<img src="${Utils.coverUrl(p)}" style="width:60px;height:40px;object-fit:cover;border-radius:6px;float:left;margin-right:10px" alt="">` : ''}
          <div style="font-weight:600;font-size:0.85rem">${p.title}</div>
        </td>
        <td style="font-size:0.83rem"><a href="/pages/profile.html?u=${p.author?.username}" style="color:var(--accent)">@${p.author?.username}</a></td>
        <td><span style="font-size:0.78rem;color:var(--text-secondary)">${p.category?.name || '—'}</span></td>
        <td>
          <span class="badge ${p.status === 'published' ? 'badge-success' : p.status === 'blocked' ? 'badge-danger' : 'badge-warning'}">${p.status}</span>
          ${p.block_reason ? `<div class="tooltip-wrap"><span style="color:var(--text-secondary);font-size:0.75rem;cursor:help"> ⓘ</span><div class="tooltip">${p.block_reason}</div></div>` : ''}
        </td>
        <td style="font-size:0.83rem">${Utils.formatNum(p.view_count)}</td>
        <td style="font-size:0.8rem;color:var(--text-secondary)">${Utils.timeAgo(p.created_at)}</td>
        <td>
          <div style="display:flex;gap:6px">
            <a href="/pages/post-detail.html?id=${p.id}" class="btn btn-ghost btn-sm" target="_blank">View</a>
            <button class="btn btn-sm ${p.status === 'blocked' ? 'btn-primary' : 'btn-ghost'}" onclick="blockAdminPost(${p.id},'${p.status}','${(p.title||'').replace(/'/g,"\\'")}')">
              ${p.status === 'blocked' ? 'Unblock' : 'Block'}
            </button>
            <button class="btn btn-danger btn-sm" onclick="deleteAdminPost(${p.id})">Delete</button>
          </div>
        </td>
      </tr>
    `).join('') || `<tr><td colspan="7" style="text-align:center;color:var(--text-secondary);padding:24px">No posts found</td></tr>`;

    renderTablePagination('posts-pagination', data.pages, adminPostsPage, (p) => { adminPostsPage = p; renderAdminPostsTable(false); });
  } catch {}
}

function setupPostFilters() {
  const searchInput = document.getElementById('post-search');
  if (searchInput) searchInput.addEventListener('input', Utils.debounce(() => { adminPostsSearch = searchInput.value; renderAdminPostsTable(); }, 400));

  document.querySelectorAll('.status-filter').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.status-filter').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      adminPostsStatus = btn.dataset.status || '';
      renderAdminPostsTable();
    });
  });
}

async function blockAdminPost(id, currentStatus, title) {
  if (currentStatus === 'blocked') {
    try { await API.admin.blockPost(id, ''); Utils.showToast('Post unblocked', 'success'); renderAdminPostsTable(); } catch {}
    return;
  }
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
    <div class="modal animate-scale-in">
      <h3 class="modal-title">Block Post</h3>
      <p class="modal-body">Block "<strong>${title}</strong>"? This will hide it from the feed and notify the author.</p>
      <div class="form-group"><label class="form-label">Reason (shown to author)</label>
        <textarea class="form-control" id="block-reason" rows="3" placeholder="Violated community guidelines…"></textarea></div>
      <div class="modal-actions">
        <button class="btn btn-ghost" onclick="this.closest('.modal-overlay').remove()">Cancel</button>
        <button class="btn btn-danger" onclick="submitBlock(${id})">Block Post</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
}

async function submitBlock(id) {
  const reason = document.getElementById('block-reason')?.value.trim() || 'Violated community guidelines';
  try {
    await API.admin.blockPost(id, reason);
    Utils.showToast('Post blocked', 'success');
    document.querySelector('.modal-overlay')?.remove();
    renderAdminPostsTable();
  } catch {}
}

async function deleteAdminPost(id) {
  Utils.showModal({
    title: 'Delete Post',
    body: 'Permanently delete this post? All comments and likes will also be removed.',
    confirmText: 'Delete',
    danger: true,
    onConfirm: async () => {
      try { await API.admin.deleteAdminPost(id); Utils.showToast('Post deleted', 'success'); renderAdminPostsTable(); } catch {}
    }
  });
}

// ─── CATEGORIES ───────────────────────────────────────────────

async function initCategories() {
  await renderCategoryCards();
  document.getElementById('add-category-btn')?.addEventListener('click', showCategoryModal);
}

async function renderCategoryCards() {
  const grid = document.getElementById('categories-grid');
  if (!grid) return;
  try {
    const data = await API.admin.getCategories();
    grid.innerHTML = data.categories.map(c => `
      <div class="cat-card">
        <div class="cat-color-bar" style="background:${c.color}"></div>
        <div class="cat-name">${c.name}</div>
        <div class="cat-desc">${c.description || 'No description'}</div>
        <div class="cat-count">${Utils.formatNum(c.posts_count)} posts</div>
        <div class="cat-actions">
          <button class="btn btn-ghost btn-sm" onclick="showCategoryModal(${JSON.stringify(c).replace(/"/g,'&quot;')})">Edit</button>
          <button class="btn btn-danger btn-sm" onclick="deleteCategory(${c.id},'${c.name}',${c.posts_count})">Delete</button>
        </div>
      </div>
    `).join('');
  } catch {}
}

function showCategoryModal(cat = null) {
  const isEdit = cat && typeof cat === 'object';
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
    <div class="modal animate-scale-in" style="max-width:460px">
      <h3 class="modal-title">${isEdit ? 'Edit Category' : 'New Category'}</h3>
      <form id="cat-form">
        <div class="form-group"><label class="form-label">Name</label>
          <input class="form-control" name="name" required placeholder="Category name" value="${isEdit ? cat.name : ''}"></div>
        <div class="form-group"><label class="form-label">Description</label>
          <textarea class="form-control" name="description" rows="2" placeholder="What kind of art?">${isEdit ? (cat.description || '') : ''}</textarea></div>
        <div class="form-group"><label class="form-label">Color</label>
          <div class="color-picker-wrap">
            <input type="color" class="color-swatch" name="color" value="${isEdit ? cat.color : '#C8860A'}">
            <span style="font-size:0.85rem;color:var(--text-secondary)">Category accent color</span>
          </div>
        </div>
        <div class="modal-actions">
          <button type="button" class="btn btn-ghost" onclick="this.closest('.modal-overlay').remove()">Cancel</button>
          <button type="submit" class="btn btn-primary">${isEdit ? 'Save' : 'Create'}</button>
        </div>
      </form>
    </div>
  `;
  document.body.appendChild(overlay);
  overlay.querySelector('#cat-form').addEventListener('submit', async e => {
    e.preventDefault();
    const form = e.target;
    const btn = form.querySelector('[type=submit]');
    btn.disabled = true;
    const payload = { name: form.name.value.trim(), description: form.description.value.trim(), color: form.color.value };
    try {
      if (isEdit) await API.admin.updateCategory(cat.id, payload);
      else await API.admin.createCategory(payload);
      Utils.showToast(`Category ${isEdit ? 'updated' : 'created'}!`, 'success');
      overlay.remove();
      renderCategoryCards();
    } catch { btn.disabled = false; }
  });
}

async function deleteCategory(id, name, postsCount) {
  Utils.showModal({
    title: `Delete "${name}"?`,
    body: `This will delete the category. ${postsCount > 0 ? `${postsCount} posts will become uncategorized.` : ''}`,
    confirmText: 'Delete',
    danger: true,
    onConfirm: async () => {
      try { await API.admin.deleteCategory(id); Utils.showToast('Category deleted', 'success'); renderCategoryCards(); } catch {}
    }
  });
}

// ─── Shared helpers ───────────────────────────────────────────

function renderTablePagination(containerId, totalPages, currentPage, onChangePage) {
  const container = document.getElementById(containerId);
  if (!container || totalPages <= 1) { if (container) container.innerHTML = ''; return; }
  const pages = [];
  for (let i = 1; i <= totalPages; i++) pages.push(i);
  container.innerHTML = `
    <div class="pagination">
      <button class="page-btn" ${currentPage === 1 ? 'disabled' : ''} onclick="(${onChangePage.toString()})(${currentPage - 1})">‹</button>
      ${pages.slice(Math.max(0, currentPage - 3), currentPage + 2).map(p =>
        `<button class="page-btn ${p === currentPage ? 'active' : ''}" onclick="(${onChangePage.toString()})(${p})">${p}</button>`
      ).join('')}
      <button class="page-btn" ${currentPage === totalPages ? 'disabled' : ''} onclick="(${onChangePage.toString()})(${currentPage + 1})">›</button>
    </div>
  `;
}

function setupLogout() {
  const btn = document.getElementById('logout-btn');
  if (btn) btn.addEventListener('click', () => Auth.logout());
}

document.addEventListener('DOMContentLoaded', initAdmin);
