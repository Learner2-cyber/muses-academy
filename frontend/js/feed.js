/* ═══════════════════════════════════════════════════════════
   feed.js  –  Main feed page logic
═══════════════════════════════════════════════════════════ */

let currentPage = 1;
let isLoading = false;
let hasMore = true;
let currentFeed = 'all';     // 'all' | 'following'
let currentCategory = '';
let currentUser = null;

// ─── Bootstrap ───────────────────────────────────────────────

async function initFeed() {
  currentUser = await Auth.loadCurrentUser();
  Auth.renderSidebarUser(currentUser);
  if (currentUser) Auth.updateNotifBadge();

  // Pick up ?category= from URL (e.g. clicked from profile sidebar)
  const urlCat = new URLSearchParams(window.location.search).get('category') || '';
  if (urlCat) currentCategory = urlCat;

  setupFeedTabs();
  setupCategoryFilter();
  await loadCategories();
  await loadPosts(true);
  await loadSuggestedUsers();
  await loadTrendingCategories();
  setupInfiniteScroll();
  setupLogout();
}

// ─── Feed tabs ────────────────────────────────────────────────

function setupFeedTabs() {
  const allTab = document.getElementById('tab-all');
  const followTab = document.getElementById('tab-following');
  if (!allTab || !followTab) return;

  allTab.addEventListener('click', () => {
    if (currentFeed === 'all') return;
    currentFeed = 'all';
    allTab.classList.add('active');
    followTab.classList.remove('active');
    resetAndLoad();
  });

  followTab.addEventListener('click', () => {
    if (!currentUser) { window.location.href = '/pages/login.html'; return; }
    if (currentFeed === 'following') return;
    currentFeed = 'following';
    followTab.classList.add('active');
    allTab.classList.remove('active');
    resetAndLoad();
  });
}

// ─── Category filter ──────────────────────────────────────────

async function loadCategories() {
  try {
    const data = await API.categories.getAll();
    const row = document.getElementById('category-filter');
    if (!row) return;
    row.innerHTML = `
      <button class="chip active" data-slug="">${window.t ? t('filter.all') : 'All'}</button>
      ${data.categories.map(c => `
        <button class="chip" data-slug="${c.slug}" style="border-color:${c.color}33">
          <span style="width:8px;height:8px;border-radius:50%;background:${c.color};flex-shrink:0"></span>
          ${c.name}
        </button>
      `).join('')}
    `;
    row.querySelectorAll('.chip').forEach(btn => {
      btn.addEventListener('click', () => {
        row.querySelectorAll('.chip').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategory = btn.dataset.slug;
        resetAndLoad();
      });
    });
  } catch {}
}

function setupCategoryFilter() {}

// ─── Load posts ───────────────────────────────────────────────

function resetAndLoad() {
  currentPage = 1;
  hasMore = true;
  const grid = document.getElementById('feed-grid');
  if (grid) grid.innerHTML = Utils.renderSkeletonCards(6);
  loadPosts(true);
}

