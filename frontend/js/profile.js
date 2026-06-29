/* ═══════════════════════════════════════════════════════════
   profile.js  –  User profile page + search page
═══════════════════════════════════════════════════════════ */

let currentUser = null;
let profileUser = null;
let currentTab = 'posts';
let postPage = 1;
let hasMore = true;

// ─── PROFILE PAGE ─────────────────────────────────────────────

async function initProfile() {
  currentUser = await Auth.loadCurrentUser();
  Auth.renderSidebarUser(currentUser);

  const params = new URLSearchParams(window.location.search);
  const username = params.get('u') || (currentUser?.username);

  if (!username) { window.location.href = '/pages/feed.html'; return; }

  await loadProfile(username);
  setupTabs();
  setupLogout();
}

async function loadProfile(username) {
  const header = document.getElementById('profile-header');
  if (!header) return;

  try {
    const data = await API.users.getProfile(username);
    profileUser = data.user;
    renderProfileHeader(profileUser);
    await loadUserPosts();

    const isOwn = currentUser && currentUser.id === profileUser.id;
    if (isOwn) {
      showOwnTabs();
    }
  } catch {
    header.innerHTML = `<div class="empty-state"><div class="empty-icon">🚫</div><div class="empty-title">User not found</div></div>`;
  }
}

function renderProfileHeader(user) {
  const isOwn = currentUser && currentUser.id === user.id;
  const header = document.getElementById('profile-header');
  header.innerHTML = `
    <div class="profile-banner glass-card" style="border-radius:var(--radius-lg) var(--radius-lg) 0 0">
      <div class="profile-avatar-wrap">
        <div class="avatar-ring" style="padding:3px">
          <img class="avatar avatar-xxl" src="${Utils.avatarUrl(user)}" alt="${user.username}" id="profile-avatar">
        </div>
      </div>
    </div>
    <div class="glass-card" style="border-radius:0 0 var(--radius-lg) var(--radius-lg);padding:20px 32px 28px;margin-top:-1px">
      <div style="display:flex;align-items:flex-start;justify-content:space-between;margin-top:52px">
        <div>
          <h2 style="font-size:1.6rem;margin-bottom:4px">${user.full_name || user.username}</h2>
          <div style="color:var(--text-secondary);font-size:0.9rem;margin-bottom:10px">@${user.username}</div>
          <p style="color:var(--text-secondary);font-size:0.9rem;max-width:500px;line-height:1.6">${user.bio || '<em>No bio yet</em>'}</p>
        </div>
        <div style="display:flex;gap:10px;flex-shrink:0;margin-top:4px">
          ${isOwn
            ? `<button class="btn btn-ghost" onclick="showEditProfileModal()">Edit Profile</button>`
            : currentUser
              ? `<button class="btn ${user.is_following ? 'btn-ghost' : 'btn-primary'}" id="follow-btn" onclick="toggleFollow('${user.username}',this)">${user.is_following ? 'Following' : 'Follow'}</button>`
              : `<a href="/pages/login.html" class="btn btn-primary">Follow</a>`
          }
          ${isOwn && user.role === 'admin' ? `<a href="/pages/admin/dashboard.html" class="btn btn-ghost">Admin</a>` : ''}
        </div>
      </div>
      <div class="profile-stats" style="margin-top:24px">
        <div class="stat-item">
          <div class="stat-num">${Utils.formatNum(user.posts_count)}</div>
          <div class="stat-label">Posts</div>
        </div>
        <div class="stat-item" style="cursor:pointer" onclick="showFollowers('${user.username}')">
          <div class="stat-num" id="followers-count">${Utils.formatNum(user.followers_count)}</div>
          <div class="stat-label">Followers</div>
        </div>
        <div class="stat-item" style="cursor:pointer" onclick="showFollowing('${user.username}')">
          <div class="stat-num">${Utils.formatNum(user.following_count)}</div>
          <div class="stat-label">Following</div>
        </div>
      </div>
    </div>
  `;
}

async function toggleFollow(username, btn) {
  if (!currentUser) { window.location.href = '/pages/login.html'; return; }
  try {
    const data = await API.users.followUser(username);
    btn.textContent = data.following ? 'Following' : 'Follow';
    btn.className = `btn ${data.following ? 'btn-ghost' : 'btn-primary'}`;
    const count = document.getElementById('followers-count');
    if (count) count.textContent = Utils.formatNum(data.followers_count);
  } catch {}
}

