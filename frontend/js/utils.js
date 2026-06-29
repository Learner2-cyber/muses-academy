/* ═══════════════════════════════════════════════════════════
   utils.js  –  Shared helpers for Muses' Academy
═══════════════════════════════════════════════════════════ */

// ─── Toast Notifications ─────────────────────────────────────

function ensureToastContainer() {
  let c = document.getElementById('toast-container');
  if (!c) {
    c = document.createElement('div');
    c.id = 'toast-container';
    document.body.appendChild(c);
  }
  return c;
}

function showToast(message, type = 'info', duration = 4000) {
  const container = ensureToastContainer();
  const icons = { success: '✓', error: '✕', info: 'ℹ', warning: '⚠' };
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<span>${icons[type] || 'ℹ'}</span><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('toast-exit');
    toast.addEventListener('animationend', () => toast.remove(), { once: true });
    setTimeout(() => toast.remove(), 400);
  }, duration);
}

// ─── Modal ────────────────────────────────────────────────────

function showModal({ title, body, confirmText = 'Confirm', cancelText = 'Cancel', onConfirm, danger = false }) {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
    <div class="modal animate-scale-in">
      <h3 class="modal-title">${title}</h3>
      <p class="modal-body">${body}</p>
      <div class="modal-actions">
        <button class="btn btn-ghost" id="modal-cancel">${cancelText}</button>
        <button class="btn ${danger ? 'btn-danger' : 'btn-primary'}" id="modal-confirm">${confirmText}</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
  overlay.querySelector('#modal-cancel').onclick = () => overlay.remove();
  overlay.querySelector('#modal-confirm').onclick = () => { overlay.remove(); onConfirm && onConfirm(); };
  overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
}

// ─── Time Ago ─────────────────────────────────────────────────

function timeAgo(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diff = Math.floor((now - date) / 1000);
  if (diff < 60)    return 'just now';
  if (diff < 3600)  return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 604800)return `${Math.floor(diff / 86400)}d ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

// ─── Slug Generator ───────────────────────────────────────────

function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// ─── Debounce ─────────────────────────────────────────────────

function debounce(fn, delay) {
  let timer;
  return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), delay); };
}

// ─── Markdown-lite Renderer ───────────────────────────────────

function renderMarkdown(text) {
  if (!text) return '';
  let html = text
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>')
    .replace(/^---$/gm, '<hr>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code>$1</code>')
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br>');
  return `<p>${html}</p>`;
}

// ─── Image Lazy Loading ───────────────────────────────────────

function initLazyImages() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const img = e.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
        }
        observer.unobserve(img);
      }
    });
  }, { rootMargin: '200px' });

  document.querySelectorAll('img[data-src]').forEach(img => observer.observe(img));
}

// ─── Avatar URL helper ────────────────────────────────────────

function avatarUrl(user) {
  if (!user) return 'https://ui-avatars.com/api/?name=User&background=3D2410&color=F5C842';
  const pic = user.profile_picture;
  if (!pic || pic === 'default.jpg') {
    const name = encodeURIComponent(user.full_name || user.username || 'U');
    return `https://ui-avatars.com/api/?name=${name}&background=3D2410&color=F5C842&bold=true`;
  }
  if (pic.startsWith('http')) return pic;
  return `http://localhost:5001${pic}`;
}

// ─── Cover image URL helper ───────────────────────────────────

function coverUrl(post) {
  if (!post.cover_image) return null;
  if (post.cover_image.startsWith('http')) return post.cover_image;
  return `http://localhost:5001${post.cover_image}`;
}

// ─── Highlight search term ────────────────────────────────────

function highlightTerm(text, term) {
  if (!term || !text) return text;
  const regex = new RegExp(`(${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  return text.replace(regex, '<mark style="background:rgba(200,134,10,0.3);color:var(--highlight);border-radius:2px">$1</mark>');
}

// ─── Format number (1k, 2.3m) ────────────────────────────────

function formatNum(n) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace('.0', '') + 'M';
  if (n >= 1_000)     return (n / 1_000).toFixed(1).replace('.0', '') + 'k';
  return String(n);
}

// ─── Skeleton cards ───────────────────────────────────────────

function renderSkeletonCards(count = 6) {
  return Array.from({ length: count }).map(() => `
    <div class="post-card">
      <div class="skeleton-img" style="width:100%;aspect-ratio:16/9"></div>
      <div class="post-body">
        <div class="skeleton-text short" style="margin-bottom:10px"></div>
        <div class="skeleton-text wide"></div>
        <div class="skeleton-text med"></div>
        <div class="skeleton-text short" style="margin-top:16px"></div>
      </div>
    </div>
  `).join('');
}

// ─── Particles animation (auth hero) ─────────────────────────

function initParticles(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const particles = [];

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const colors = ['#C8860A', '#E8A020', '#F5C842', '#FFD580', '#7B4A1E'];

  for (let i = 0; i < 40; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 3 + 1,
      dx: (Math.random() - 0.5) * 0.6,
      dy: -(Math.random() * 0.8 + 0.2),
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: Math.random() * 0.6 + 0.2,
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color + Math.round(p.alpha * 255).toString(16).padStart(2, '0');
      ctx.fill();
      p.x += p.dx;
      p.y += p.dy;
      if (p.y < -10) { p.y = canvas.height + 10; p.x = Math.random() * canvas.width; }
      if (p.x < -10 || p.x > canvas.width + 10) p.dx *= -1;
    });
    requestAnimationFrame(draw);
  }
  draw();
}

// ─── Global expose ────────────────────────────────────────────

window.Utils = {
  showToast, showModal, timeAgo, slugify, debounce,
  renderMarkdown, initLazyImages, avatarUrl, coverUrl,
  highlightTerm, formatNum, renderSkeletonCards, initParticles,
};
