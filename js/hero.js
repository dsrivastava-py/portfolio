/* ============================================================
   hero.js — Hero "hooks":
     1) Typewriter eyebrow cycling Devansh's identities.
     2) Cursor-follow radial glow (desktop, motion-safe).
     3) A crafted, *interactive* fit visual — points ease toward
        their targets (no per-tick Math.random jitter), the cursor
        perturbs nearby points, and they settle back. The rAF loop
        is paused when the hero is off-screen or the tab is hidden
        (battery/CPU manners), and is skipped for reduced-motion.
   ============================================================ */
(function hero() {
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

  /* ---------- 1) typewriter eyebrow ---------- */
  (function typewriter() {
    const el = document.getElementById('tw');
    if (!el) return;
    const roles = ['AI Data Consultant', 'collections modeler', 'RAG builder', 'DBSCAN wrangler', 'ML & analytics'];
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

  /* ---------- 3) interactive fit visual ---------- */
  (function viz() {
    const svg = document.getElementById('hero-svg');
    const pointsG = document.getElementById('hero-points');
    const line = document.getElementById('hero-line');
    const r2Text = document.getElementById('hero-r2');
    const grid = document.getElementById('hero-grid');
    if (!svg || !pointsG || !line) return;
    const W = 500, H = 500, PAD_L = 60, PAD_R = 40, PAD_T = 40, PAD_B = 60;
    const NS = 'http://www.w3.org/2000/svg';

    // grid — built once as a single string (no innerHTML += in a loop)
    if (grid) {
      let g = '';
      for (let i = 1; i <= 7; i++) {
        const y = PAD_T + (i / 8) * (H - PAD_T - PAD_B);
        const x = PAD_L + (i / 8) * (W - PAD_L - PAD_R);
        g += `<line x1="${PAD_L}" y1="${y}" x2="${W - PAD_R}" y2="${y}"/>`;
        g += `<line x1="${x}" y1="${PAD_T}" x2="${x}" y2="${H - PAD_B}"/>`;
      }
      grid.innerHTML = g;
    }

    // deterministic-ish base points along a positive trend
    const N = 18;
    const pts = [];
    for (let i = 0; i < N; i++) {
      const x = 0.08 + (i / (N - 1)) * 0.86;
      const noise = Math.sin(i * 12.9898) * 0.5; // stable pseudo-noise, not per-frame random
      const y = Math.max(0.06, Math.min(0.94, 0.15 + 0.7 * x + noise * 0.18));
      pts.push({ x, y, tx: x, ty: y, bx: x, by: y }); // b* = home target
    }

    const toPx = p => ({
      px: PAD_L + p.x * (W - PAD_L - PAD_R),
      py: H - PAD_B - p.y * (H - PAD_T - PAD_B)
    });

    // create circle nodes ONCE; only cx/cy change per frame
    const nodes = pts.map(() => {
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('r', '5'); c.setAttribute('fill', 'var(--accent)'); c.setAttribute('opacity', '0.85');
      pointsG.appendChild(c);
      return c;
    });

    function computeLine() {
      const n = pts.length;
      const mx = pts.reduce((s, p) => s + p.x, 0) / n;
      const my = pts.reduce((s, p) => s + p.y, 0) / n;
      let num = 0, den = 0;
      pts.forEach(p => { num += (p.x - mx) * (p.y - my); den += (p.x - mx) ** 2; });
      const m = den === 0 ? 0 : num / den;
      const b = my - m * mx;
      let ssTot = 0, ssRes = 0;
      pts.forEach(p => { const pr = m * p.x + b; ssRes += (p.y - pr) ** 2; ssTot += (p.y - my) ** 2; });
      const r2 = ssTot === 0 ? 1 : Math.max(0, 1 - ssRes / ssTot);
      return { m, b, r2 };
    }

    function draw() {
      pts.forEach((p, i) => { const { px, py } = toPx(p); nodes[i].setAttribute('cx', px); nodes[i].setAttribute('cy', py); });
      const { m, b, r2 } = computeLine();
      const p1 = toPx({ x: 0, y: b });
      const p2 = toPx({ x: 1, y: m + b });
      line.setAttribute('x1', p1.px); line.setAttribute('y1', Math.max(PAD_T, Math.min(H - PAD_B, p1.py)));
      line.setAttribute('x2', p2.px); line.setAttribute('y2', Math.max(PAD_T, Math.min(H - PAD_B, p2.py)));
      if (r2Text) r2Text.textContent = `R² = ${r2.toFixed(2)}`;
    }

    // pointer perturbation (in normalized coords)
    let ptr = null;
    if (!coarse) {
      svg.addEventListener('mousemove', (e) => {
        const r = svg.getBoundingClientRect();
        const nx = ((e.clientX - r.left) / r.width) * W;
        const ny = ((e.clientY - r.top) / r.height) * H;
        ptr = { x: (nx - PAD_L) / (W - PAD_L - PAD_R), y: 1 - (ny - PAD_B) / (H - PAD_T - PAD_B) };
      }, { passive: true });
      svg.addEventListener('mouseleave', () => { ptr = null; });
    }

    if (reduceMotion) { draw(); return; } // static, no loop

    // gentle autonomous wander of home targets (eased, time-based — not per-frame random)
    let frame = 0;
    function step() {
      frame++;
      if (frame % 140 === 0) {
        pts.forEach(p => {
          p.bx = Math.max(0.05, Math.min(0.95, p.bx + Math.sin(frame + p.x * 30) * 0.01));
          p.by = Math.max(0.06, Math.min(0.94, p.by + Math.cos(frame + p.y * 30) * 0.012));
        });
      }
      pts.forEach(p => {
        p.tx = p.bx; p.ty = p.by;
        if (ptr) {
          const dx = p.x - ptr.x, dy = p.y - ptr.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 0.03) { const f = (0.03 - d2) / 0.03 * 0.35; p.tx += dx * f; p.ty += dy * f; }
        }
        p.x += (p.tx - p.x) * 0.08;
        p.y += (p.ty - p.y) * 0.08;
      });
      draw();
      raf = requestAnimationFrame(step);
    }

    // pause when off-screen or tab hidden
    let raf = null, inView = true;
    function running() { return inView && !document.hidden; }
    function start() { if (!raf && running()) raf = requestAnimationFrame(step); }
    function stop() { if (raf) { cancelAnimationFrame(raf); raf = null; } }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver((es) => { inView = es[0].isIntersecting; inView ? start() : stop(); }, { threshold: 0.05 })
        .observe(svg);
    }
    document.addEventListener('visibilitychange', () => { document.hidden ? stop() : start(); });

    draw();
    start();
  })();
})();
