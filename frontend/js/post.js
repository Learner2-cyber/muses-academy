/* ═══════════════════════════════════════════════════════════
   post.js  –  Post detail, create, and edit pages
═══════════════════════════════════════════════════════════ */

let currentUser = null;
let currentPost = null;

// ─── POST DETAIL ──────────────────────────────────────────────

async function initPostDetail() {
  const params = new URLSearchParams(window.location.search);
  const postId = params.get('id');
  if (!postId) { window.location.href = '/pages/feed.html'; return; }

  currentUser = await Auth.loadCurrentUser();
  Auth.renderSidebarUser(currentUser);
  if (currentUser) Auth.updateNotifBadge();

  await loadPost(postId);
  await loadComments(postId);
  await loadRelated();
  setupCommentForm(postId);
  setupLogout();
}

async function loadPost(postId) {
  const container = document.getElementById('post-container');
  if (!container) return;
  container.innerHTML = `<div class="loading-spinner"><div class="spinner"></div></div>`;

  try {
    const data = await API.posts.getPost(postId);
    currentPost = data.post;
    renderPost(currentPost);
  } catch {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🚫</div>
        <div class="empty-title">Post not found</div>
        <div class="empty-desc">This post may have been removed or blocked.</div>
        <a href="/pages/feed.html" class="btn btn-primary" style="margin-top:16px">Back to Feed</a>
      </div>`;
  }
}

function renderPost(post) {
  const container = document.getElementById('post-container');
  const cover = Utils.coverUrl(post);
  const author = post.author || {};
  const isOwner = currentUser && currentUser.id === author.id;
  const isAdmin = currentUser && currentUser.role === 'admin';

  container.innerHTML = `
    ${cover ? `<img src="${cover}" class="post-hero" alt="${post.title}">` : ''}
    <div class="post-header">
      <div class="category-badge" style="${post.category ? `color:${post.category.color}` : ''}">${post.category ? post.category.name : 'Uncategorized'}</div>
      <h1 class="post-detail-title">${post.title}</h1>
      <div class="post-author-bar">
        <a href="/pages/profile.html?u=${author.username}" class="avatar-ring">
          <img class="avatar avatar-md" src="${Utils.avatarUrl(author)}" alt="${author.username}">
        </a>
        <div style="flex:1">
          <a href="/pages/profile.html?u=${author.username}" style="font-weight:700;color:var(--accent)">${author.full_name || author.username}</a>
          <div style="font-size:0.8rem;color:var(--text-secondary)">@${author.username} · ${Utils.timeAgo(post.created_at)}</div>
        </div>
        ${currentUser && !isOwner ? `<button class="btn btn-ghost btn-sm" id="follow-author-btn" onclick="toggleFollowAuthor('${author.username}',this)">${post.author.is_following ? 'Following' : 'Follow'}</button>` : ''}
        ${isOwner ? `<a href="/pages/edit-post.html?id=${post.id}" class="btn btn-ghost btn-sm">Edit</a>` : ''}
        ${(isOwner || isAdmin) ? `<button class="btn btn-danger btn-sm" onclick="deletePost(${post.id})">Delete</button>` : ''}
      </div>
    </div>
    <div class="rich-content">${Utils.renderMarkdown(post.content)}</div>
    ${post.media_urls && post.media_urls.length ? renderMediaGallery(post.media_urls) : ''}
    <div class="post-actions-bar">
      <button class="action-group ${post.is_liked ? 'active-like' : ''}" id="like-btn" onclick="toggleLike(${post.id})">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="${post.is_liked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
        <span id="like-count">${Utils.formatNum(post.likes_count)}</span> Likes
      </button>
      <button class="action-group ${post.is_saved ? 'active-save' : ''}" id="save-btn" onclick="toggleSave(${post.id})">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="${post.is_saved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
          <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
        </svg>
        ${post.is_saved ? 'Saved' : 'Save'}
      </button>
      <span class="action-group" style="cursor:default">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
        </svg>
        ${Utils.formatNum(post.view_count)} Views
      </span>
      <button class="action-group" onclick="sharePost()">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
        </svg>
        Share
      </button>
    </div>
  `;

  document.title = `${post.title} – Muses' Academy`;
}

function renderMediaGallery(urls) {
  return `
    <div class="media-gallery">
      ${urls.map(url => {
        if (/\.(mp4|webm|mov|avi)$/i.test(url)) return `<div class="media-item"><video src="${url}" controls></video></div>`;
        if (/\.(mp3|wav|ogg|flac)$/i.test(url)) return `<div class="media-item"><audio src="${url}" controls style="width:100%"></audio></div>`;
        return `<div class="media-item"><img src="${url}" alt="Media" loading="lazy"></div>`;
      }).join('')}
    </div>
  `;
}

async function toggleLike(postId) {
  if (!currentUser) { window.location.href = '/pages/login.html'; return; }
  const btn = document.getElementById('like-btn');
  const count = document.getElementById('like-count');
  btn.classList.add('like-pop');
  setTimeout(() => btn.classList.remove('like-pop'), 400);
  try {
    const data = await API.posts.likePost(postId);
    const svg = btn.querySelector('svg');
    if (data.liked) { btn.classList.add('active-like'); svg.setAttribute('fill', 'currentColor'); }
    else { btn.classList.remove('active-like'); svg.setAttribute('fill', 'none'); }
    if (count) count.textContent = Utils.formatNum(data.likes_count);
  } catch {}
}

async function toggleSave(postId) {
  if (!currentUser) { window.location.href = '/pages/login.html'; return; }
  const btn = document.getElementById('save-btn');
  try {
    const data = await API.posts.savePost(postId);
    const svg = btn.querySelector('svg');
    if (data.saved) {
      btn.classList.add('active-save'); svg.setAttribute('fill', 'currentColor');
      btn.innerHTML = btn.innerHTML.replace(/Save.*/, 'Saved');
      Utils.showToast('Post saved!', 'success');
    } else {
      btn.classList.remove('active-save'); svg.setAttribute('fill', 'none');
      btn.innerHTML = btn.innerHTML.replace(/Saved.*/, 'Save');
    }
  } catch {}
}

async function toggleFollowAuthor(username, btn) {
  if (!currentUser) { window.location.href = '/pages/login.html'; return; }
  try {
    const data = await API.users.followUser(username);
    btn.textContent = data.following ? 'Following' : 'Follow';
  } catch {}
}

async function deletePost(postId) {
  Utils.showModal({
    title: 'Delete Post',
    body: 'Are you sure you want to delete this post? This cannot be undone.',
    confirmText: 'Delete',
    danger: true,
    onConfirm: async () => {
      try {
        await API.posts.deletePost(postId);
        Utils.showToast('Post deleted', 'success');
        setTimeout(() => { window.location.href = '/pages/feed.html'; }, 800);
      } catch {}
    }
  });
}

function sharePost() {
  if (navigator.share) {
    navigator.share({ title: currentPost?.title, url: window.location.href }).catch(() => {});
  } else {
    navigator.clipboard.writeText(window.location.href);
    Utils.showToast('Link copied to clipboard!', 'success');
  }
}

// ─── Comments ─────────────────────────────────────────────────

async function loadComments(postId) {
  const container = document.getElementById('comments-list');
  if (!container) return;
  try {
    const data = await API.comments.getComments(postId);
    if (!data.comments.length) {
      container.innerHTML = `<div class="empty-state" style="padding:30px 0"><div class="empty-icon" style="font-size:2rem">💬</div><div class="empty-title">No comments yet – be the first!</div></div>`;
      return;
    }
    container.innerHTML = data.comments.map(c => renderComment(c, postId, true)).join('');
  } catch {}
}

function renderComment(c, postId, withReplies = false) {
  const isOwner = currentUser && currentUser.id === c.author?.id;
  const isAdmin = currentUser && currentUser.role === 'admin';
  const replies = withReplies && c.replies ? c.replies.map(r => `<div class="replies-container">${renderComment(r, postId, false)}</div>`).join('') : '';

  return `
    <div class="comment-item" id="comment-${c.id}">
      <img class="avatar avatar-sm" src="${Utils.avatarUrl(c.author)}" alt="${c.author?.username}">
      <div style="flex:1">
        <div class="comment-body">
          <div class="comment-header">
            <span class="comment-username">${c.author?.username}</span>
            <span class="comment-time">${Utils.timeAgo(c.created_at)}</span>
            ${(isOwner || isAdmin) ? `<button onclick="deleteComment(${c.id})" style="margin-left:auto;font-size:0.75rem;color:var(--text-secondary);cursor:pointer">Delete</button>` : ''}
          </div>
          <p class="comment-text">${c.content}</p>
        </div>
        <div class="comment-footer">
          ${currentUser ? `<button class="comment-reply-btn" onclick="showReplyForm(${c.id},${postId})">Reply</button>` : ''}
        </div>
        <div id="reply-form-${c.id}"></div>
        ${replies}
      </div>
    </div>
  `;
}

function showReplyForm(commentId, postId) {
  const container = document.getElementById(`reply-form-${commentId}`);
  if (!container) return;
  if (container.innerHTML) { container.innerHTML = ''; return; }
  container.innerHTML = `
    <div style="display:flex;gap:10px;margin-top:10px;align-items:flex-start">
      <img class="avatar avatar-sm" src="${Utils.avatarUrl(currentUser)}" alt="">
      <div style="flex:1">
        <textarea class="comment-input" id="reply-input-${commentId}" placeholder="Write a reply…" style="min-height:60px"></textarea>
        <div style="display:flex;gap:8px;margin-top:8px">
          <button class="btn btn-primary btn-sm" onclick="submitReply(${commentId},${postId})">Reply</button>
          <button class="btn btn-ghost btn-sm" onclick="document.getElementById('reply-form-${commentId}').innerHTML=''">Cancel</button>
        </div>
      </div>
    </div>
  `;
}

async function submitReply(commentId, postId) {
  const input = document.getElementById(`reply-input-${commentId}`);
  const content = input.value.trim();
  if (!content) return;
  try {
    await API.comments.replyComment(commentId, { content });
    await loadComments(postId);
    Utils.showToast('Reply added', 'success');
  } catch {}
}

function setupCommentForm(postId) {
  const form = document.getElementById('comment-form');
  if (!form) return;
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!currentUser) { window.location.href = '/pages/login.html'; return; }
    const input = form.querySelector('textarea');
    const content = input.value.trim();
    if (!content) return;
    const btn = form.querySelector('button[type=submit]');
    btn.disabled = true;
    try {
      await API.comments.addComment(postId, { content });
      input.value = '';
      await loadComments(postId);
      Utils.showToast('Comment added!', 'success');
    } catch {}
    btn.disabled = false;
  });
}

