/* ============================================================
   casestudy.js - Case-study modal, driven by window.CASES (cases.js).
   - Open by clicking any [data-case="slug"] control, or by visiting
     #case-<slug>. Closing removes the hash.
   - Each study renders: problem, who feels it, what I built, how it
     works, a simulation (window.SIMS[slug]), decisions, what I would
     redo, stack, links.
   - Focus is trapped while open and returned to the opener on close.
   - Simulations get a destroy() call on close so timers stop.
   ============================================================ */
(function caseStudies() {
  const modal = document.getElementById('cs-modal');
  if (!modal || !window.CASES) return;
  const panel = modal.querySelector('.cs-panel');
  const content = document.getElementById('cs-content');
  const closeBtn = document.getElementById('cs-close');
  const E = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };
  const T = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; n.textContent = text; return n; };

  let current = null, opener = null, sim = null, closing = false;
  const inerted = [];

  function setBackgroundInert(on) {
    if (on) {
      [].forEach.call(document.body.children, n => {
        if (n === modal || n.tagName === 'SCRIPT' || n.id === 'toast' || n.inert) return;
        n.inert = true; inerted.push(n);
      });
    } else {
      inerted.splice(0).forEach(n => { n.inert = false; });
    }
  }

  function block(title, child) {
    const b = E('section', 'cs-block');
    b.appendChild(T('h4', '', title));
    (Array.isArray(child) ? child : [child]).forEach(c => b.appendChild(c));
    return b;
  }
  function list(items, cls) { const ul = E('ul', cls || 'cs-list'); items.forEach(i => ul.appendChild(T('li', '', i))); return ul; }

  function render(slug) {
    const c = window.CASES[slug];
    content.innerHTML = '';
    const i = window.CASE_ORDER.indexOf(slug);
    content.appendChild(T('div', 'cs-eyebrow', 'Case study ' + String(i + 1).padStart(2, '0') + ' of ' + window.CASE_ORDER.length));
    const h = T('h3', 'cs-title', c.title); h.id = 'cs-title'; content.appendChild(h);
    content.appendChild(T('p', 'cs-lede', c.tag));
    content.appendChild(T('div', 'cs-tagline', c.meta));

    if (c.img) {
      const fig = E('figure', 'cs-figure');
      const img = E('img'); img.src = c.img; img.alt = c.imgAlt || ''; img.loading = 'lazy'; img.width = 640; img.height = 360; img.decoding = 'async';
      fig.appendChild(img); content.appendChild(fig);
    }
    content.appendChild(block('The problem', c.problem.map(p => T('p', '', p))));
    content.appendChild(block('Who feels it', T('p', '', c.who)));
    content.appendChild(block('What I built', list(c.built)));

    const steps = E('ol', 'cs-steps');
    c.how.forEach((s, k) => { const li = E('li'); li.appendChild(T('span', 'cs-step-n', String(k + 1))); const d = E('div'); d.appendChild(T('strong', '', s[0])); d.appendChild(T('span', '', s[1])); li.appendChild(d); steps.appendChild(li); });
    content.appendChild(block('How it works', steps));

    if (c.gallery) {
      const g = E('div', 'cs-gallery');
      c.gallery.forEach(x => { const f = E('figure'); const im = E('img'); im.src = x[0]; im.alt = x[1]; im.loading = 'lazy'; im.width = 640; im.height = 360; f.appendChild(im); f.appendChild(T('figcaption', '', x[1])); g.appendChild(f); });
      content.appendChild(g);
    }

    const simBox = E('section', 'cs-sim');
    simBox.id = 'cs-sim';
    simBox.appendChild(T('h4', '', c.simTitle));
    simBox.appendChild(T('p', 'cs-sim-intro', c.simIntro));
    const host = E('div', 'sim-host'); simBox.appendChild(host);
    content.appendChild(simBox);

    const dec = E('dl', 'cs-decisions');
    c.decisions.forEach(d => { dec.appendChild(T('dt', '', d[0])); dec.appendChild(T('dd', '', d[1])); });
    content.appendChild(block('Decisions and trade-offs', dec));
    content.appendChild(block('What went wrong, and what I would redo', list(c.redo, 'cs-list cs-redo')));

    const stack = E('div', 'pill-grid'); c.stack.forEach(s => stack.appendChild(T('span', 'pill', s)));
    content.appendChild(block('Stack', stack));

    const links = E('div', 'cs-links');
    if (c.live) { const a = T('a', 'btn-primary', 'Open the live site'); a.href = c.live; a.target = '_blank'; a.rel = 'noopener'; links.appendChild(a); }
    if (c.repo) { const a = T('a', 'btn-primary', 'See the code on GitHub'); a.href = c.repo; a.target = '_blank'; a.rel = 'noopener'; links.appendChild(a); }
    const prev = window.CASE_ORDER[(i + window.CASE_ORDER.length - 1) % window.CASE_ORDER.length];
    const next = window.CASE_ORDER[(i + 1) % window.CASE_ORDER.length];
    [['Previous: ' + window.CASES[prev].title, prev], ['Next: ' + window.CASES[next].title, next]].forEach(x => {
      const b = T('button', 'btn-ghost', x[0]); b.type = 'button'; b.addEventListener('click', () => go(x[1])); links.appendChild(b);
    });
    content.appendChild(links);

    // simulation (guarded: a broken sim must never break the study)
    try {
      if (window.SIMS && typeof window.SIMS[slug] === 'function') sim = window.SIMS[slug](host) || null;
      else host.appendChild(T('p', 'sim-note', 'The simulation for this project is not available.'));
    } catch (err) {
      host.appendChild(T('p', 'sim-note', 'The simulation could not start.'));
      if (window.console) console.error('sim ' + slug, err);
    }
    panel.scrollTop = 0;
  }

  function stopSim() { if (sim && sim.destroy) { try { sim.destroy(); } catch (e) {} } sim = null; }

  function open(slug, from) {
    if (!window.CASES[slug]) return;
    stopSim();
    if (!current) opener = from || document.activeElement;
    current = slug; closing = false;
    modal.classList.add('open');
    render(slug);
    modal.setAttribute('aria-hidden', 'false');
    panel.setAttribute('aria-labelledby', 'cs-title');
    document.documentElement.classList.add('cs-lock');
    setBackgroundInert(true);
    requestAnimationFrame(() => modal.classList.add('show'));
    closeBtn.focus({ preventScroll: true });
  }

  function close(fromHash) {
    if (!current || closing) return;
    closing = true;
    stopSim();
    modal.classList.remove('show');
    const done = () => {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.documentElement.classList.remove('cs-lock');
      setBackgroundInert(false);
      content.innerHTML = '';
      current = null; closing = false;
      if (opener && opener.focus) { try { opener.focus({ preventScroll: true }); } catch (e) {} }
      opener = null;
    };
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) done(); else setTimeout(done, 220);
    if (!fromHash && /^#case-/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search + '#work');
  }

  function go(slug) {
    history.replaceState(null, '', '#case-' + slug);
    open(slug);
    closeBtn.focus({ preventScroll: true });
  }

  function fromHash() {
    const m = /^#case-([a-z]+)$/.exec(location.hash);
    if (m && window.CASES[m[1]]) { if (current !== m[1]) open(m[1]); } else if (current) close(true);
  }

  document.addEventListener('click', e => {
    const t = e.target.closest('[data-case]');
    if (!t) return;
    e.preventDefault();
    const slug = t.getAttribute('data-case');
    history.pushState(null, '', '#case-' + slug);
    open(slug, t);
  });
  closeBtn.addEventListener('click', () => close(false));
  modal.querySelector('.cs-backdrop').addEventListener('click', () => close(false));
  window.addEventListener('hashchange', fromHash);
  document.addEventListener('keydown', e => {
    if (!current) return;
    if (e.key === 'Escape') { e.preventDefault(); close(false); return; }
    if (e.key !== 'Tab') return;
    const f = [].filter.call(panel.querySelectorAll('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'), n => n.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  window.addEventListener('load', fromHash);
  fromHash();
})();