// ─── Tabs ─────────────────────────────────────────────────────

function setupTabs() {
  document.querySelectorAll('.profile-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.profile-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentTab = tab.dataset.tab;
      postPage = 1; hasMore = true;
      const grid = document.getElementById('profile-posts-grid');
      if (grid) grid.innerHTML = Utils.renderSkeletonCards(9);
      if (currentTab === 'posts') loadUserPosts();
      else if (currentTab === 'saved') loadSavedPosts();
      else if (currentTab === 'liked') loadLikedPosts();
    });
  });
}

function showOwnTabs() {
  const tabsContainer = document.getElementById('profile-tabs');
  if (!tabsContainer) return;
  ['saved', 'liked'].forEach(tab => {
    const el = tabsContainer.querySelector(`[data-tab="${tab}"]`);
    if (el) el.style.display = 'flex';
  });
}

async function loadUserPosts() {
  const grid = document.getElementById('profile-posts-grid');
  if (!grid || !profileUser) return;
  try {
    const data = await API.posts.getUserPosts(profileUser.username, { page: postPage, per_page: 12 });
    if (postPage === 1) grid.innerHTML = '';
    if (!data.posts.length && postPage === 1) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><div class="empty-icon">📝</div><div class="empty-title">No posts yet</div></div>`;
      return;
    }
    data.posts.forEach(p => grid.insertAdjacentHTML('beforeend', renderGridThumb(p)));
    hasMore = data.has_next;
    postPage++;
    Utils.initLazyImages();
  } catch {}
}

async function loadSavedPosts() {
  const grid = document.getElementById('profile-posts-grid');
  if (!grid) return;
  try {
    const data = await API.posts.getSavedPosts({ page: 1, per_page: 12 });
    grid.innerHTML = '';
    if (!data.posts.length) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><div class="empty-icon">🔖</div><div class="empty-title">No saved posts</div></div>`;
      return;
    }
    data.posts.forEach(p => grid.insertAdjacentHTML('beforeend', renderGridThumb(p)));
    Utils.initLazyImages();
  } catch {}
}

