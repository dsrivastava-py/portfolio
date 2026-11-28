/* sims/credit.js - "Two features versus the whole story".
   2,000 synthetic borrowers (22% default, close to the public UCI file's
   rate). One model only sees two weak signals, like the repo (credit limit
   and last bill). The other also sees repayment history. Bands are cut at
   adjustable probabilities (repo: 0.3 and 0.6). Illustrative data. */
(function () {
  const K = window.SimKit;

  window.SIMS.credit = function (host) {
    const r = K.rng(9), people = [];
    for (let i = 0; i < 2000; i++) {
      const risk = r(); // hidden true risk 0..1
      const def = r() < 0.04 + 0.56 * Math.pow(risk, 2.2) ? 1 : 0;
      const weak = 0.22 + (risk - 0.5) * 0.07 + (r() - 0.5) * 0.06;     // narrow, hugs the base rate
      const strong = Math.max(0.01, Math.min(0.97, 0.04 + 0.56 * Math.pow(risk, 2.2) + (r() - 0.5) * 0.18));
      people.push({ def, weak, strong });
    }
    const base = people.reduce((a, p) => a + p.def, 0) / people.length;
    let model = 'weak', lo = 0.3, hi = 0.6;
    const out = K.el('div', { class: 'sim-bands', 'aria-live': 'polite' });
    const summary = K.el('p', { class: 'sim-answer' });
    function draw() {
      const key = model, bands = [{ n: 'Low', c: [] }, { n: 'Medium', c: [] }, { n: 'High', c: [] }];
      people.forEach(p => { const v = p[key]; bands[v < lo ? 0 : v < hi ? 1 : 2].c.push(p); });
      out.innerHTML = '';
      bands.forEach(b => {
        const d = b.c.length ? b.c.reduce((a, p) => a + p.def, 0) / b.c.length : 0;
        out.appendChild(K.el('div', { class: 'sim-band' }, [
          K.el('div', { class: 'sim-band-h' }, [K.el('strong', {}, b.n), K.el('span', {}, b.c.length + ' people')]),
          K.el('div', { class: 'sim-bar-t' }, K.el('span', { class: 'sim-bar-f', style: 'width:' + (b.c.length / people.length * 100).toFixed(1) + '%' })),
          K.el('div', { class: 'sim-band-d' }, b.c.length ? (d * 100).toFixed(0) + '% of this band actually defaulted' : 'nobody lands here')
        ]));
      });
      const spread = Math.max.apply(null, bands.map(b => b.c.length ? b.c.reduce((a, p) => a + p.def, 0) / b.c.length : 0)) - Math.min.apply(null, bands.filter(b => b.c.length).map(b => b.c.reduce((a, p) => a + p.def, 0) / b.c.length));
      summary.textContent = 'Base rate is ' + (base * 100).toFixed(0) + '%. ' + (bands[2].c.length === 0 ? 'No one reaches High, so the scorecard cannot flag anyone. ' : '') + 'The gap between the safest and riskiest band is ' + (spread * 100).toFixed(0) + ' points.';
    }
    host.appendChild(K.el('div', { class: 'sim-head' }, [K.badge('Illustrative data'), K.el('span', {}, '2,000 invented borrowers. About 22 in 100 default.')]));
    host.appendChild(K.el('div', { class: 'sim-controls' }, [
      K.segmented('What the model can see', [{ value: 'weak', label: 'Two features (like mine)' }, { value: 'strong', label: 'Plus repayment history' }], model, v => { model = v; draw(); }),
      K.slider({ label: 'Low / Medium cut-off', min: 0.05, max: 0.5, step: 0.01, value: lo, fmt: v => v.toFixed(2), onInput(v) { lo = v; if (hi <= lo) hi = lo + 0.05; draw(); } }).wrap,
      K.slider({ label: 'Medium / High cut-off', min: 0.2, max: 0.9, step: 0.01, value: hi, fmt: v => v.toFixed(2), onInput(v) { hi = Math.max(v, lo + 0.02); draw(); } }).wrap
    ]));
    host.appendChild(out); host.appendChild(summary);
    host.appendChild(K.note('This is the lesson my own scorecard taught me. With two features, every predicted probability sits close to the average, so moving the cut-offs only shuffles people between bands without separating them. The committed output has 0 High-risk rows. Add the repayment history and the bands start to mean something.'));
    draw();
    return { destroy() {} };
  };
})();
