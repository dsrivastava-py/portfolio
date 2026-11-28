/* sims/face.js - "Why counting frames is wrong".
   Four people walk around and sometimes drop out of view (turned heads,
   crossing paths). A naive counter adds one every time a face appears.
   A centroid tracker keeps IDs through gaps. Matching here is greedy
   nearest-first; the repo uses the Hungarian algorithm. A sketch, not YOLO. */
(function () {
  const K = window.SimKit;
  const W = 600, H = 340, STEP = 1 / 30;

  window.SIMS.face = function (host) {
    let r, people, tracks, nextId, naive, mode = 'track', maxGone = 60, maxDist = 90, prevDet, playing, acc, t;
    function reset() {
      r = K.rng(11); nextId = 1; naive = 0; prevDet = []; tracks = []; acc = 0; t = 0;
      people = [0, 1, 2, 3].map(i => ({ x: 80 + i * 140, y: 80 + r() * 180, vx: (r() - 0.5) * 90 + (i % 2 ? 30 : -30), vy: (r() - 0.5) * 70, hidden: 0 }));
    }
    reset();
    playing = !K.reduce();

    function tick() {
      t += STEP;
      people.forEach(p => {
        p.x += p.vx * STEP; p.y += p.vy * STEP;
        if (p.x < 30 || p.x > W - 30) p.vx *= -1;
        if (p.y < 30 || p.y > H - 30) p.vy *= -1;
        if (p.hidden > 0) p.hidden -= STEP; else if (r() < 0.012) p.hidden = 0.4 + r() * 1.6;
      });
      const det = people.filter(p => p.hidden <= 0).map(p => ({ x: p.x + (r() - 0.5) * 3, y: p.y + (r() - 0.5) * 3 }));
      // naive: a detection with no detection near it on the previous frame is "a new face"
      det.forEach(d => { if (!prevDet.some(q => Math.hypot(q.x - d.x, q.y - d.y) < 25)) naive++; });
      prevDet = det;
      // centroid tracker with velocity prediction
      const pairs = [];
      tracks.forEach((tr, i) => det.forEach((d, j) => {
        const px = tr.x + tr.vx * Math.min(tr.gone, 10), py = tr.y + tr.vy * Math.min(tr.gone, 10);
        pairs.push({ i, j, d: Math.hypot(px - d.x, py - d.y) });
      }));
      pairs.sort((a, b) => a.d - b.d);
      const usedT = new Set(), usedD = new Set();
      pairs.forEach(p => {
        if (usedT.has(p.i) || usedD.has(p.j) || p.d > maxDist) return;
        usedT.add(p.i); usedD.add(p.j);
        const tr = tracks[p.i], d = det[p.j];
        tr.vx = tr.vx * 0.7 + 0.3 * (d.x - tr.x) / (1 + tr.gone); tr.vy = tr.vy * 0.7 + 0.3 * (d.y - tr.y) / (1 + tr.gone);
        tr.x = d.x; tr.y = d.y; tr.gone = 0;
      });
      tracks.forEach((tr, i) => { if (!usedT.has(i)) tr.gone++; });
      tracks = tracks.filter(tr => tr.gone <= maxGone);
      det.forEach((d, j) => { if (!usedD.has(j)) tracks.push({ id: nextId++, x: d.x, y: d.y, vx: 0, vy: 0, gone: 0 }); });
    }

    const cv = K.canvas(host, H / W, 'Four moving faces with tracker IDs. Counters below compare naive counting with tracking.');
    const sNaive = K.stat('Counting every appearance', '', 'people claimed');
    const sTrack = K.stat('Tracking with IDs', '', 'people claimed');
    const sTrue = K.stat('People actually here', '4', 'ground truth');
    function draw() {
      const { ctx, w, h } = cv, sx = w / W, sy = h / H;
      const acc1 = K.cssVar('--accent'), acc2 = K.cssVar('--accent-2'), muted = K.cssVar('--muted'), fg = K.cssVar('--fg'), bd = K.cssVar('--border-strong');
      ctx.clearRect(0, 0, w, h); ctx.strokeStyle = bd; ctx.strokeRect(0.5, 0.5, w - 1, h - 1);
      people.forEach(p => {
        ctx.beginPath(); ctx.arc(p.x * sx, p.y * sy, 6, 0, 7);
        if (p.hidden > 0) { ctx.setLineDash([2, 3]); ctx.strokeStyle = muted; ctx.stroke(); ctx.setLineDash([]); } else { ctx.fillStyle = muted; ctx.globalAlpha = 0.5; ctx.fill(); ctx.globalAlpha = 1; }
      });
      if (mode === 'track') {
        ctx.font = '11px JetBrains Mono, monospace';
        tracks.forEach(tr => {
          const lost = tr.gone > 0;
          ctx.strokeStyle = lost ? acc2 : acc1; ctx.lineWidth = 1.5; ctx.setLineDash(lost ? [4, 3] : []);
          ctx.strokeRect(tr.x * sx - 14, tr.y * sy - 14, 28, 28); ctx.setLineDash([]);
          ctx.fillStyle = fg; ctx.fillText('ID ' + tr.id + (lost ? ' (waiting)' : ''), tr.x * sx - 14, tr.y * sy - 19);
        });
      }
      sNaive.set(String(naive), 'every reappearance counts again');
      sTrack.set(String(nextId - 1), tracks.length + ' on screen now');
    }
    cv.onresize = draw;
    sNaive.wrap.classList.toggle('bad', true);

    host.prepend(K.el('div', { class: 'sim-head' }, [K.badge('Illustrative sketch'), K.el('span', {}, 'Dots are people. Dashed means they turned away or got hidden for a moment.')]));
    host.appendChild(K.el('div', { class: 'sim-stats' }, [sNaive.wrap, sTrack.wrap, sTrue.wrap]));
    const playBtn = K.el('button', { type: 'button', class: 'btn-ghost', onclick() { playing = !playing; playBtn.textContent = playing ? 'Pause' : 'Play'; } }, playing ? 'Pause' : 'Play');
    host.appendChild(K.el('div', { class: 'sim-controls' }, [
      K.slider({ label: 'Frames a face may vanish (maxDisappeared)', min: 0, max: 150, step: 5, value: maxGone, onInput(v) { maxGone = v; } }).wrap,
      K.slider({ label: 'How far it may jump (maxDistance, px)', min: 20, max: 200, step: 5, value: maxDist, onInput(v) { maxDist = v; } }).wrap,
      K.el('div', { class: 'sim-btnrow' }, [
        playBtn,
        K.el('button', { type: 'button', class: 'btn-ghost', onclick() { for (let i = 0; i < 15; i++) tick(); draw(); } }, 'Step half a second'),
        K.el('button', { type: 'button', class: 'btn-ghost', onclick() { reset(); draw(); } }, 'Restart')
      ])
    ]));
    host.appendChild(K.note('Set the vanish limit to 0: the tracker now behaves like the naive counter, and its number climbs too. Raise it to 60 or more and the tracker settles on 4. In the repo, the defaults are 150 frames and 120 px. The README says 50 and 80, so I trust the code.'));
    const stop = K.loop(host, dt => { if (!playing) return; acc += dt; while (acc >= STEP) { acc -= STEP; tick(); } draw(); });
    draw();
    const off = K.onTheme(draw);
    return { destroy() { stop(); cv.destroy(); off(); } };
  };
})();