async function deleteComment(commentId) {
  Utils.showModal({
    title: 'Delete Comment',
    body: 'Delete this comment?',
    confirmText: 'Delete',
    danger: true,
    onConfirm: async () => {
      try {
        await API.comments.deleteComment(commentId);
        document.getElementById(`comment-${commentId}`)?.remove();
        Utils.showToast('Comment deleted', 'success');
      } catch {}
    }
  });
}

async function loadRelated() {
  if (!currentPost) return;
  const container = document.getElementById('related-grid');
  if (!container) return;
  try {
    const catSlug = currentPost.category?.slug;
    const params = { per_page: 4 };
    if (catSlug) params.category = catSlug;
    const data = await API.posts.getFeed(params);
    const filtered = data.posts.filter(p => p.id !== currentPost.id).slice(0, 3);
    if (!filtered.length) { document.getElementById('related-posts')?.remove(); return; }
    container.innerHTML = filtered.map(p => {
      const cover = Utils.coverUrl(p);
      return `
        <a href="/pages/post-detail.html?id=${p.id}" class="post-card" style="text-decoration:none">
          ${cover ? `<img class="post-cover" src="${cover}" alt="${p.title}">` : `<div class="post-cover-placeholder">🎨</div>`}
          <div class="post-body">
            <h3 class="post-title" style="font-size:0.95rem">${p.title}</h3>
            <p class="post-excerpt" style="font-size:0.8rem">${p.excerpt || ''}</p>
          </div>
        </a>
      `;
    }).join('');
  } catch {}
}