async function loadPosts(reset = false) {
  if (isLoading || !hasMore) return;
  isLoading = true;

  const grid = document.getElementById('feed-grid');
  if (!grid) return;

  if (reset) grid.innerHTML = Utils.renderSkeletonCards(6);

  try {
    let data;
    const params = { page: currentPage, per_page: 12 };
    if (currentFeed === 'following' && currentUser) {
      data = await API.posts.getFollowingFeed(params);
    } else {
      if (currentCategory) params.category = currentCategory;
      data = await API.posts.getFeed(params);
    }

    if (reset) grid.innerHTML = '';

    if (data.posts.length === 0 && reset) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1">
          <div class="empty-icon">🎨</div>
          <div class="empty-title">${window.t ? t('feed.noPosts') : 'No posts yet'}</div>
          <div class="empty-desc">
            ${currentFeed === 'following' ? (window.t ? t('feed.followToSee') : 'Follow some artists to see their work here.') : (window.t ? t('feed.beFirst') : 'Be the first to share your art!')}
          </div>
          ${currentUser ? '<a href="/pages/create-post.html" class="btn btn-primary" style="margin-top:12px">Create Post</a>' : ''}
        </div>
      `;
    } else {
      data.posts.forEach(post => {
        grid.insertAdjacentHTML('beforeend', renderPostCard(post));
      });
      Utils.initLazyImages();
    }

    hasMore = data.has_next;
    currentPage++;
  } catch {}
  isLoading = false;
}

// ─── Post card template ───────────────────────────────────────

function renderPostCard(post) {
  const cover = Utils.coverUrl(post);
  const author = post.author || {};
  return `
    <article class="post-card animate-fade-in-up" onclick="window.location='/pages/post-detail.html?id=${post.id}'">
      ${cover
        ? `<img class="post-cover" data-src="${cover}" src="" alt="${post.title}" loading="lazy">`
        : `<div class="post-cover-placeholder">🎨</div>`
      }
      <div class="post-body">
        ${post.category ? `<span class="category-badge" style="color:${post.category.color || 'var(--accent)'};border-color:${post.category.color || 'var(--primary)'}33">${post.category.name}</span>` : ''}
        <h3 class="post-title">${post.title}</h3>
        <p class="post-excerpt">${post.excerpt || ''}</p>
        <div class="post-meta">
          <div class="post-author">
            <div class="avatar-ring">
              <img class="avatar avatar-sm" src="${Utils.avatarUrl(author)}" alt="${author.username}">
            </div>
            <div>
              <div style="font-size:0.82rem;font-weight:600">${author.full_name || author.username}</div>
              <div style="font-size:0.72rem;color:var(--text-secondary)">${Utils.timeAgo(post.created_at)}</div>
            </div>
          </div>
          <div class="post-actions">
            <button class="action-btn ${post.is_liked ? 'liked' : ''}" onclick="event.stopPropagation();toggleLike(${post.id},this)" title="Like">
              <svg viewBox="0 0 24 24" fill="${post.is_liked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
              <span class="like-count">${Utils.formatNum(post.likes_count || 0)}</span>
            </button>
            <button class="action-btn" onclick="event.stopPropagation();window.location='/pages/post-detail.html?id=${post.id}#comments'" title="Comments">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
              ${Utils.formatNum(post.comments_count || 0)}
            </button>
            <button class="action-btn ${post.is_saved ? 'saved' : ''}" onclick="event.stopPropagation();toggleSave(${post.id},this)" title="Save">
              <svg viewBox="0 0 24 24" fill="${post.is_saved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
              </svg>
            </button>
            <span class="action-btn" style="cursor:default">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
              </svg>
              ${Utils.formatNum(post.view_count || 0)}
            </span>
          </div>
        </div>
      </div>
    </article>
  `;
}

// ─── Like / Save toggles ──────────────────────────────────────

async function toggleLike(postId, btn) {
  if (!currentUser) { window.location.href = '/pages/login.html'; return; }
  btn.classList.add('like-pop');
  setTimeout(() => btn.classList.remove('like-pop'), 400);
  try {
    const data = await API.posts.likePost(postId);
    const svg = btn.querySelector('svg');
    const count = btn.querySelector('.like-count');
    if (data.liked) {
      btn.classList.add('liked');
      svg.setAttribute('fill', 'currentColor');
    } else {
      btn.classList.remove('liked');
      svg.setAttribute('fill', 'none');
    }
    if (count) count.textContent = Utils.formatNum(data.likes_count);
  } catch {}
}

async function toggleSave(postId, btn) {
  if (!currentUser) { window.location.href = '/pages/login.html'; return; }
  try {
    const data = await API.posts.savePost(postId);
    const svg = btn.querySelector('svg');
    if (data.saved) {
      btn.classList.add('saved');
      svg.setAttribute('fill', 'currentColor');
      Utils.showToast('Post saved!', 'success');
    } else {
      btn.classList.remove('saved');
      svg.setAttribute('fill', 'none');
      Utils.showToast('Post unsaved', 'info');
    }
  } catch {}
}

// ─── Right sidebar: Suggested users ──────────────────────────

async function loadSuggestedUsers() {
  const el = document.getElementById('suggested-users');
  if (!el || !currentUser) return;
  try {
    const data = await API.users.getSuggestions();
    if (!data.users.length) { el.closest('.trending-card')?.remove(); return; }
    el.innerHTML = data.users.slice(0, 4).map(u => `
      <div class="user-row">
        <div class="avatar-ring">
          <img class="avatar avatar-sm" src="${Utils.avatarUrl(u)}" alt="${u.username}">
        </div>
        <div class="user-row-info">
          <a href="/pages/profile.html?u=${u.username}" class="user-row-name">${u.full_name || u.username}</a>
          <div class="user-row-handle">@${u.username}</div>
        </div>
        <button class="btn btn-ghost btn-sm" onclick="followUser('${u.username}',this)">${window.t ? t('post.follow') : 'Follow'}</button>
      </div>
    `).join('');
  } catch {}
}

async function followUser(username, btn) {
  if (!currentUser) { window.location.href = '/pages/login.html'; return; }
  try {
    const data = await API.users.followUser(username);
    btn.textContent = data.following ? (window.t ? t('post.following') : 'Following') : (window.t ? t('post.follow') : 'Follow');
    if (data.following) btn.classList.replace('btn-ghost', 'btn-primary');
    else btn.classList.replace('btn-primary', 'btn-ghost');
  } catch {}
}

// ─── Right sidebar: Trending categories ──────────────────────

async function loadTrendingCategories() {
  const el = document.getElementById('trending-categories');
  if (!el) return;
  try {
    const data = await API.categories.getAll();
    const sorted = data.categories.sort((a, b) => b.posts_count - a.posts_count).slice(0, 6);
    el.innerHTML = sorted.map(c => `
      <div class="trending-item" onclick="filterByCategory('${c.slug}')">
        <span class="trending-cat-dot" style="background:${c.color}"></span>
        <span class="trending-cat-name">${c.name}</span>
        <span class="trending-cat-count">${Utils.formatNum(c.posts_count)}</span>
      </div>
    `).join('');
  } catch {}
}

function filterByCategory(slug) {
  currentCategory = slug;
  const chips = document.querySelectorAll('#category-filter .chip');
  chips.forEach(c => {
    c.classList.toggle('active', c.dataset.slug === slug);
  });
  resetAndLoad();
}

// ─── Infinite scroll ──────────────────────────────────────────

function setupInfiniteScroll() {
  const trigger = document.getElementById('load-more-trigger');
  if (!trigger) return;
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !isLoading && hasMore) {
      loadPosts();
    }
  }, { rootMargin: '300px' });
  observer.observe(trigger);
}

// ─── Logout ───────────────────────────────────────────────────

function setupLogout() {
  const btn = document.getElementById('logout-btn');
  if (btn) btn.addEventListener('click', () => Auth.logout());
}

// ─── Right sidebar search ─────────────────────────────────────

function setupSidebarSearch() {
  const input = document.getElementById('sidebar-search');
  if (!input) return;
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter' && input.value.trim()) {
      window.location.href = `/pages/search.html?q=${encodeURIComponent(input.value.trim())}`;
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  setupSidebarSearch();
  initFeed();
});
