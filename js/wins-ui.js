/* ============================================================
   wins-ui.js - Wins carousel, grid, detail modal and image
   placeholders. Data comes from window.WINS (wins.js).
   - Carousel: CSS scroll-snap (swipe), prev/next buttons, dots,
     arrow keys on the track. No autoplay.
   - Any [data-win="id"] control opens the detail modal.
   - Missing images (assets/wins/ is owner-supplied) are replaced by
     a themed placeholder, never a broken-image icon.
   - Modal: focus trap, background inert, Esc closes, focus returns.
   ============================================================ */
(function wins() {
  const list = window.WINS;
  const track = document.getElementById('wins-track');
  const modal = document.getElementById('wins-modal');
  if (!list || !track || !modal) return;

  const panel = modal.querySelector('.wn-panel');
  const content = document.getElementById('wins-content');
  const closeBtn = document.getElementById('wins-close');
  const reduce = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const T = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const ICON = (id) => '<svg class="icon" aria-hidden="true"><use href="#' + id + '"/></svg>';
  const byId = {}; list.forEach(w => { byId[w.id] = w; });
  const CAT_ICON = { Competition: 'i-trophy', Leadership: 'i-award', 'Client work': 'i-badge', Recognition: 'i-award' };

  /* ---------- placeholders and image loading ---------- */
  function placeholder(label, icon, mono) {
    const d = T('div', 'wn-ph' + (mono ? ' wn-ph-mono' : ''));
    d.setAttribute('role', 'img');
    d.setAttribute('aria-label', label);
    if (mono) d.appendChild(T('span', 'wn-ph-mono-text', mono));
    else {
      const i = T('span', 'wn-ph-icon'); i.innerHTML = ICON(icon || 'i-trophy'); d.appendChild(i);
      d.appendChild(T('span', 'wn-ph-text', 'Photo coming soon'));
    }
    return d;
  }

  // Fill `host` with the first image in `imgs` that loads; if none do, a placeholder.
  function loadFirst(host, imgs, opts) {
    opts = opts || {};
    let k = 0;
    const fail = () => {
      host.innerHTML = '';
      host.appendChild(placeholder(opts.label || 'Photo coming soon', opts.icon, opts.mono));
      host.classList.add('is-empty');
    };
    const next = () => {
      if (k >= imgs.length) { fail(); return; }
      const it = imgs[k++];
      const img = new Image();
      img.alt = it.alt || '';
      img.decoding = 'async';
      if (opts.width) { img.width = opts.width; img.height = opts.height; }
      img.addEventListener('error', next, { once: true });
      img.addEventListener('load', () => { host.classList.remove('is-empty'); }, { once: true });
      host.innerHTML = '';
      host.appendChild(img);
      img.src = it.src;
    };
    next();
  }

  /* ---------- carousel ---------- */
  const dotsBox = document.getElementById('wins-dots');
  const prevBtn = document.getElementById('wins-prev');
  const nextBtn = document.getElementById('wins-next');
  const status = document.getElementById('wins-status');
  const slides = [];

  list.forEach((w, i) => {
    const s = T('article', 'wn-slide');
    s.setAttribute('role', 'group');
    s.setAttribute('aria-roledescription', 'slide');
    s.setAttribute('aria-label', (i + 1) + ' of ' + list.length + ': ' + w.title);
    const media = T('div', 'wn-slide-media');
    s.appendChild(media);
    const body = T('div', 'wn-slide-body');
    const chip = T('span', 'wn-chip'); chip.innerHTML = ICON(CAT_ICON[w.category] || 'i-trophy'); chip.appendChild(document.createTextNode(w.category));
    body.appendChild(chip);
    body.appendChild(T('h3', 'wn-slide-title', w.title));
    body.appendChild(T('div', 'wn-slide-meta', w.org + ' \u00b7 ' + w.date));
    body.appendChild(T('p', 'wn-slide-sum', w.summary));
    const more = T('button', 'btn-primary wn-more'); more.type = 'button'; more.setAttribute('data-win', w.id);
    more.innerHTML = 'Read the story <svg class="icon" style="font-size:11px;" aria-hidden="true"><use href="#i-arrow-right"/></svg>';
    body.appendChild(more);
    if (w.images.length > 1) body.appendChild(T('div', 'wn-count', w.images.length + ' photos'));
    s.appendChild(body);
    s.addEventListener('click', e => { if (!e.target.closest('button')) more.click(); });
    track.appendChild(s);
    slides.push(s);
    loadFirst(media, w.images, { label: w.title + ': photo coming soon', icon: CAT_ICON[w.category], width: 1200, height: 750 });
    const img = media.querySelector('img'); if (img) img.loading = i === 0 ? 'eager' : 'lazy';

    const dot = T('button', 'wn-dot'); dot.type = 'button';
    dot.setAttribute('aria-label', 'Go to win ' + (i + 1) + ': ' + w.title);
    dot.addEventListener('click', () => goTo(i));
    dotsBox.appendChild(dot);
  });

  function slideW() { return slides[0].getBoundingClientRect().width + (parseFloat(getComputedStyle(track).columnGap) || 0); }
  function index() { return Math.max(0, Math.min(list.length - 1, Math.round(track.scrollLeft / slideW()))); }
  function goTo(i) { track.scrollTo({ left: i * slideW(), behavior: reduce() ? 'auto' : 'smooth' }); }
  function step(dir) { goTo(Math.max(0, Math.min(list.length - 1, index() + dir))); }

  let raf = 0;
  function sync() {
    raf = 0;
    const i = index();
    [].forEach.call(dotsBox.children, (d, k) => { d.classList.toggle('on', k === i); if (k === i) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
    prevBtn.disabled = i === 0;
    nextBtn.disabled = i === list.length - 1;
    status.textContent = 'Win ' + (i + 1) + ' of ' + list.length;
  }
  track.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(sync); }, { passive: true });
  window.addEventListener('resize', sync);
  prevBtn.addEventListener('click', () => step(-1));
  nextBtn.addEventListener('click', () => step(1));
  track.addEventListener('keydown', e => {
    if (e.target !== track) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
  });
  sync();

  /* ---------- grid ---------- */
  const grid = document.getElementById('wins-grid');
  list.forEach(w => {
    const b = T('button', 'wn-tile glow-card'); b.type = 'button'; b.setAttribute('data-win', w.id);
    b.appendChild(T('span', 'wn-tile-cat', w.category));
    b.appendChild(T('span', 'wn-tile-title', w.title));
    b.appendChild(T('span', 'wn-tile-meta', w.org));
    b.appendChild(T('span', 'wn-tile-date', w.date));
    grid.appendChild(b);
  });

  /* ---------- education banners (same loader, monogram placeholder) ---------- */
  [].forEach.call(document.querySelectorAll('[data-banner]'), host => {
    loadFirst(host, [{ src: host.getAttribute('data-banner'), alt: host.getAttribute('data-alt') || '' }],
      { label: host.getAttribute('data-alt') || 'Campus photo coming soon', mono: host.getAttribute('data-mono'), width: 1200, height: 420 });
    const img = host.querySelector('img'); if (img) img.loading = 'lazy';
  });

  /* ---------- modal ---------- */
  let current = null, opener = null, closing = false, closeTimer = null;
  const inerted = [];
  function setBackgroundInert(on) {
    if (on) {
      [].forEach.call(document.body.children, n => {
        if (n === modal || n.tagName === 'SCRIPT' || n.id === 'toast' || n.inert) return;
        n.inert = true; inerted.push(n);
      });
    } else inerted.splice(0).forEach(n => { n.inert = false; });
  }

  function render(w) {
    content.innerHTML = '';
    const eb = T('div', 'wn-eyebrow'); eb.textContent = w.category + ' \u00b7 ' + w.date;
    content.appendChild(eb);
    const h = T('h3', 'wn-title', w.title); h.id = 'wins-title'; content.appendChild(h);
    content.appendChild(T('p', 'wn-org', w.org));
    content.appendChild(T('p', 'wn-detail', w.detail));
    const g = T('div', 'wn-gallery' + (w.images.length === 1 ? ' one' : ''));
    if (w.images.length) {
      w.images.forEach(it => {
        const f = T('figure', 'wn-fig');
        const frame = T('div', 'wn-fig-frame');
        f.appendChild(frame);
        f.appendChild(T('figcaption', '', it.caption));
        g.appendChild(f);
        loadFirst(frame, [it], { label: it.caption + ': photo coming soon', icon: CAT_ICON[w.category], width: 960, height: 640 });
        const img = frame.querySelector('img'); if (img) img.loading = 'lazy';
      });
    } else {
      const f = T('figure', 'wn-fig'); const frame = T('div', 'wn-fig-frame');
      frame.appendChild(placeholder('No photo for this win yet', CAT_ICON[w.category]));
      frame.classList.add('is-empty');
      f.appendChild(frame); f.appendChild(T('figcaption', '', 'No photo for this one yet'));
      g.appendChild(f);
    }
    content.appendChild(g);
    panel.scrollTop = 0;
  }

  function open(id, from) {
    const w = byId[id]; if (!w) return;
    if (!current) opener = from || document.activeElement;
    if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }
    current = id; closing = false;
    render(w);
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    panel.setAttribute('aria-labelledby', 'wins-title');
    document.documentElement.classList.add('wn-lock');
    setBackgroundInert(true);
    requestAnimationFrame(() => modal.classList.add('show'));
    closeBtn.focus({ preventScroll: true });
  }

  function close() {
    if (!current || closing) return;
    closing = true;
    modal.classList.remove('show');
    const done = () => {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.documentElement.classList.remove('wn-lock');
      setBackgroundInert(false);
      closeTimer = null;
      content.innerHTML = '';
      current = null; closing = false;
      if (opener && opener.focus) { try { opener.focus({ preventScroll: true }); } catch (e) {} }
      opener = null;
    };
    if (reduce()) done(); else closeTimer = setTimeout(done, 200);
  }

  document.addEventListener('click', e => {
    const t = e.target.closest('[data-win]');
    if (!t) return;
    e.preventDefault();
    open(t.getAttribute('data-win'), t);
  });
  closeBtn.addEventListener('click', close);
  modal.querySelector('.wn-backdrop').addEventListener('click', close);
  document.addEventListener('keydown', e => {
    if (!current) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key !== 'Tab') return;
    const f = [].filter.call(panel.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'), n => n.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
})();
