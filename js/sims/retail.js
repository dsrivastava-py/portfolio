/* sims/retail.js - "How much history does a seasonal forecast need?"
   Synthetic monthly sales (trend + yearly season + noise). The forecast is
   a simple trend-plus-seasonal-average model, a stand-in for the repo's
   SARIMAX(1,1,1)(1,1,1,12). With one year of history every month has a single
   observation, so the model copies noise. Illustrative data only. */
(function () {
  const K = window.SimKit;
  const N = 48, FUT = 6, SEAS = [0.86, 0.84, 0.92, 0.98, 1.02, 0.96, 0.94, 1.0, 1.06, 1.22, 1.3, 1.4];

  window.SIMS.retail = function (host) {
    const r = K.rng(5), all = [];
    for (let i = 0; i < N + FUT; i++) all.push(Math.round((1000 + i * 9) * SEAS[i % 12] * (1 + (r() - 0.5) * 0.14)));
    let months = 12, useTrend = true, useSeason = true, reveal = true;
    const sErr = K.stat('Average miss on the next 6 months', '', '');
    const sBand = K.stat('Band the model claims', '', '');
    const cv = K.canvas(host, 0.46, 'Line chart of monthly sales history, a six month forecast with a band, and the actual values.');

    function model() {
      const hist = all.slice(N - months, N), n = hist.length;
      let slope = 0, icpt = hist.reduce((a, c) => a + c, 0) / n;
      if (useTrend) {
        const mx = (n - 1) / 2; let num = 0, den = 0;
        hist.forEach((y, i) => { num += (i - mx) * (y - icpt); den += (i - mx) * (i - mx); });
        slope = den ? num / den : 0; icpt = icpt - slope * mx;
      }
      const trendAt = i => icpt + slope * i;
      const idx = new Array(12).fill(0), cnt = new Array(12).fill(0);
      if (useSeason) hist.forEach((y, i) => { const m = (N - months + i) % 12; idx[m] += y - trendAt(i); cnt[m]++; });
      const seas = m => cnt[m] ? idx[m] / cnt[m] : 0;
      const resid = hist.map((y, i) => y - trendAt(i) - seas((N - months + i) % 12));
      const sd = Math.sqrt(resid.reduce((a, c) => a + c * c, 0) / Math.max(1, n - 1));
      const fc = []; for (let k = 0; k < FUT; k++) fc.push(trendAt(n + k) + seas((N + k) % 12));
      return { hist, fc, sd };
    }

    function draw() {
      const { hist, fc, sd } = model(), { ctx, w, h } = cv;
      const acc = K.cssVar('--accent'), acc3 = K.cssVar('--accent-3'), muted = K.cssVar('--muted'), bd = K.cssVar('--border-strong'), fg = K.cssVar('--fg');
      const L = 10, R = 10, T = 12, B = 22, from = N - 36, total = 36 + FUT;
      const lo = 600, hi = 1900;
      const X = i => L + ((i - from) / (total - 1)) * (w - L - R), Y = v => h - B - ((v - lo) / (hi - lo)) * (h - T - B);
      ctx.clearRect(0, 0, w, h); ctx.strokeStyle = bd; ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.moveTo(L, h - B); ctx.lineTo(w - R, h - B); ctx.stroke(); ctx.globalAlpha = 1;
      // forecast band
      ctx.beginPath(); fc.forEach((v, k) => ctx.lineTo(X(N + k), Y(v + 1.96 * sd))); for (let k = FUT - 1; k >= 0; k--) ctx.lineTo(X(N + k), Y(fc[k] - 1.96 * sd)); ctx.closePath();
      ctx.fillStyle = acc; ctx.globalAlpha = 0.18; ctx.fill(); ctx.globalAlpha = 1;
      // used history vs ignored history
      ctx.lineWidth = 2;
      for (let i = from; i < N - 1; i++) {
        const used = i >= N - months;
        ctx.strokeStyle = used ? fg : muted; ctx.globalAlpha = used ? 1 : 0.35;
        ctx.beginPath(); ctx.moveTo(X(i), Y(all[i])); ctx.lineTo(X(i + 1), Y(all[i + 1])); ctx.stroke();
      }
      ctx.globalAlpha = 1;
      if (reveal) { ctx.strokeStyle = acc3; ctx.setLineDash([4, 3]); ctx.beginPath(); for (let k = -1; k < FUT; k++) { const i = N + k; k < 0 ? ctx.moveTo(X(i), Y(all[i])) : ctx.lineTo(X(i), Y(all[i])); } ctx.stroke(); ctx.setLineDash([]); }
      ctx.strokeStyle = acc; ctx.beginPath(); ctx.moveTo(X(N - 1), Y(all[N - 1])); fc.forEach((v, k) => ctx.lineTo(X(N + k), Y(v))); ctx.stroke();
      ctx.fillStyle = muted; ctx.font = '10px JetBrains Mono, monospace'; ctx.fillText('older, unused', L, h - 6); ctx.fillText('forecast \u2192', X(N) - 6, h - 6);
      let e = 0; fc.forEach((v, k) => { e += Math.abs(v - all[N + k]) / all[N + k]; });
      sErr.set((e / FUT * 100).toFixed(1) + '%', reveal ? 'vs the dashed line, which the model never saw' : 'switch on "show what happened" to compare');
      sBand.set('\u00B1' + Math.round(1.96 * sd), 'units. Does the band hold? Compare it with the miss.');
    }
    cv.onresize = draw;
    host.prepend(K.el('div', { class: 'sim-head' }, [K.badge('Illustrative data'), K.el('span', {}, 'Four years of invented monthly sales. A simpler model than the repo\u2019s SARIMAX.')]));
    host.appendChild(K.el('div', { class: 'sim-stats' }, [sErr.wrap, sBand.wrap]));
    host.appendChild(K.el('div', { class: 'sim-controls' }, [
      K.segmented('History the model may use', [{ value: 12, label: '1 year' }, { value: 24, label: '2 years' }, { value: 36, label: '3 years' }], months, v => { months = v; draw(); }),
      K.segmented('Trend', [{ value: 1, label: 'On' }, { value: 0, label: 'Off' }], 1, v => { useTrend = !!v; draw(); }),
      K.segmented('Seasonality', [{ value: 1, label: 'On' }, { value: 0, label: 'Off' }], 1, v => { useSeason = !!v; draw(); }),
      K.segmented('Show what happened', [{ value: 1, label: 'Yes' }, { value: 0, label: 'No' }], 1, v => { reveal = !!v; draw(); })
    ]));
    host.appendChild(K.note('With one year of history the band is too confident, because the model has seen each month only once and mistakes noise for season. With more years each month is seen several times, so the band tends to be a more honest width, but the miss itself depends on the trend and season settings, so try them. The repo fits on all its data and never tests on a held-out stretch, so it cannot tell you this. That is the first thing I would add.'));
    draw();
    const off = K.onTheme(draw);
    return { destroy() { cv.destroy(); off(); } };
  };
})();