// ─── CREATE POST ──────────────────────────────────────────────

async function initCreatePost() {
  if (!Auth.requireAuth()) return;
  currentUser = await Auth.loadCurrentUser();
  if (!currentUser) return;
  Auth.renderSidebarUser(currentUser);

  await loadCategoryPills();
  setupFormattingToolbar();
  setupCoverUpload();
  setupMediaUpload();
  setupPublishToggle();
  setupCreateForm();
  setupLivePreview();
  setupLogout();
}

async function loadCategoryPills() {
  const pills = document.getElementById('category-pills');
  if (!pills) return;
  try {
    const data = await API.categories.getAll();
    pills.innerHTML = `<button class="category-pill" data-id="">None</button>` +
      data.categories.map(c => `<button class="category-pill" data-id="${c.id}" data-color="${c.color}">${c.name}</button>`).join('');

    pills.querySelectorAll('.category-pill').forEach(p => {
      p.addEventListener('click', () => {
        pills.querySelectorAll('.category-pill').forEach(x => x.classList.remove('active'));
        p.classList.add('active');
        document.getElementById('selected-category').value = p.dataset.id;
      });
    });
    pills.querySelector('[data-id=""]').classList.add('active');
  } catch {}
}

function setupFormattingToolbar() {
  const toolbar = document.getElementById('formatting-toolbar');
  const textarea = document.getElementById('content-textarea');
  if (!toolbar || !textarea) return;

  const buttons = {
    'B': () => wrap(textarea, '**', '**'),
    'I': () => wrap(textarea, '*', '*'),
    'H2': () => insertLine(textarea, '## '),
    'H3': () => insertLine(textarea, '### '),
    '"': () => insertLine(textarea, '> '),
    '</> ': () => wrap(textarea, '`', '`'),
    '🔗': () => {
      const url = prompt('Enter URL:');
      if (url) wrap(textarea, '[', `](${url})`);
    },
    '—': () => insertLine(textarea, '---'),
  };

  Object.entries(buttons).forEach(([label, fn]) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'format-btn';
    btn.innerHTML = label;
    btn.title = label;
    btn.addEventListener('click', fn);
    toolbar.appendChild(btn);
  });
}

