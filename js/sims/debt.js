/* sims/debt.js - "The Collections Desk".
   Mirrors the Strategy Simulation page of the Streamlit app:
   max_contacts = budget / cost_per_contact, accounts are ranked by a rule,
   expected recovery = sum(outstanding x chance to pay) over those reached.
   Data is a seeded, synthetic book of 400 accounts (same bucket mix as the
   repo's generator: 60/20/10/6/4 percent). Not the trained model. */
(function () {
  const K = window.SimKit;
  const BUCKETS = ['Current', '1-30', '31-60', '61-90', '90+'];
  const MIX = [0.60, 0.20, 0.10, 0.06, 0.04];
  const PAY = [0.90, 0.70, 0.50, 0.30, 0.10]; // same shape as the generator's hard-coded behaviour

  function makeBook() {
    const r = K.rng(42), book = [];
    for (let i = 0; i < 400; i++) {
      let u = r(), b = 0, acc = 0;
      for (let j = 0; j < MIX.length; j++) { acc += MIX[j]; if (u <= acc) { b = j; break; } }
      const outstanding = Math.round(8000 * Math.exp(r() * 3.2) / 100) * 100; // 8k to ~200k
      const p = Math.max(0.02, Math.min(0.97, PAY[b] + (r() - 0.5) * 0.3));
      book.push({ id: i, b, out: outstanding, p, age: Math.round(r() * 30) + b * 30 });
    }
    return book;
  }

  const RULES = {
    big: { label: 'Biggest balance first', sort: (a, c) => c.out - a.out },
    new: { label: 'Newest delinquencies first', sort: (a, c) => a.b - c.b || a.age - c.age },
    likely: { label: 'Likeliest to pay first', sort: (a, c) => c.p - a.p }
  };

  function run(book, rule, budget, cost) {
    const overdue = book.filter(a => a.b > 0).sort(RULES[rule].sort);
    const n = Math.min(overdue.length, Math.floor(budget / cost));
    const reached = overdue.slice(0, n);
    const rec = reached.reduce((s, a) => s + a.out * a.p, 0);
    const spend = n * cost;
    return { reached, n, rec, spend, cpr: rec > 0 ? spend / rec : 0, total: overdue.length };
  }

  window.SIMS.debt = function (host) {
    const book = makeBook();
    let rule = 'big', budget = 10000, cost = 120;
    const stats = {
      n: K.stat('Accounts reached', '', ''), rec: K.stat('Expected recovery', '', ''),
      cpr: K.stat('Cost per rupee recovered', '', '')
    };
    const cv = K.canvas(host, 0.52, 'Scatter of overdue accounts. Horizontal axis is chance to pay, vertical axis is balance. Reached accounts are highlighted.');
    const bars = K.el('div', { class: 'sim-bars', 'aria-live': 'polite' });
    function draw() {
      const { ctx, w, h } = cv, accent = K.cssVar('--accent'), muted = K.cssVar('--muted'), border = K.cssVar('--border-strong');
      const res = run(book, rule, budget, cost);
      const reached = new Set(res.reached.map(a => a.id));
      ctx.clearRect(0, 0, w, h);
      const L = 44, B = 30, T = 10, R = 10;
      ctx.strokeStyle = border; ctx.lineWidth = 1; ctx.strokeRect(L, T, w - L - R, h - T - B);
      ctx.fillStyle = muted; ctx.font = '11px JetBrains Mono, monospace';
      ctx.fillText('chance to pay \u2192', w - 120, h - 10);
      ctx.save(); ctx.translate(12, h / 2 + 30); ctx.rotate(-Math.PI / 2); ctx.fillText('balance \u2192', 0, 0); ctx.restore();
      const maxO = 220000;
      book.filter(a => a.b > 0).forEach(a => {
        const x = L + a.p * (w - L - R), y = h - B - (Math.log(a.out / 7000) / Math.log(maxO / 7000)) * (h - T - B);
        const hit = reached.has(a.id);
        ctx.beginPath(); ctx.arc(x, y, hit ? 4 : 3, 0, 7);
        ctx.fillStyle = hit ? accent : 'transparent'; ctx.globalAlpha = hit ? 0.95 : 1;
        if (hit) ctx.fill(); else { ctx.strokeStyle = muted; ctx.globalAlpha = 0.5; ctx.stroke(); }
        ctx.globalAlpha = 1;
      });
      stats.n.set(res.n + ' of ' + res.total, 'overdue accounts called: ' + K.inr(res.spend));
      stats.rec.set(K.inr(res.rec), 'expected, not guaranteed');
      stats.cpr.set(res.rec ? res.cpr.toFixed(3) : 'n/a', 'rupees spent per rupee recovered');
      // compare all three rules at this budget
      const all = Object.keys(RULES).map(k => ({ k, r: run(book, k, budget, cost) }));
      const best = Math.max.apply(null, all.map(x => x.r.rec)) || 1;
      bars.innerHTML = '';
      all.forEach(x => {
        bars.appendChild(K.el('div', { class: 'sim-bar-row' + (x.k === rule ? ' on' : '') }, [
          K.el('span', { class: 'sim-bar-l' }, RULES[x.k].label),
          K.el('span', { class: 'sim-bar-t' }, K.el('span', { class: 'sim-bar-f', style: 'width:' + (x.r.rec / best * 100).toFixed(1) + '%' })),
          K.el('span', { class: 'sim-bar-v' }, K.inr(x.r.rec))
        ]));
      });
    }
    cv.onresize = draw;
    const controls = K.el('div', { class: 'sim-controls' }, [
      K.slider({ label: 'Monthly calling budget', min: 5000, max: 100000, step: 1000, value: budget, fmt: K.inr, onInput(v) { budget = v; draw(); } }).wrap,
      K.slider({ label: 'Cost per contact', min: 20, max: 300, step: 10, value: cost, fmt: K.inr, onInput(v) { cost = v; draw(); } }).wrap,
      K.segmented('Who do we call first?', Object.keys(RULES).map(k => ({ value: k, label: RULES[k].label })), rule, v => { rule = v; draw(); })
    ]);
    host.prepend(K.el('div', { class: 'sim-head' }, [K.badge('Illustrative data'), K.el('span', {}, 'A synthetic book of 400 accounts, 160 of them overdue.')]));
    host.appendChild(K.el('div', { class: 'sim-stats' }, [stats.n.wrap, stats.rec.wrap, stats.cpr.wrap]));
    host.appendChild(bars);
    host.appendChild(controls);
    host.appendChild(K.note('Keep the budget small (about \u20B910,000, roughly 80 calls) and switch between rules. The biggest balances are not the likeliest payers, so "biggest first" spends the same money for less. This mirrors the strategy page in the repo, which ranks by the same three rules. The chance-to-pay values here are made up for the sketch, not a trained model.'));
    draw();
    const off = K.onTheme(draw);
    return { destroy() { cv.destroy(); off(); } };
  };
})();
