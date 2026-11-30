/* ============================================================
   charts.js - Small dependency-free SVG chart builders.
   window.CHARTS.render(spec) returns a DOM node for
   {type, title, caption, illustrative, data}. Colours come from CSS
   classes (.ch-c0 to .ch-c4) that point at theme variables, so a chart
   restyles on theme switch without being redrawn. Each chart is an
   SVG with role="img", <title> and <desc>. The draw-in animation is
   disabled under prefers-reduced-motion (see casestudy.css).
   ============================================================ */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const kf = n => Math.abs(n) >= 1000 ? (Math.round(n / 100) / 10).toLocaleString('en-US') + 'k' : String(Math.round(n * 10) / 10);
  const nf = n => Math.abs(n) >= 10000 ? kf(n) : Math.round(n * 10) / 10 >= 1000 ? Math.round(n).toLocaleString('en-US') : String(Math.round(n * 10) / 10);
  let fmt = nf;
  const full = n => Math.round(n).toLocaleString('en-US');

  function svg(w, h, title, desc, inner) {
    const s = document.createElementNS(NS, 'svg');
    s.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    s.setAttribute('role', 'img');
    s.setAttribute('class', 'ch-svg');
    s.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    s.innerHTML = '<title>' + esc(title) + '</title><desc>' + esc(desc) + '</desc>' + inner;
    return s;
  }
  function niceMax(v) {
    const p = Math.pow(10, Math.floor(Math.log10(v || 1)));
    const m = v / p;
    return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p;
  }
  const describe = (d, u) => d.map(x => x.l + ' ' + x.v + (u || '')).join(', ');

  /* Vertical bars. data: {items:[{l,v,c?}], unit?, max?} */
  function bar(spec) {
    fmt = spec.data.k ? kf : nf;
    const d = spec.data, items = d.items, W = 480, H = 240, L = 44, R = 12, T = 16, B = 40;
    const max = d.max || niceMax(Math.max.apply(null, items.map(x => x.v)));
    const iw = (W - L - R) / items.length, bw = Math.min(54, iw * 0.62);
    let g = '';
    for (let k = 0; k <= 4; k++) {
      const y = T + (H - T - B) * (1 - k / 4);
      g += '<line class="ch-grid" x1="' + L + '" x2="' + (W - R) + '" y1="' + y + '" y2="' + y + '"/><text class="ch-tick" x="' + (L - 6) + '" y="' + (y + 4) + '" text-anchor="end">' + fmt(max * k / 4) + (d.unit || '') + '</text>';
    }
    const small = items.length > 8;
    items.forEach((x, i) => {
      const h = (H - T - B) * x.v / max, cx = L + iw * i + iw / 2, y = H - B - h;
      g += '<rect class="ch-bar ch-c' + (x.c || 0) + '" style="--d:' + (i * 50) + 'ms" x="' + (cx - bw / 2) + '" y="' + y + '" width="' + bw + '" height="' + h + '" rx="3"/>';
      if (!small) g += '<text class="ch-val" x="' + cx + '" y="' + (y - 5) + '" text-anchor="middle">' + fmt(x.v) + (d.unit || '') + '</text>';
      g += '<text class="ch-tick" x="' + cx + '" y="' + (H - B + 16) + '" text-anchor="middle">' + esc(x.l) + '</text>';
    });
    return svg(W, H, spec.title, 'Bar chart. ' + describe(items, d.unit), g);
  }

  /* Horizontal bars. data: {items:[{l,v}], max?, unit?} */
  function hbar(spec) {
    fmt = spec.data.k ? kf : nf;
    const d = spec.data, items = d.items, rowH = 34, W = 480, L = 128, R = 52, H = items.length * rowH + 12;
    const max = d.max || niceMax(Math.max.apply(null, items.map(x => x.v)));
    let g = '';
    items.forEach((x, i) => {
      const y = 6 + i * rowH, w = (W - L - R) * x.v / max;
      g += '<text class="ch-tick" x="' + (L - 10) + '" y="' + (y + 19) + '" text-anchor="end">' + esc(x.l) + '</text>';
      g += '<rect class="ch-track" x="' + L + '" y="' + (y + 7) + '" width="' + (W - L - R) + '" height="14" rx="7"/>';
      g += '<rect class="ch-hbar ch-c' + (x.c != null ? x.c : i % 5) + '" style="--d:' + (i * 70) + 'ms" x="' + L + '" y="' + (y + 7) + '" width="' + w + '" height="14" rx="7"/>';
      g += '<text class="ch-val" x="' + (W - R + 8) + '" y="' + (y + 19) + '">' + fmt(x.v) + (d.unit || '') + '</text>';
    });
    return svg(W, H, spec.title, 'Horizontal bar chart. ' + describe(items, d.unit), g);
  }

  /* Lines. data: {x:[labels], series:[{name, v:[...], c?, dashFrom?}], unit?, ticks?} */
  function line(spec) {
    fmt = spec.data.k ? kf : nf;
    const d = spec.data, W = 480, H = 240, L = 48, R = 14, T = 16, B = 40;
    const all = [].concat.apply([], d.series.map(s => s.v.filter(v => v != null)));
    const lo = d.min != null ? d.min : 0, max = d.max || niceMax(Math.max.apply(null, all));
    const n = d.x.length, sx = i => L + (W - L - R) * i / (n - 1), sy = v => T + (H - T - B) * (1 - (v - lo) / (max - lo));
    let g = '';
    for (let k = 0; k <= 4; k++) {
      const v = lo + (max - lo) * k / 4, y = sy(v);
      g += '<line class="ch-grid" x1="' + L + '" x2="' + (W - R) + '" y1="' + y + '" y2="' + y + '"/><text class="ch-tick" x="' + (L - 6) + '" y="' + (y + 4) + '" text-anchor="end">' + fmt(v) + (d.unit || '') + '</text>';
    }
    (d.ticks || []).forEach(i => { g += '<text class="ch-tick" x="' + sx(i) + '" y="' + (H - B + 16) + '" text-anchor="middle">' + esc(d.x[i]) + '</text>'; });
    if (d.xTitle) g += '<text class="ch-tick" x="' + ((L + W - R) / 2) + '" y="' + (H - 6) + '" text-anchor="middle">' + esc(d.xTitle) + '</text>';
    d.series.forEach((s, si) => {
      const c = s.c != null ? s.c : si;
      const pts = s.v.map((v, i) => v == null ? null : [sx(i), sy(v)]);
      const from = s.dashFrom;
      const seg = (a, b) => {
        const p = pts.slice(a, b).filter(Boolean);
        return p.length > 1 ? 'M' + p.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join(' L') : '';
      };
      if (s.area) {
        const p = pts.filter(Boolean);
        g += '<path class="ch-area ch-c' + c + '" d="M' + p[0][0] + ' ' + (H - B) + ' L' + p.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join(' L') + ' L' + p[p.length - 1][0] + ' ' + (H - B) + ' Z"/>';
      }
      if (from != null) {
        g += '<path class="ch-line ch-c' + c + '" pathLength="1" d="' + seg(0, from + 1) + '"/>';
        g += '<path class="ch-line ch-dash ch-c' + c + '" d="' + seg(from, pts.length) + '"/>';
      } else {
        g += '<path class="ch-line ch-c' + c + '" pathLength="1" d="' + seg(0, pts.length) + '"/>';
      }
      const last = pts.filter(Boolean).pop();
      g += '<circle class="ch-dot ch-c' + c + '" cx="' + last[0] + '" cy="' + last[1] + '" r="4"/>';
    });
    const legend = d.series.map((s, si) => '<span class="ch-key"><i class="ch-sw ch-c' + (s.c != null ? s.c : si) + '"></i>' + esc(s.name) + '</span>').join('');
    const node = svg(W, H, spec.title, 'Line chart. ' + d.series.map(s => s.name + ' from ' + fmt(s.v.filter(v => v != null)[0]) + ' to ' + fmt(s.v.filter(v => v != null).pop())).join('; '), g);
    return { node, legend };
  }

  /* Donut. data: {items:[{l,v}], centre?, centreSub?} */
  function donut(spec) {
    const d = spec.data, items = d.items, S = 200, cx = 100, cy = 100, r = 70, sw = 28, C = 2 * Math.PI * r;
    const total = items.reduce((a, x) => a + x.v, 0);
    let off = 0, g = '<circle class="ch-track-ring" cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke-width="' + sw + '"/>';
    items.forEach((x, i) => {
      const len = C * x.v / total;
      if (x.v > 0) g += '<circle class="ch-seg ch-c' + (x.c != null ? x.c : i % 5) + '" style="--d:' + (i * 120) + 'ms" cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke-width="' + sw + '" stroke-dasharray="' + Math.max(0, len - 2).toFixed(2) + ' ' + (C - Math.max(0, len - 2)).toFixed(2) + '" stroke-dashoffset="' + (-off).toFixed(2) + '" transform="rotate(-90 ' + cx + ' ' + cy + ')"/>';
      off += len;
    });
    g += '<text class="ch-centre" x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle">' + esc(d.centre || full(total)) + '</text>';
    g += '<text class="ch-tick" x="' + cx + '" y="' + (cy + 22) + '" text-anchor="middle">' + esc(d.centreSub || 'total') + '</text>';
    const legend = items.map((x, i) => '<span class="ch-key"><i class="ch-sw ch-c' + (x.c != null ? x.c : i % 5) + '"></i>' + esc(x.l) + ' <b>' + (d.pct ? Math.round(x.v / total * 100) + '%' : full(x.v)) + '</b></span>').join('');
    const node = svg(S, S, spec.title, 'Donut chart. ' + describe(items), g);
    node.classList.add('ch-donut');
    return { node, legend };
  }

  /* Sparkline. data: {v:[...]} */
  function spark(spec) {
    const v = spec.data.v, W = 160, H = 40, mn = Math.min.apply(null, v), mx = Math.max.apply(null, v);
    const p = v.map((x, i) => (i * (W - 8) / (v.length - 1) + 4).toFixed(1) + ' ' + (H - 6 - (x - mn) / ((mx - mn) || 1) * (H - 12)).toFixed(1));
    return svg(W, H, spec.title, 'Sparkline from ' + v[0] + ' to ' + v[v.length - 1], '<path class="ch-line ch-c0" pathLength="1" d="M' + p.join(' L') + '"/>');
  }

  const BUILD = { bar, hbar, line, donut, spark };

  function render(spec) {
    const fig = document.createElement('figure');
    fig.className = 'ch-card';
    const h = document.createElement('figcaption');
    h.className = 'ch-title';
    h.textContent = spec.title;
    fig.appendChild(h);
    const out = BUILD[spec.type](spec);
    const node = out.node || out;
    const wrap = document.createElement('div');
    wrap.className = 'ch-plot ch-t-' + spec.type;
    wrap.appendChild(node);
    fig.appendChild(wrap);
    if (out.legend) { const k = document.createElement('div'); k.className = 'ch-legend'; k.innerHTML = out.legend; fig.appendChild(k); }
    const cap = document.createElement('p');
    cap.className = 'ch-cap';
    if (spec.illustrative) { const b = document.createElement('span'); b.className = 'sim-badge'; b.textContent = 'Illustrative data'; cap.appendChild(b); cap.appendChild(document.createTextNode(' ')); }
    cap.appendChild(document.createTextNode(spec.caption || ''));
    fig.appendChild(cap);
    return fig;
  }

  window.CHARTS = { render, bar, hbar, line, donut, spark };
})();
