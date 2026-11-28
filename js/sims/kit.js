/* ============================================================
   sims/kit.js - Tiny helpers shared by every case-study simulation.
   Each simulation registers itself as window.SIMS[slug] = function (host)
   and may return { destroy() } so the modal can stop timers on close.
   Everything here is theme-aware (reads CSS variables) and honours
   prefers-reduced-motion.
   ============================================================ */
(function () {
  window.SIMS = window.SIMS || {};
  const reduce = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Seeded RNG (mulberry32) so every visitor sees the same illustrative data. */
  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* el('div', {class:'x', onclick:fn}, [children|text]) */
  function el(tag, attrs, kids) {
    const n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(k => {
      const v = attrs[k];
      if (k === 'class') n.className = v;
      else if (k === 'html') n.innerHTML = v;
      else if (k.slice(0, 2) === 'on' && typeof v === 'function') n.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) n.setAttribute(k, v === true ? '' : v);
    });
    (kids == null ? [] : [].concat(kids)).forEach(c => {
      if (c == null || c === false) return;
      n.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(String(c)) : c);
    });
    return n;
  }

  function cssVar(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || '#888';
  }

  /* Label + range input + live value. Returns {wrap, input, set(v)} */
  function slider(opts) {
    const id = 'sl-' + Math.random().toString(36).slice(2, 8);
    const out = el('output', { for: id, class: 'sim-val' }, '');
    const input = el('input', { type: 'range', id: id, min: opts.min, max: opts.max, step: opts.step || 1, value: opts.value });
    const show = () => { out.textContent = opts.fmt ? opts.fmt(+input.value) : input.value; };
    input.addEventListener('input', () => { show(); opts.onInput && opts.onInput(+input.value); });
    show();
    const wrap = el('label', { class: 'sim-ctl', for: id }, [el('span', { class: 'sim-lbl' }, opts.label), input, out]);
    return { wrap, input, set(v) { input.value = v; show(); } };
  }

  /* Segmented choice: radio-like buttons. onPick(value) */
  function segmented(label, options, value, onPick) {
    const wrap = el('div', { class: 'sim-seg', role: 'group', 'aria-label': label });
    const btns = options.map(o => {
      const b = el('button', { type: 'button', class: 'sim-seg-btn', 'aria-pressed': String(o.value === value), onclick() {
        btns.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        onPick(o.value);
      } }, o.label);
      wrap.appendChild(b);
      return b;
    });
    return el('div', { class: 'sim-ctl' }, [el('span', { class: 'sim-lbl' }, label), wrap]);
  }

  /* Crisp canvas that tracks its container width and device pixel ratio. */
  function canvas(host, ratio, label) {
    const c = el('canvas', { class: 'sim-canvas', role: 'img', 'aria-label': label || 'simulation canvas' });
    host.appendChild(c);
    const ctx = c.getContext('2d');
    const api = { c, ctx, w: 0, h: 0, onresize: null };
    function fit() {
      const w = Math.max(240, host.clientWidth || c.parentNode.clientWidth || 600);
      const h = Math.round(w * ratio);
      const d = Math.min(2, window.devicePixelRatio || 1);
      c.width = Math.round(w * d); c.height = Math.round(h * d);
      c.style.width = w + 'px'; c.style.height = h + 'px';
      ctx.setTransform(d, 0, 0, d, 0, 0);
      api.w = w; api.h = h;
      api.onresize && api.onresize();
    }
    const ro = 'ResizeObserver' in window ? new ResizeObserver(fit) : null;
    ro && ro.observe(host);
    window.addEventListener('resize', fit);
    fit();
    api.destroy = () => { ro && ro.disconnect(); window.removeEventListener('resize', fit); };
    return api;
  }

  /* Re-run cb when the theme changes. Returns an unsubscribe. */
  function onTheme(cb) {
    const mo = new MutationObserver(cb);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => mo.disconnect();
  }

  /* Wrap a requestAnimationFrame loop that pauses when off-screen. */
  function loop(host, step) {
    let id = 0, vis = true, last = performance.now(), dead = false;
    const io = 'IntersectionObserver' in window ? new IntersectionObserver(e => { vis = e[0].isIntersecting; }) : null;
    io && io.observe(host);
    (function f(now) {
      if (dead) return;
      if (vis && !document.hidden) step(Math.min(0.05, (now - last) / 1000));
      last = now;
      id = requestAnimationFrame(f);
    })(last);
    return () => { dead = true; cancelAnimationFrame(id); io && io.disconnect(); };
  }

  function note(text, kind) { return el('p', { class: 'sim-note' + (kind ? ' ' + kind : '') }, text); }
  function badge(text) { return el('span', { class: 'sim-badge' }, text); }
  function stat(label, value, sub) {
    const v = el('div', { class: 'sim-stat-v' }, value);
    const s = el('div', { class: 'sim-stat-s' }, sub || '');
    return { wrap: el('div', { class: 'sim-stat' }, [el('div', { class: 'sim-stat-l' }, label), v, s]), set(val, sb) { v.textContent = val; if (sb != null) s.textContent = sb; } };
  }
  const inr = n => '\u20B9' + Math.round(n).toLocaleString('en-IN');

  window.SimKit = { reduce, rng, el, cssVar, slider, segmented, canvas, onTheme, loop, note, badge, stat, inr };
})();