async function loadLikedPosts() {
  const grid = document.getElementById('profile-posts-grid');
  if (!grid) return;
  grid.innerHTML = Utils.renderSkeletonCards(6);
  try {
    const data = await API.posts.getLikedPosts({ page: 1, per_page: 12 });
    grid.innerHTML = '';
    if (!data.posts.length) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><div class="empty-icon">❤️</div><div class="empty-title">No liked posts yet</div></div>`;
      return;
    }
    data.posts.forEach(p => grid.insertAdjacentHTML('beforeend', renderGridThumb(p)));
    Utils.initLazyImages();
  } catch {}
}

function renderGridThumb(post) {
  const cover = Utils.coverUrl(post);
  return `
    <a href="/pages/post-detail.html?id=${post.id}" style="display:block">
      ${cover
        ? `<img data-src="${cover}" src="" class="grid-post-thumb" alt="${post.title}" loading="lazy">`
        : `<div class="grid-post-thumb" style="background:var(--surface);display:flex;align-items:center;justify-content:center;font-size:2rem">🎨</div>`
      }
    </a>
  `;
}

// ─── Edit Profile Modal ───────────────────────────────────────

function showEditProfileModal() {
  const user = currentUser;
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
    <div class="modal animate-scale-in" style="max-width:520px">
      <h3 class="modal-title">Edit Profile</h3>
      <form id="edit-profile-form">
        <div class="form-group">
          <label class="form-label">Full Name</label>
          <input class="form-control" name="full_name" value="${user.full_name || ''}" placeholder="Your name">
        </div>
        <div class="form-group">
          <label class="form-label">Bio</label>
          <textarea class="form-control" name="bio" rows="3" placeholder="Tell us about yourself…">${user.bio || ''}</textarea>
        </div>
        <div class="form-group">
          <label class="form-label">Profile Picture</label>
          <input type="file" name="profile_picture" accept="image/*" class="form-control" style="padding:8px">
        </div>
        <div class="modal-actions">
          <button type="button" class="btn btn-ghost" onclick="this.closest('.modal-overlay').remove()">Cancel</button>
          <button type="submit" class="btn btn-primary">Save Changes</button>
        </div>
      </form>
    </div>
  `;
  document.body.appendChild(overlay);

  overlay.querySelector('#edit-profile-form').addEventListener('submit', async e => {
    e.preventDefault();
    const form = e.target;
    const btn = form.querySelector('[type=submit]');
    btn.disabled = true; btn.textContent = 'Saving…';
    const fd = new FormData();
    fd.append('full_name', form.full_name.value.trim());
    fd.append('bio', form.bio.value.trim());
    if (form.profile_picture.files[0]) fd.append('profile_picture', form.profile_picture.files[0]);
    try {
      const data = await API.auth.updateProfile(fd);
      Utils.showToast('Profile updated!', 'success');
      overlay.remove();
      window.location.reload();
    } catch {
      btn.disabled = false; btn.textContent = 'Save Changes';
    }
  });
}

// ─── Followers / Following modals ────────────────────────────

async function showFollowers(username) {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
    <div class="modal animate-scale-in">
      <h3 class="modal-title">Followers</h3>
      <div id="followers-list" style="max-height:400px;overflow-y:auto">
        <div class="loading-spinner"><div class="spinner"></div></div>
      </div>
      <div class="modal-actions"><button class="btn btn-ghost" onclick="this.closest('.modal-overlay').remove()">Close</button></div>
    </div>
  `;
  document.body.appendChild(overlay);
  try {
    const data = await API.users.getFollowers(username);
    const list = document.getElementById('followers-list');
    list.innerHTML = data.users.length ? data.users.map(u => `
      <div class="user-row">
        <img class="avatar avatar-sm" src="${Utils.avatarUrl(u)}" alt="${u.username}">
        <div class="user-row-info">
          <a href="/pages/profile.html?u=${u.username}" onclick="overlay.remove()" class="user-row-name">${u.full_name || u.username}</a>
          <div class="user-row-handle">@${u.username}</div>
        </div>
      </div>
    `).join('') : '<p style="color:var(--text-secondary);text-align:center;padding:20px">No followers yet</p>';
  } catch {}
}

async function showFollowing(username) {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
    <div class="modal animate-scale-in">
      <h3 class="modal-title">Following</h3>
      <div id="following-list" style="max-height:400px;overflow-y:auto">
        <div class="loading-spinner"><div class="spinner"></div></div>
      </div>
      <div class="modal-actions"><button class="btn btn-ghost" onclick="this.closest('.modal-overlay').remove()">Close</button></div>
    </div>
  `;
  document.body.appendChild(overlay);
  try {
    const data = await API.users.getFollowing(username);
    const list = document.getElementById('following-list');
    list.innerHTML = data.users.length ? data.users.map(u => `
      <div class="user-row">
        <img class="avatar avatar-sm" src="${Utils.avatarUrl(u)}" alt="${u.username}">
        <div class="user-row-info">
          <a href="/pages/profile.html?u=${u.username}" class="user-row-name">${u.full_name || u.username}</a>
          <div class="user-row-handle">@${u.username}</div>
        </div>
      </div>
    `).join('') : '<p style="color:var(--text-secondary);text-align:center;padding:20px">Not following anyone yet</p>';
  } catch {}
}

// ─── Notifications ────────────────────────────────────────────

async function loadNotifications() {
  const container = document.getElementById('notifications-list');
  if (!container) return;
  try {
    const data = await API.users.getNotifications();
    if (!data.notifications.length) {
      container.innerHTML = `<div class="empty-state" style="padding:20px 0"><div class="empty-icon" style="font-size:2rem">🔔</div><div class="empty-title">No notifications</div></div>`;
      return;
    }
    container.innerHTML = data.notifications.map(n => `
      <div class="notif-item ${n.is_read ? '' : 'unread'}">
        <img class="avatar avatar-sm" src="${Utils.avatarUrl(n.from_user)}" alt="">
        <div style="flex:1">
          <p class="notif-text"><strong>${n.from_user?.username || 'Admin'}</strong> ${n.message}</p>
          <div class="notif-time">${Utils.timeAgo(n.created_at)}</div>
        </div>
        ${!n.is_read ? '<span class="notif-unread-dot"></span>' : ''}
      </div>
    `).join('');

    if (data.unread_count > 0) {
      await API.users.readAllNotifications();
    }
  } catch {}
}

// ─── SEARCH PAGE ──────────────────────────────────────────────

async function initSearch() {
  currentUser = await Auth.loadCurrentUser();
  Auth.renderSidebarUser(currentUser);
  if (currentUser) Auth.updateNotifBadge();

  const params = new URLSearchParams(window.location.search);
  const q = params.get('q') || '';

  const searchInput = document.getElementById('search-input');
  if (searchInput && q) {
    searchInput.value = q;
    await doSearch(q);
  }

  await loadSearchCategories();
  setupSearchInput();
  setupLogout();
}

const debouncedSearch = Utils.debounce(async (q) => {
  await doSearch(q);
}, 400);

function setupSearchInput() {
  const input = document.getElementById('search-input');
  if (!input) return;
  input.addEventListener('input', () => {
    const q = input.value.trim();
    const url = new URL(window.location);
    if (q) url.searchParams.set('q', q);
    else url.searchParams.delete('q');
    window.history.replaceState({}, '', url);
    if (q.length >= 2) debouncedSearch(q);
    else if (!q) { document.getElementById('search-results').innerHTML = ''; }
  });
}

async function doSearch(q, categorySlug = '') {
  const results = document.getElementById('search-results');
  if (!results) return;
  results.innerHTML = Utils.renderSkeletonCards(6);
  try {
    const params = { q, per_page: 24 };
    if (categorySlug) params.category = categorySlug;
    const data = await API.posts.searchPosts(params);
    if (!data.posts.length) {
      results.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1">
          <div class="empty-icon">🔍</div>
          <div class="empty-title">No results for "${q}"</div>
          <div class="empty-desc">Try different keywords or browse categories below.</div>
        </div>`;
      return;
    }
    results.innerHTML = data.posts.map(post => {
      const cover = Utils.coverUrl(post);
      const highlightedTitle = Utils.highlightTerm(post.title, q);
      const highlightedExcerpt = Utils.highlightTerm(post.excerpt || '', q);
      return `
        <article class="post-card" onclick="window.location='/pages/post-detail.html?id=${post.id}'">
          ${cover ? `<img class="post-cover" data-src="${cover}" src="" alt="${post.title}" loading="lazy">` : `<div class="post-cover-placeholder">🎨</div>`}
          <div class="post-body">
            ${post.category ? `<span class="category-badge" style="color:${post.category.color}">${post.category.name}</span>` : ''}
            <h3 class="post-title">${highlightedTitle}</h3>
            <p class="post-excerpt">${highlightedExcerpt}</p>
            <div class="post-meta">
              <div class="post-author">
                <img class="avatar avatar-sm" src="${Utils.avatarUrl(post.author)}" alt="">
                <span style="font-size:0.82rem">${post.author?.username}</span>
              </div>
              <span style="font-size:0.78rem;color:var(--text-secondary)">${Utils.timeAgo(post.created_at)}</span>
            </div>
          </div>
        </article>
      `;
    }).join('');
    Utils.initLazyImages();
  } catch {}
}

async function loadSearchCategories() {
  const row = document.getElementById('category-filter');
  if (!row) return;
  try {
    const data = await API.categories.getAll();
    row.innerHTML = `<button class="chip active" data-slug="" onclick="filterSearch(this,'')">All</button>` +
      data.categories.map(c => `<button class="chip" data-slug="${c.slug}" onclick="filterSearch(this,'${c.slug}')" style="border-color:${c.color}33"><span style="width:8px;height:8px;border-radius:50%;background:${c.color};flex-shrink:0"></span>${c.name}</button>`).join('');
  } catch {}
}

function filterSearch(btn, slug) {
  document.querySelectorAll('#category-filter .chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  const q = document.getElementById('search-input')?.value.trim() || '';
  if (q) doSearch(q, slug);
}

function setupLogout() {
  const btn = document.getElementById('logout-btn');
  if (btn) btn.addEventListener('click', () => Auth.logout());
}

document.addEventListener('DOMContentLoaded', () => {
  const path = window.location.pathname;
  if (path.includes('profile')) initProfile();
  // search page has its own inline init script
});
