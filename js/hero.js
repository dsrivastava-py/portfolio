/* ============================================================
   hero.js - Hero behaviours:
     1) Typewriter eyebrow cycling the roles I work in.
     2) Cursor-follow radial glow (desktop, motion-safe).
     3) The route graphic: draws itself (CSS) and drifts with the pointer.
   ============================================================ */
(function hero() {
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

  /* ---------- 1) typewriter eyebrow ---------- */
  (function typewriter() {
    const el = document.getElementById('tw');
    if (!el) return;
    const roles = ['Business data and strategy analyst', 'AI data consultant', 'Research and analytics for clients', 'Builder of useful tools'];
    if (reduceMotion) { el.textContent = roles[0]; return; }
    let ri = 0, ci = 0, deleting = false;
    function tick() {
      const word = roles[ri];
      ci += deleting ? -1 : 1;
      el.textContent = word.slice(0, ci);
      let delay = deleting ? 45 : 85;
      if (!deleting && ci === word.length) { delay = 1500; deleting = true; }
      else if (deleting && ci === 0) { deleting = false; ri = (ri + 1) % roles.length; delay = 350; }
      setTimeout(tick, delay);
    }
    setTimeout(tick, 1200);
  })();

  /* ---------- 2) cursor glow + 3) route parallax (one rAF-batched handler) ----------
     The route (SVG) draws itself once through CSS. Here we add the glow and a gentle
     pointer parallax, skipped for touch and reduced motion. */
  (function pointer() {
    const hero = document.getElementById('hero');
    const g = document.getElementById('hero-glow');
    const viz = document.querySelector('.hero-viz');
    const svg = document.getElementById('hero-route');
    if (svg) svg.classList.add('go');
    if (!hero || reduceMotion || coarse) return;
    let ev = null, queued = false;
    const paint = () => {
      queued = false;
      if (!ev) return;
      const r = hero.getBoundingClientRect();
      const px = (ev.clientX - r.left) / r.width, py = (ev.clientY - r.top) / r.height;
      if (g) {
        g.style.setProperty('--mx', (px * 100) + '%');
        g.style.setProperty('--my', (py * 100) + '%');
        g.style.opacity = '1';
      }
      if (viz) viz.style.transform = 'translate(' + ((px - 0.5) * -14).toFixed(1) + 'px,' + ((py - 0.5) * -10).toFixed(1) + 'px)';
    };
    hero.addEventListener('mousemove', (e) => {
      ev = e;
      if (!queued) { queued = true; requestAnimationFrame(paint); }
    }, { passive: true });
    hero.addEventListener('mouseleave', () => {
      ev = null;
      if (g) g.style.opacity = '0';
      if (viz) viz.style.transform = '';
    });
  })();

  /* ---------- 4) pause hero animation while it is off screen ---------- */
  (function pauseOffscreen() {
    const hero = document.getElementById('hero');
    if (!hero || !('IntersectionObserver' in window)) return;
    new IntersectionObserver((entries) => {
      hero.classList.toggle('is-offscreen', !entries[0].isIntersecting);
    }).observe(hero);
  })();
})();
