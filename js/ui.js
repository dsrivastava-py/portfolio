/* ============================================================
   ui.js - Page chrome behaviours: scroll-progress bar, mobile
   nav toggle, IntersectionObserver reveal-on-scroll, the toast
   helper (showToast - used by contact.js), and anchor smooth-scroll.
   Load BEFORE contact.js, which depends on the global showToast().
   Extracted verbatim from index.html.
   ============================================================ */

/* ============ NAV PROGRESS + MOBILE NAV ============ */
const navProgress = document.getElementById('nav-progress');
const menuBtn = document.getElementById('menu-btn');
const mobileNav = document.getElementById('mobile-nav');
menuBtn.addEventListener('click', () => mobileNav.classList.toggle('open'));
mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileNav.classList.remove('open')));

// rAF-batched so the layout read is cached and the style write happens once per frame
// (no layout thrash on fast scroll).
let docH = document.documentElement.scrollHeight - window.innerHeight;
let ticking = false;
function paintProgress() {
  const pct = docH > 0 ? (window.scrollY / docH) * 100 : 0;
  navProgress.style.width = pct + '%';
  ticking = false;
}
window.addEventListener('scroll', () => {
  if (!ticking) { ticking = true; requestAnimationFrame(paintProgress); }
}, { passive: true });
function recalcDocH() { docH = document.documentElement.scrollHeight - window.innerHeight; }
window.addEventListener('resize', recalcDocH, { passive: true });
window.addEventListener('load', recalcDocH);

/* ============ whenVisible - defer below-the-fold module init ============
   Runs cb the first time el nears the viewport; falls back to immediate. */
window.whenVisible = function (el, cb, opts) {
  if (!el) return;
  if (!('IntersectionObserver' in window)) { cb(); return; }
  const o = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { o.unobserve(e.target); cb(); } });
  }, opts || { rootMargin: '250px 0px' });
  o.observe(el);
};

/* ============ SCROLL REVEAL ============ */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('is-visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal-on-scroll').forEach(el => revealObserver.observe(el));

/* ============ TOAST ============ */
const toast = document.getElementById('toast');
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

/* ============ STAT COUNT-UP ============
   Counts the hero stats up from 0 the first time the strip enters view,
   cubic ease-out. Reduced-motion → jump straight to the final value. */
(function statCountUp() {
  const stats = document.querySelectorAll('.stat-val[data-count]');
  if (!stats.length) return;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const set = (el, v) => { const s = el.querySelector('.cv'); if (s) s.textContent = v + (el.dataset.suffix || ''); };

  function run(el) {
    const target = parseInt(el.dataset.count, 10) || 0;
    if (reduce) { set(el, target); return; }
    const dur = 1100, t0 = performance.now();
    (function frame(now) {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      set(el, Math.round(target * eased));
      if (p < 1) requestAnimationFrame(frame);
    })(t0);
  }

  if (!('IntersectionObserver' in window)) { stats.forEach(el => set(el, parseInt(el.dataset.count, 10) || 0)); return; }
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { run(e.target); obs.unobserve(e.target); } });
  }, { threshold: 0.5 });
  stats.forEach(el => { set(el, 0); obs.observe(el); });
})();

/* ============ SMOOTH SCROLL FOR ANCHORS ============ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const href = a.getAttribute('href');
    if (href === '#' || href.length < 2) return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
