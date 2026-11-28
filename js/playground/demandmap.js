/* ============================================================
   playground/demandmap.js — Module C "The Demand Map"
   Real DBSCAN, run in the browser on points the visitor places.
   The same density-clustering algorithm behind the demand-heatmap
   project. Drop demand pings, tune epsilon (density radius), watch
   the hot zones re-form and the ad-budget split update.

   Initial points are seeded (deterministic) so the first frame is
   identical every load; everything after is the visitor's own data.
   ============================================================ */
function demandMap() {
  const svg = document.getElementById('dm-svg');
  if (!svg) return;
  const pointsG = document.getElementById('dm-points');
  const hullsG = document.getElementById('dm-hulls');
  const epsSlider = document.getElementById('dm-eps');
  const epsVal = document.getElementById('dm-eps-val');
  const zonesEl = document.getElementById('dm-zones');
  const noiseEl = document.getElementById('dm-noise');
  const splitEl = document.getElementById('dm-split');
  const resetBtn = document.getElementById('dm-reset');
  const W = 500, H = 380;
  const MIN_PTS = 3;
  const CLUSTER_COLORS = ['var(--accent)', 'var(--accent-3)', 'var(--accent-4)', 'var(--accent-5)', 'var(--accent-2)'];

  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // seeded blobs of demand + scatter
  function seedPoints() {
    const rng = mulberry32(0x51ED270B);
    const pts = [];
    const blobs = [[140, 130, 34], [360, 120, 30], [250, 270, 40]];
    blobs.forEach(([cx, cy, sp]) => {
      const k = 10 + Math.floor(rng() * 6);
      for (let i = 0; i < k; i++) {
        pts.push({ x: cx + (rng() - 0.5) * sp * 2, y: cy + (rng() - 0.5) * sp * 2 });
      }
    });
    for (let i = 0; i < 12; i++) pts.push({ x: 40 + rng() * (W - 80), y: 40 + rng() * (H - 80) });
    return pts.map(p => ({ x: Math.max(16, Math.min(W - 16, p.x)), y: Math.max(16, Math.min(H - 16, p.y)) }));
  }

  let pts = seedPoints();

  // ---- DBSCAN ----
  function dbscan(points, eps, minPts) {
    const n = points.length, labels = new Array(n).fill(0); // 0 = unvisited
    const UNCLASSIFIED = 0, NOISE = -1;
    let cid = 0;
    const region = (i) => {
      const out = [];
      for (let j = 0; j < n; j++) {
        const dx = points[i].x - points[j].x, dy = points[i].y - points[j].y;
        if (dx * dx + dy * dy <= eps * eps) out.push(j);
      }
      return out;
    };
    for (let i = 0; i < n; i++) {
      if (labels[i] !== UNCLASSIFIED) continue;
      let neigh = region(i);
      if (neigh.length < minPts) { labels[i] = NOISE; continue; }
      cid++;
      labels[i] = cid;
      const seeds = neigh.slice();
      for (let s = 0; s < seeds.length; s++) {
        const j = seeds[s];
        if (labels[j] === NOISE) labels[j] = cid;
        if (labels[j] !== UNCLASSIFIED) continue;
        labels[j] = cid;
        const nb = region(j);
        if (nb.length >= minPts) for (const q of nb) if (seeds.indexOf(q) === -1) seeds.push(q);
      }
    }
    return { labels, count: cid };
  }

  function render() {
    const eps = parseInt(epsSlider.value, 10);
    epsVal.textContent = eps + 'px';
    const { labels, count } = dbscan(pts, eps, MIN_PTS);

    // cluster sizes
    const sizes = {};
    let noise = 0;
    labels.forEach(l => { if (l === -1) noise++; else sizes[l] = (sizes[l] || 0) + 1; });

    // hulls: a soft circle per cluster at its centroid, radius from spread
    let hulls = '';
    Object.keys(sizes).forEach(cid => {
      const members = pts.filter((_, i) => labels[i] === parseInt(cid, 10));
      const cx = members.reduce((s, p) => s + p.x, 0) / members.length;
      const cy = members.reduce((s, p) => s + p.y, 0) / members.length;
      let r = 0; members.forEach(p => { r = Math.max(r, Math.hypot(p.x - cx, p.y - cy)); });
      const color = CLUSTER_COLORS[(parseInt(cid, 10) - 1) % CLUSTER_COLORS.length];
      hulls += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(r + 16).toFixed(1)}" fill="${color}" fill-opacity="0.08" stroke="${color}" stroke-opacity="0.5" stroke-dasharray="4,4"/>`;
    });
    hullsG.innerHTML = hulls;

    // points
    let ph = '';
    pts.forEach((p, i) => {
      const l = labels[i];
      const color = l === -1 ? 'var(--muted)' : CLUSTER_COLORS[(l - 1) % CLUSTER_COLORS.length];
      const op = l === -1 ? 0.35 : 0.95;
      ph += `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="5" fill="${color}" opacity="${op}"/>`;
    });
    pointsG.innerHTML = ph;

    // readouts
    zonesEl.textContent = count;
    noiseEl.textContent = noise;

    // ad-budget split across the top-3 zones by size
    const top = Object.values(sizes).sort((a, b) => b - a).slice(0, 3);
    const tot = top.reduce((s, v) => s + v, 0);
    if (tot === 0) { splitEl.textContent = '—'; }
    else {
      const split = top.map(v => Math.round((v / tot) * 100));
      // fix rounding to 100
      const drift = 100 - split.reduce((s, v) => s + v, 0);
      if (split.length) split[0] += drift;
      splitEl.textContent = split.join(' / ');
    }
  }

  // add a demand ping on tap
  svg.addEventListener('click', (e) => {
    const rect = svg.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width * W;
    const y = (e.clientY - rect.top) / rect.height * H;
    pts.push({ x: Math.max(16, Math.min(W - 16, x)), y: Math.max(16, Math.min(H - 16, y)) });
    render();
  });

  epsSlider.addEventListener('input', render);
  if (resetBtn) resetBtn.addEventListener('click', () => { pts = seedPoints(); render(); });

  // keyboard-accessible "add a demand point" — drops near an existing cluster
  // so it's useful without a pointer (a11y: the canvas tap is mouse/touch only).
  const addBtn = document.getElementById('dm-add');
  if (addBtn) {
    const addRng = mulberry32(0xC0FFEE);
    addBtn.addEventListener('click', () => {
      const anchor = pts.length ? pts[Math.floor(addRng() * pts.length)] : { x: W / 2, y: H / 2 };
      const x = anchor.x + (addRng() - 0.5) * 60;
      const y = anchor.y + (addRng() - 0.5) * 60;
      pts.push({ x: Math.max(16, Math.min(W - 16, x)), y: Math.max(16, Math.min(H - 16, y)) });
      render();
    });
  }

  render();
}
window.whenVisible(document.getElementById('mod-demand'), demandMap);