function wrap(textarea, before, after) {
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  const sel = textarea.value.substring(start, end) || 'text';
  textarea.value = textarea.value.substring(0, start) + before + sel + after + textarea.value.substring(end);
  textarea.focus();
  updatePreview();
}

function insertLine(textarea, prefix) {
  const pos = textarea.selectionStart;
  const before = textarea.value.substring(0, pos);
  const after = textarea.value.substring(pos);
  const nl = before.endsWith('\n') || before === '' ? '' : '\n';
  textarea.value = before + nl + prefix + after;
  textarea.focus();
  updatePreview();
}

function setupCoverUpload() {
  const input = document.getElementById('cover-input');
  const preview = document.getElementById('cover-preview');
  const dropZone = document.getElementById('cover-drop-zone');
  if (!input || !dropZone) return;

  dropZone.addEventListener('click', () => input.click());
  dropZone.addEventListener('dragover', e => { e.preventDefault(); dropZone.classList.add('dragging'); });
  dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragging'));
  dropZone.addEventListener('drop', e => {
    e.preventDefault();
    dropZone.classList.remove('dragging');
    const file = e.dataTransfer.files[0];
    if (file) handleCoverFile(file);
  });

  input.addEventListener('change', () => {
    if (input.files[0]) handleCoverFile(input.files[0]);
  });

  async function handleCoverFile(file) {
    if (!file.type.startsWith('image/')) { Utils.showToast('Please select an image file', 'warning'); return; }
    const localUrl = URL.createObjectURL(file);
    if (preview) { preview.src = localUrl; preview.style.display = 'block'; dropZone.style.display = 'none'; }
    const changeBtn = document.getElementById('change-cover-btn');
    if (changeBtn) changeBtn.style.display = 'block';
    try {
      const data = await API.upload.uploadMedia(file, 'image');
      document.getElementById('cover-url').value = data.url;
      Utils.showToast('Cover image uploaded', 'success');
    } catch {
      if (preview) { preview.style.display = 'none'; dropZone.style.display = 'flex'; }
      if (changeBtn) changeBtn.style.display = 'none';
    }
  }
}

