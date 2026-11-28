/* ============================================================
   fx.js - Small motion effects. Everything here is decoration, so
   each one is skipped when prefers-reduced-motion is set, and the
   pointer ones are skipped on touch screens.
     1) Cursor-aware glow on .glow-card (sets --gx / --gy).
     2) Magnetic buttons (.magnetic) that lean toward the pointer.
     3) Scroll-linked section dividers (--sp from 0 to 1 per section).
     4) Active nav link while scrolling.
   ============================================================ */
(function fx() {
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

  /* ---- 1) glow cards ---- */
  if (!reduce && !coarse) {
    document.addEventListener('pointermove', (e) => {
      const c = e.target.closest && e.target.closest('.glow-card');
      if (!c) return;
      const r = c.getBoundingClientRect();
      c.style.setProperty('--gx', (e.clientX - r.left) + 'px');
      c.style.setProperty('--gy', (e.clientY - r.top) + 'px');
    }, { passive: true });
  }

  /* ---- 2) magnetic buttons ---- */
  if (!reduce && !coarse) {
    document.querySelectorAll('.magnetic').forEach((b) => {
      b.addEventListener('pointermove', (e) => {
        const r = b.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
        const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
        b.style.transform = 'translate(' + (dx * 8).toFixed(1) + 'px,' + (dy * 8).toFixed(1) + 'px)';
      });
      b.addEventListener('pointerleave', () => { b.style.transform = ''; });
    });
  }

  /* ---- 3) scroll-linked dividers ---- */
  const sections = [].slice.call(document.querySelectorAll('main > section'));
  if (!reduce) {
    let queued = false;
    const paint = () => {
      queued = false;
      const vh = window.innerHeight;
      sections.forEach((s) => {
        const r = s.getBoundingClientRect();
        const p = Math.max(0, Math.min(1, (vh * 0.85 - r.top) / (vh * 0.5)));
        s.style.setProperty('--sp', p.toFixed(3));
      });
    };
    window.addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(paint); } }, { passive: true });
    window.addEventListener('resize', paint, { passive: true });
    paint();
  } else {
    sections.forEach((s) => s.style.setProperty('--sp', '1'));
  }

  /* ---- 4) active nav link ---- */
  const links = [].slice.call(document.querySelectorAll('.nav-links a'));
  if ('IntersectionObserver' in window && links.length) {
    const map = {};
    links.forEach((a) => { map[a.getAttribute('href').slice(1)] = a; });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => a.classList.remove('active'));
        const a = map[en.target.id];
        if (a) a.classList.add('active');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => io.observe(s));
  }
})();
