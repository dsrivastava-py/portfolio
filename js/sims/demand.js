/* sims/demand.js - "Drop demand on a map".
   Real DBSCAN (radius in metres, min_samples) on a stylised 4 km x 2.6 km
   canvas. The repo clusters on haversine distance; on a small flat area
   plain Euclidean metres give the same neighbours. Not a real city. */
(function () {
  const K = window.SimKit;
  const WM = 4000, HM = 2600; // metres represented by the canvas

  function dbscan(pts, eps, minPts) {
    const n = pts.length, lab = new Array(n).fill(undefined);
    const near = i => { const o = []; for (let j = 0; j < n; j++) if (Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y) <= eps) o.push(j); return o; };
    let c = -1;
    for (let i = 0; i < n; i++) {
      if (lab[i] !== undefined) continue;
      const nb = near(i);
      if (nb.length < minPts) { lab[i] = -1; continue; }
      c++; lab[i] = c;
      const q = nb.slice();
      while (q.length) {
        const j = q.pop();
        if (lab[j] === -1) lab[j] = c;
        if (lab[j] !== undefined) continue;
        lab[j] = c;
        const nj = near(j);
        if (nj.length >= minPts) nj.forEach(k => q.push(k));
      }
    }
    return { lab, count: c + 1 };
  }

  function hull(p) { // monotone chain
    if (p.length < 3) return p;
    p = p.slice().sort((a, b) => a.x - b.x || a.y - b.y);
    const cr = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
    const lo = [], up = [];
    p.forEach(q => { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); });
    for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
    lo.pop(); up.pop(); return lo.concat(up);
  }

  window.SIMS.demand = function (host) {
    let r = K.rng(7);
    let pts = [];
    function burst(cx, cy, n, spread) {
      for (let i = 0; i < n; i++) pts.push({ x: Math.max(0, Math.min(WM, cx + (r() + r() + r() - 1.5) * spread)), y: Math.max(0, Math.min(HM, cy + (r() + r() + r() - 1.5) * spread)) });
    }
    function seed() {
      pts = [];
      burst(900, 800, 26, 380); burst(2700, 600, 20, 300); burst(2000, 1900, 24, 440);
      for (let i = 0; i < 14; i++) pts.push({ x: r() * WM, y: r() * HM });
    }
    seed();
    let eps = 250, minPts = 5, res = null;
    const list = K.el('ol', { class: 'sim-rules', 'aria-live': 'polite' });
    const stat = K.stat('Zones found', '', '');
    const noiseStat = K.stat('Orders left out as noise', '', '');
    const cv = K.canvas(host, HM / WM, 'Map sketch with demand points grouped into zones by DBSCAN. Click to add orders.');
    cv.c.style.cursor = 'crosshair';
    const zoneCol = () => [K.cssVar('--accent'), K.cssVar('--accent-3'), K.cssVar('--accent-2'), K.cssVar('--accent-4'), K.cssVar('--accent-5')];

    function compute() {
      res = dbscan(pts, eps, minPts);
      const zones = [];
      for (let c = 0; c < res.count; c++) {
        const m = pts.filter((_, i) => res.lab[i] === c);
        const cx = m.reduce((s, p) => s + p.x, 0) / m.length, cy = m.reduce((s, p) => s + p.y, 0) / m.length;
        zones.push({ c, m, cx, cy });
      }
      zones.sort((a, b) => b.m.length - a.m.length);
      stat.set(String(res.count), 'radius ' + eps + ' m, at least ' + minPts + ' orders');
      noiseStat.set(String(res.lab.filter(l => l === -1).length), 'of ' + pts.length + ' orders');
      list.innerHTML = '';
      zones.slice(0, 4).forEach((z, i) => {
        const rad = Math.round(Math.max.apply(null, z.m.map(p => Math.hypot(p.x - z.cx, p.y - z.cy))));
        const txt = i === 0
          ? 'Zone ' + (i + 1) + ': ' + z.m.length + ' orders inside about ' + rad + ' m. Spend the street-level ad budget here first.'
          : 'Zone ' + (i + 1) + ': ' + z.m.length + ' orders, about ' + rad + ' m wide. Smaller, so test it with a smaller budget.';
        list.appendChild(K.el('li', {}, txt));
      });
      if (!zones.length) list.appendChild(K.el('li', {}, 'No zone is dense enough yet. Lower the minimum orders or widen the radius, or add more orders.'));
      return zones;
    }

    function draw() {
      const zones = compute();
      const { ctx, w, h } = cv, sx = w / WM, sy = h / HM, cols = zoneCol();
      const border = K.cssVar('--border-strong'), muted = K.cssVar('--muted');
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = border; ctx.globalAlpha = 0.35; ctx.lineWidth = 1;
      for (let x = 0; x <= WM; x += 500) { ctx.beginPath(); ctx.moveTo(x * sx, 0); ctx.lineTo(x * sx, h); ctx.stroke(); }
      for (let y = 0; y <= HM; y += 500) { ctx.beginPath(); ctx.moveTo(0, y * sy); ctx.lineTo(w, y * sy); ctx.stroke(); }
      ctx.globalAlpha = 1;
      zones.forEach(z => {
        const col = cols[z.c % cols.length];
        const hl = hull(z.m);
        ctx.beginPath(); hl.forEach((p, i) => i ? ctx.lineTo(p.x * sx, p.y * sy) : ctx.moveTo(p.x * sx, p.y * sy)); ctx.closePath();
        ctx.fillStyle = col; ctx.globalAlpha = 0.16; ctx.fill(); ctx.globalAlpha = 0.9; ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.stroke(); ctx.globalAlpha = 1;
      });
      pts.forEach((p, i) => {
        const l = res.lab[i];
        ctx.beginPath(); ctx.arc(p.x * sx, p.y * sy, 3, 0, 7);
        ctx.fillStyle = l === -1 ? muted : cols[l % cols.length]; ctx.globalAlpha = l === -1 ? 0.55 : 1; ctx.fill(); ctx.globalAlpha = 1;
      });
      // radius ring, drawn at the scale of the slider
      ctx.beginPath(); ctx.arc(w - 34, 30, eps * sx, 0, 7); ctx.strokeStyle = K.cssVar('--accent'); ctx.setLineDash([3, 3]); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = muted; ctx.font = '10px JetBrains Mono, monospace'; ctx.textAlign = 'right'; ctx.fillText('search radius', w - 8, h - 8); ctx.textAlign = 'left';
    }
    cv.onresize = draw;
    cv.c.addEventListener('click', e => {
      const b = cv.c.getBoundingClientRect();
      pts.push({ x: (e.clientX - b.left) / b.width * WM, y: (e.clientY - b.top) / b.height * HM });
      draw();
    });

    host.prepend(K.el('div', { class: 'sim-head' }, [K.badge('Illustrative sketch'), K.el('span', {}, 'Not a real city. Click the map to add an order.')]));
    host.appendChild(K.el('div', { class: 'sim-stats' }, [stat.wrap, noiseStat.wrap]));
    host.appendChild(K.el('div', { class: 'sim-controls' }, [
      K.slider({ label: 'Radius', min: 50, max: 1000, step: 25, value: eps, fmt: v => v + ' m', onInput(v) { eps = v; draw(); } }).wrap,
      K.slider({ label: 'Minimum orders per zone', min: 2, max: 20, step: 1, value: minPts, onInput(v) { minPts = v; draw(); } }).wrap,
      K.el('div', { class: 'sim-btnrow' }, [
        K.el('button', { type: 'button', class: 'btn-ghost', onclick() { burst(500 + r() * 3000, 400 + r() * 1800, 12, 260); draw(); } }, 'Add a burst of 12 orders'),
        K.el('button', { type: 'button', class: 'btn-ghost', onclick() { for (let i = 0; i < 10; i++) pts.push({ x: r() * WM, y: r() * HM }); draw(); } }, 'Add 10 scattered orders'),
        K.el('button', { type: 'button', class: 'btn-ghost', onclick() { r = K.rng(7); seed(); draw(); } }, 'Reset')
      ])
    ]));
    host.appendChild(K.el('h4', { class: 'sim-sub' }, 'What the ad rules say right now'));
    host.appendChild(list);
    host.appendChild(K.note('Widen the radius and two neighbouring zones merge into one. Raise the minimum and small groups turn into noise. One honest limit: the app has a time-weight slider, but the clustering only reads location, so time does not change these zones. I would fix that before showing it to anyone as a feature.'));
    draw();
    const off = K.onTheme(draw);
    return { destroy() { cv.destroy(); off(); } };
  };
})();