function setupMediaUpload() {
  const input = document.getElementById('media-input');
  const thumbs = document.getElementById('media-thumbs');
  if (!input || !thumbs) return;
  const urls = [];

  input.addEventListener('change', async () => {
    for (const file of input.files) {
      const type = file.type.startsWith('video') ? 'video' : file.type.startsWith('audio') ? 'audio' : 'image';
      try {
        const data = await API.upload.uploadMedia(file, type);
        urls.push(data.url);
        document.getElementById('media-urls-json').value = JSON.stringify(urls);
        const thumb = document.createElement('div');
        thumb.style.position = 'relative';
        thumb.innerHTML = `<img src="${file.type.startsWith('image') ? data.url : 'data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 1 1%22/>'}" class="media-thumb" alt="">
          <div class="media-thumb-remove" onclick="removeMedia(this,'${data.url}')">✕</div>`;
        thumbs.appendChild(thumb);
        Utils.showToast('Media uploaded', 'success');
      } catch {}
    }
    input.value = '';
  });
}

function removeMedia(btn, url) {
  const input = document.getElementById('media-urls-json');
  const urls = JSON.parse(input.value || '[]').filter(u => u !== url);
  input.value = JSON.stringify(urls);
  btn.closest('[style]')?.remove();
}

function setupPublishToggle() {
  const draftBtn = document.getElementById('status-draft');
  const publishBtn = document.getElementById('status-publish');
  const statusInput = document.getElementById('status-value');
  if (!draftBtn || !publishBtn) return;

  draftBtn.addEventListener('click', () => {
    draftBtn.classList.add('active');
    publishBtn.classList.remove('active');
    statusInput.value = 'draft';
  });
  publishBtn.addEventListener('click', () => {
    publishBtn.classList.add('active');
    draftBtn.classList.remove('active');
    statusInput.value = 'published';
  });
}

function setupLivePreview() {
  const textarea = document.getElementById('content-textarea');
  const preview = document.getElementById('live-preview');
  if (!textarea || !preview) return;
  textarea.addEventListener('input', updatePreview);
}

function updatePreview() {
  const textarea = document.getElementById('content-textarea');
  const preview = document.getElementById('live-preview');
  if (preview && textarea) preview.innerHTML = Utils.renderMarkdown(textarea.value) || '<p style="color:var(--text-secondary);font-style:italic">Preview will appear here…</p>';
}

function setupCreateForm() {
  const form = document.getElementById('create-post-form');
  if (!form) return;
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = form.querySelector('[type=submit]');
    const title = document.getElementById('post-title').value.trim();
    const content = document.getElementById('content-textarea').value.trim();
    if (!title) { Utils.showToast('Title is required', 'warning'); return; }
    if (!content) { Utils.showToast('Content is required', 'warning'); return; }

    btn.disabled = true; btn.textContent = 'Publishing…';

    const payload = {
      title,
      content,
      excerpt: document.getElementById('excerpt')?.value.trim() || '',
      category_id: document.getElementById('selected-category')?.value || null,
      cover_image: document.getElementById('cover-url')?.value || '',
      media_urls: JSON.parse(document.getElementById('media-urls-json')?.value || '[]'),
      status: document.getElementById('status-value')?.value || 'published',
    };
    if (!payload.category_id) payload.category_id = null;

    try {
      const data = await API.posts.createPost(payload);
      Utils.showToast('Post published!', 'success');
      setTimeout(() => { window.location.href = `/pages/post-detail.html?id=${data.post.id}`; }, 800);
    } catch {
      btn.disabled = false; btn.textContent = 'Publish';
    }
  });
}

// ─── EDIT POST ────────────────────────────────────────────────

