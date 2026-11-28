/* sims/chanakya.js - "Readiness check".
   A hand-written sketch of the idea behind ChanakyaOS: take where a student
   is today and where they want to go, show a readiness score, the gaps and
   more than one realistic pathway. Rules are written from the personas in
   the PRD. This is NOT the live AI. Stage names come from the README. */
(function () {
  const K = window.SimKit;
  const BG = {
    bcom: { label: 'B.Com, 2nd year', base: 34, has: ['Excel basics', 'Accounting sense'] },
    sci12: { label: 'Class 12 Science', base: 28, has: ['Maths comfort'] },
    mba: { label: 'MBA Finance', base: 46, has: ['Finance basics', 'Presentations'] },
    btech: { label: 'B.Tech fresher', base: 52, has: ['Programming basics'] },
    switch: { label: 'Working, switching career', base: 42, has: ['Workplace experience'] }
  };
  const GOAL = {
    data: { label: 'Data analyst', need: ['SQL', 'Excel', 'Power BI or Tableau', 'Python basics', 'One real project'], hrs: [60, 90, 70] },
    product: { label: 'Product role', need: ['User research', 'Writing a PRD', 'Product analytics', 'One shipped side project', 'Interview practice'], hrs: [50, 80, 60] },
    consult: { label: 'Consulting', need: ['Structured thinking', 'Case practice', 'Market sizing', 'Excel and slides', 'Competition or live case'], hrs: [45, 70, 80] }
  };
  const fit = { // how close each background already is to each goal (0 to 14 points)
    bcom: { data: 6, product: 5, consult: 11 }, sci12: { data: 8, product: 4, consult: 3 },
    mba: { data: 5, product: 9, consult: 14 }, btech: { data: 14, product: 10, consult: 4 },
    switch: { data: 7, product: 9, consult: 8 }
  };
  const PATHS = [
    { name: 'Fast track', mult: 0.7, note: 'Narrow and quick. Good if an interview is close.' },
    { name: 'Balanced', mult: 1, note: 'The usual route. Skills first, then proof.' },
    { name: 'Deep', mult: 1.45, note: 'Slower, with more projects. Good if you have a year.' }
  ];
  const STAGES = ['Foundation', 'Projects', 'Market Ready'];

  window.SIMS.chanakya = function (host) {
    let bg = 'bcom', goal = 'data', hours = 8, budget = 'free';
    const gauge = K.el('div', { class: 'sim-gauge' });
    const gaps = K.el('ul', { class: 'sim-list' });
    const paths = K.el('div', { class: 'sim-paths' });

    function render() {
      const b = BG[bg], g = GOAL[goal];
      const score = Math.max(8, Math.min(92, b.base + fit[bg][goal] + Math.min(8, hours / 2)));
      gauge.innerHTML = '';
      const ang = (score / 100) * 180;
      const x = 100 - 80 * Math.cos(ang * Math.PI / 180), y = 100 - 80 * Math.sin(ang * Math.PI / 180);
      gauge.innerHTML = '<svg viewBox="0 0 200 120" role="img" aria-label="Readiness ' + Math.round(score) + ' out of 100"><path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="var(--border-strong)" stroke-width="12" stroke-linecap="round"/><path d="M20 100 A80 80 0 0 1 ' + x.toFixed(1) + ' ' + y.toFixed(1) + '" fill="none" stroke="var(--accent)" stroke-width="12" stroke-linecap="round"/><text x="100" y="92" text-anchor="middle" font-family="Fraunces, serif" font-size="38" fill="var(--fg)">' + Math.round(score) + '</text><text x="100" y="112" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="var(--muted)">READINESS / 100</text></svg>';
      gaps.innerHTML = '';
      g.need.forEach((n, i) => {
        const have = (b.has.some(h => n.toLowerCase().indexOf(h.split(' ')[0].toLowerCase()) === 0)) || (bg === 'btech' && n === 'Python basics');
        gaps.appendChild(K.el('li', { class: have ? 'ok' : 'gap' }, [K.el('span', { class: 'sim-tick', 'aria-hidden': 'true' }, have ? '\u2713' : '\u25CB'), n + (have ? ' (you have a start)' : '')]));
      });
      paths.innerHTML = '';
      PATHS.forEach(p => {
        const cut = bg === 'btech' && goal === 'data' ? 0.8 : 1;
        const hs = g.hrs.map(h => Math.round(h * p.mult * cut));
        const total = hs.reduce((a, c) => a + c, 0), weeks = Math.ceil(total / hours);
        const tool = budget === 'free' ? 'Free resources only.' : budget === 'low' ? 'One paid course, up to \u20B95,000.' : 'Paid courses and a mentor if you want one.';
        paths.appendChild(K.el('article', { class: 'sim-path' }, [
          K.el('h5', {}, p.name), K.el('p', { class: 'sim-path-n' }, p.note),
          K.el('ol', { class: 'sim-stages' }, STAGES.map((s, i) => K.el('li', {}, [K.el('span', {}, s), K.el('em', {}, hs[i] + ' h')]))),
          K.el('p', { class: 'sim-path-w' }, 'About ' + weeks + ' weeks at ' + hours + ' h a week. ' + tool)
        ]));
      });
    }
    host.appendChild(K.el('div', { class: 'sim-head' }, [K.badge('Illustrative rules, not the live AI'), K.el('span', {}, 'A sketch of the idea, so you can feel why one roadmap for everyone does not work.')]));
    host.appendChild(K.el('div', { class: 'sim-controls two' }, [
      K.el('label', { class: 'sim-ctl' }, [K.el('span', { class: 'sim-lbl' }, 'Where I am'), K.el('select', { class: 'sim-select', onchange(e) { bg = e.target.value; render(); } }, Object.keys(BG).map(k => K.el('option', { value: k }, BG[k].label)))]),
      K.el('label', { class: 'sim-ctl' }, [K.el('span', { class: 'sim-lbl' }, 'Where I want to go'), K.el('select', { class: 'sim-select', onchange(e) { goal = e.target.value; render(); } }, Object.keys(GOAL).map(k => K.el('option', { value: k }, GOAL[k].label)))]),
      K.slider({ label: 'Hours a week', min: 2, max: 30, step: 1, value: hours, fmt: v => v + ' h', onInput(v) { hours = v; render(); } }).wrap,
      K.segmented('Budget', [{ value: 'free', label: 'Free' }, { value: 'low', label: 'Up to \u20B95k' }, { value: 'high', label: 'Flexible' }], budget, v => { budget = v; render(); })
    ]));
    host.appendChild(K.el('div', { class: 'sim-cols' }, [gauge, K.el('div', {}, [K.el('h4', { class: 'sim-sub' }, 'What is missing'), gaps])]));
    host.appendChild(K.el('h4', { class: 'sim-sub' }, 'Three ways to get there'));
    host.appendChild(paths);
    host.appendChild(K.note('The numbers are made up for the sketch. What is real is the shape: a readiness score, named gaps, and several pathways with the same three stages the app uses (Foundation, Projects, Market Ready).'));
    render();
    return { destroy() {} };
  };
})();
