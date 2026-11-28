/* ============================================================
   playground/collections.js — Module A "The Collections Desk"
   A cost-sensitive decision simulator. You choose a calling
   budget; the model calls the top-N accounts by recovery score.
   Outputs are in ₹ and accounts, not abstract ratios.

   HONESTY: the account book is a DETERMINISTIC, SEEDED
   distribution (mulberry32) modeled on the real debt-recovery
   project's score profile. It is illustrative, reproducible on
   every load, and is NOT live customer data.
   ============================================================ */
function collectionsDesk() {
  const svg = document.getElementById('cd-svg');
  if (!svg) return;

  // ---- knobs (fully-loaded economics, illustrative) ----
  const N = 1000;                 // overdue accounts in the book
  const CALL_COST = 1500;         // ₹ fully-loaded cost to work one account
  const RECOVERY_RATE = 0.55;     // fraction of outstanding recovered on a paying contact

  // ---- seeded RNG so the book is identical every load ----
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const rng = mulberry32(0x9E3779B9);

  // ---- build the account book ----
  const accts = [];
  for (let i = 0; i < N; i++) {
    const q = rng();
    const score = Math.max(0.01, Math.min(0.99, q + (rng() - 0.5) * 0.35));
    const payProb = Math.max(0, Math.min(0.95, 0.92 * Math.pow(score, 1.7)));
    const pays = rng() < payProb ? 1 : 0;
    const principal = Math.round(8000 + Math.pow(rng(), 1.8) * 145000);
    accts.push({ score, pays, principal });
  }
  accts.sort((a, b) => b.score - a.score); // budget calls the top-N by score

  // ---- precompute cumulative economics at every budget ----
  const grossAt = new Float64Array(N + 1);
  const recCntAt = new Int32Array(N + 1);
  const netAt = new Float64Array(N + 1);
  let gross = 0, recCnt = 0;
  for (let n = 1; n <= N; n++) {
    const a = accts[n - 1];
    if (a.pays) { gross += a.principal * RECOVERY_RATE; recCnt++; }
    grossAt[n] = gross; recCntAt[n] = recCnt;
    netAt[n] = gross - n * CALL_COST;
  }
  const totalPayGross = grossAt[N];
  const totalPayers = recCntAt[N];
  const totalNonPayers = N - totalPayers;

  // optimum budget (profit-maximizing call count)
  let optN = 0, optNet = 0;
  for (let n = 0; n <= N; n++) if (netAt[n] > optNet) { optNet = netAt[n]; optN = n; }
  let maxNet = -Infinity, minNet = Infinity;
  for (let n = 0; n <= N; n++) { if (netAt[n] > maxNet) maxNet = netAt[n]; if (netAt[n] < minNet) minNet = netAt[n]; }

  // ---- formatting ----
  function inr(x) {
    x = Math.round(x);
    const s = x < 0 ? '-' : '';
    const a = Math.abs(x);
    if (a >= 1e7) return s + '₹' + (a / 1e7).toFixed(2) + ' Cr';
    if (a >= 1e5) return s + '₹' + (a / 1e5).toFixed(2) + ' L';
    return s + '₹' + a.toLocaleString('en-IN');
  }

  // ---- draw the profit-vs-budget curve once ----
  const W = 480, H = 300, PL = 56, PR = 20, PT = 22, PB = 40;
  const xOf = n => PL + (n / N) * (W - PL - PR);
  const yOf = v => H - PB - ((v - minNet) / (maxNet - minNet || 1)) * (H - PT - PB);

  const grid = document.getElementById('cd-grid');
  if (grid) {
    let g = '';
    for (let i = 1; i <= 4; i++) { const y = PT + (i / 5) * (H - PT - PB); g += `<line x1="${PL}" y1="${y}" x2="${W - PR}" y2="${y}"/>`; }
    grid.innerHTML = g;
  }
  // zero line
  const zero = document.getElementById('cd-zero');
  if (zero && minNet < 0) { zero.setAttribute('x1', PL); zero.setAttribute('x2', W - PR); zero.setAttribute('y1', yOf(0)); zero.setAttribute('y2', yOf(0)); }

  let d = '';
  for (let n = 0; n <= N; n += 5) d += (n === 0 ? 'M' : 'L') + xOf(n).toFixed(1) + ',' + yOf(netAt[n]).toFixed(1) + ' ';
  document.getElementById('cd-curve').setAttribute('d', d);

  const optDot = document.getElementById('cd-opt');
  optDot.setAttribute('cx', xOf(optN)); optDot.setAttribute('cy', yOf(optNet));
  const optLine = document.getElementById('cd-opt-line');
  if (optLine) { optLine.setAttribute('x1', xOf(optN)); optLine.setAttribute('x2', xOf(optN)); optLine.setAttribute('y1', PT); optLine.setAttribute('y2', H - PB); }

  const dot = document.getElementById('cd-dot');
  const slider = document.getElementById('cd-budget');
  const els = {
    budgetVal: document.getElementById('cd-budget-val'),
    net: document.getElementById('cd-net'),
    called: document.getElementById('cd-called'),
    recovered: document.getElementById('cd-recovered'),
    wasted: document.getElementById('cd-wasted'),
    cost: document.getElementById('cd-cost'),
    gross: document.getElementById('cd-gross'),
    left: document.getElementById('cd-left'),
    leftVal: document.getElementById('cd-left-val'),
    tp: document.getElementById('cdm-tp'), fp: document.getElementById('cdm-fp'),
    fn: document.getElementById('cdm-fn'), tn: document.getElementById('cdm-tn')
  };

  function update() {
    const n = parseInt(slider.value, 10);
    const calledPayers = recCntAt[n];
    const calledNonPayers = n - calledPayers;
    const cost = n * CALL_COST;
    const grs = grossAt[n];
    const net = netAt[n];

    els.budgetVal.textContent = n.toLocaleString('en-IN');
    els.net.textContent = inr(net);
    els.net.style.color = net >= 0 ? 'var(--accent-3)' : 'var(--accent-2)';
    els.called.textContent = n.toLocaleString('en-IN') + ' / ' + N.toLocaleString('en-IN');
    els.recovered.textContent = calledPayers.toLocaleString('en-IN');
    els.wasted.textContent = calledNonPayers.toLocaleString('en-IN');
    els.cost.textContent = inr(cost);
    els.gross.textContent = inr(grs);

    // confusion matrix, in money
    els.tp.textContent = inr(grs);                                   // recovered principal
    els.fp.textContent = inr(calledNonPayers * CALL_COST);           // wasted call cost
    els.fn.textContent = inr(totalPayGross - grs);                   // missed recovery
    els.tn.textContent = inr((totalNonPayers - calledNonPayers) * CALL_COST); // cost correctly avoided

    // left-on-the-table vs optimum
    const gap = optNet - net;
    if (gap > CALL_COST) {
      els.left.style.display = '';
      els.leftVal.textContent = inr(gap);
    } else {
      els.left.style.display = 'none';
    }

    dot.setAttribute('cx', xOf(n));
    dot.setAttribute('cy', yOf(net));
  }

  slider.addEventListener('input', update);
  const jump = document.getElementById('cd-jump');
  if (jump) jump.addEventListener('click', () => { slider.value = optN; update(); });

  slider.value = Math.round(optN * 0.4); // start below optimum so tuning toward it pays off
  update();
}
window.whenVisible(document.getElementById('mod-collections'), collectionsDesk);
