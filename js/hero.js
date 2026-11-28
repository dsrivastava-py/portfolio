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
    const roles = ['Business data and strategy analyst', 'AI data consultant', 'B.Com and IIT Madras student', 'Builder of useful tools'];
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

  /* ---------- 2) cursor-follow glow ---------- */
  (function glow() {
    const hero = document.getElementById('hero');
    const g = document.getElementById('hero-glow');
    if (!hero || !g || reduceMotion || coarse) return;
    hero.addEventListener('mousemove', (e) => {
      const r = hero.getBoundingClientRect();
      g.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
      g.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
      g.style.opacity = '1';
    }, { passive: true });
    hero.addEventListener('mouseleave', () => { g.style.opacity = '0'; });
  })();

  /* ---------- 3) route drawing ----------
     The hero route (SVG) draws itself once on load through CSS. Here we only
     add a gentle pointer parallax, skipped for touch and reduced motion. */
  (function route() {
    const viz = document.querySelector('.hero-viz');
    const svg = document.getElementById('hero-route');
    if (!viz || !svg) return;
    svg.classList.add('go');
    if (reduceMotion || coarse) return;
    const hero = document.getElementById('hero');
    hero.addEventListener('mousemove', (e) => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      viz.style.transform = 'translate(' + (x * -14).toFixed(1) + 'px,' + (y * -10).toFixed(1) + 'px)';
    }, { passive: true });
    hero.addEventListener('mouseleave', () => { viz.style.transform = ''; });
  })();
})();