async function initEditPost() {
  if (!Auth.requireAuth()) return;
  currentUser = await Auth.loadCurrentUser();
  if (!currentUser) return;

  const params = new URLSearchParams(window.location.search);
  const postId = params.get('id');
  if (!postId) { window.location.href = '/pages/feed.html'; return; }

  try {
    const data = await API.posts.getPost(postId);
    currentPost = data.post;
    if (currentPost.author.id !== currentUser.id && currentUser.role !== 'admin') {
      window.location.href = '/pages/feed.html'; return;
    }
    populateEditForm(currentPost);
    await loadCategoryPills();
    selectCurrentCategory(currentPost.category?.id);
    setupFormattingToolbar();
    setupCoverUpload();
    setupMediaUpload();
    setupPublishToggle();
    setupEditForm(postId);
    setupLivePreview();
    setupLogout();
  } catch { window.location.href = '/pages/feed.html'; }
}

function populateEditForm(post) {
  const title = document.getElementById('post-title');
  const content = document.getElementById('content-textarea');
  const excerpt = document.getElementById('excerpt');
  const coverUrl = document.getElementById('cover-url');
  const coverPreview = document.getElementById('cover-preview');
  const coverDrop = document.getElementById('cover-drop-zone');
  const mediaJson = document.getElementById('media-urls-json');
  const statusVal = document.getElementById('status-value');

  if (title) title.value = post.title;
  if (content) { content.value = post.content; updatePreview(); }
  if (excerpt) excerpt.value = post.excerpt || '';
  if (coverUrl && post.cover_image) {
    coverUrl.value = Utils.coverUrl(post) || '';
    if (coverPreview) { coverPreview.src = Utils.coverUrl(post); coverPreview.style.display = 'block'; }
    if (coverDrop) coverDrop.style.display = 'none';
  }
  if (mediaJson) mediaJson.value = JSON.stringify(post.media_urls || []);
  if (statusVal) statusVal.value = post.status;

  const pubBtn = document.getElementById('status-publish');
  const dftBtn = document.getElementById('status-draft');
  if (pubBtn && dftBtn) {
    if (post.status === 'draft') { dftBtn.classList.add('active'); pubBtn.classList.remove('active'); }
    else { pubBtn.classList.add('active'); dftBtn.classList.remove('active'); }
  }
}

function selectCurrentCategory(catId) {
  if (!catId) return;
  const pill = document.querySelector(`.category-pill[data-id="${catId}"]`);
  if (pill) {
    document.querySelectorAll('.category-pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    document.getElementById('selected-category').value = catId;
  }
}

function setupEditForm(postId) {
  const form = document.getElementById('create-post-form');
  if (!form) return;
  const btn = form.querySelector('[type=submit]');
  if (btn) btn.textContent = 'Save Changes';

  form.addEventListener('submit', async e => {
    e.preventDefault();
    btn.disabled = true; btn.textContent = 'Saving…';
    const title = document.getElementById('post-title').value.trim();
    const content = document.getElementById('content-textarea').value.trim();
    if (!title || !content) { Utils.showToast('Title and content required', 'warning'); btn.disabled=false; btn.textContent='Save Changes'; return; }

    const payload = {
      title, content,
      excerpt: document.getElementById('excerpt')?.value.trim() || '',
      category_id: document.getElementById('selected-category')?.value || null,
      cover_image: document.getElementById('cover-url')?.value || '',
      media_urls: JSON.parse(document.getElementById('media-urls-json')?.value || '[]'),
      status: document.getElementById('status-value')?.value || 'published',
    };
    if (!payload.category_id) payload.category_id = null;

    try {
      await API.posts.updatePost(postId, payload);
      Utils.showToast('Post updated!', 'success');
      setTimeout(() => { window.location.href = `/pages/post-detail.html?id=${postId}`; }, 800);
    } catch {
      btn.disabled = false; btn.textContent = 'Save Changes';
    }
  });
}

function setupLogout() {
  const btn = document.getElementById('logout-btn');
  if (btn) btn.addEventListener('click', () => Auth.logout());
}

document.addEventListener('DOMContentLoaded', () => {
  const path = window.location.pathname;
  if (path.includes('post-detail'))  initPostDetail();
  else if (path.includes('edit-post')) initEditPost();
  else if (path.includes('create-post')) initCreatePost();
});
