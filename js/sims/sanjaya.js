/* sims/sanjaya.js - "From raw windows to a journal".
   Twelve sample spans of a day. Rules file the obvious ones. Unknown spans
   wait for you. Correct one, tick "teach a rule", and similar spans file
   themselves. Then the journal paragraph writes itself from the totals.
   Sample data. In the real app, unknown spans go to a language model. */
(function () {
  const K = window.SimKit;
  const CATS = ['Building', 'Learning', 'Placements prep', 'Admin', 'Break'];
  const SPANS = [
    { app: 'VS Code', title: 'portfolio / index.html', min: 55, tag: 'code', cat: 'Building' },
    { app: 'Terminal', title: 'git commit', min: 12, tag: 'code', cat: 'Building' },
    { app: 'Chrome', title: 'YouTube: SQL joins explained', min: 38, tag: 'tutorial', cat: null },
    { app: 'Chrome', title: 'LeetCode: Two Sum', min: 41, tag: 'practice', cat: null },
    { app: 'Excel', title: 'month_close_v3.xlsx', min: 47, tag: 'sheet', cat: 'Admin' },
    { app: 'WhatsApp', title: 'Group chat', min: 15, tag: 'chat', cat: null },
    { app: 'Chrome', title: 'YouTube: Pandas groupby tutorial', min: 33, tag: 'tutorial', cat: null },
    { app: 'Notion', title: 'Interview notes', min: 28, tag: 'notes', cat: null },
    { app: 'Chrome', title: 'YouTube: lofi beats', min: 22, tag: 'music', cat: 'Break' },
    { app: 'Chrome', title: 'Company careers page', min: 19, tag: 'practice', cat: null },
    { app: 'VS Code', title: 'sql_practice.sql', min: 36, tag: 'code', cat: 'Building' },
    { app: 'Chrome', title: 'YouTube: Pandas merge tutorial', min: 26, tag: 'tutorial', cat: null }
  ];

  window.SIMS.sanjaya = function (host) {
    const spans = SPANS.map(s => Object.assign({ auto: false }, s));
    const rules = {}; let teach = true;
    const list = K.el('ul', { class: 'sim-spans' });
    const journal = K.el('p', { class: 'sim-journal', 'aria-live': 'polite' });
    const goalBar = K.el('div', { class: 'sim-bar-t' }, K.el('span', { class: 'sim-bar-f' }));
    const goalTxt = K.el('span', { class: 'sim-bar-v' }, '');
    const ruleList = K.el('ul', { class: 'sim-rules-list' });

    function apply() { spans.forEach(s => { if (s.cat === null || s.auto) { if (rules[s.tag]) { s.cat = rules[s.tag]; s.auto = true; } } }); }
    function hm(m) { return Math.floor(m / 60) + 'h ' + String(m % 60).padStart(2, '0') + 'm'; }
    function render() {
      apply(); list.innerHTML = '';
      spans.forEach((s, i) => {
        const sel = K.el('select', { class: 'sim-select', 'aria-label': 'Category for ' + s.app + ' ' + s.title, onchange(e) {
          s.cat = e.target.value || null; s.auto = false;
          if (s.cat && teach) rules[s.tag] = s.cat; else if (!s.cat) delete rules[s.tag];
          render();
        } }, [K.el('option', { value: '' }, 'Needs review')].concat(CATS.map(c => K.el('option', { value: c, selected: s.cat === c }, c))));
        list.appendChild(K.el('li', { class: s.cat ? (s.auto ? 'auto' : 'done') : 'todo' }, [
          K.el('div', { class: 'sim-span-t' }, [K.el('strong', {}, s.app), K.el('span', {}, s.title)]),
          K.el('span', { class: 'sim-span-m' }, s.min + ' min'), sel,
          s.auto ? K.el('span', { class: 'sim-chip' }, 'filed by rule') : null
        ]));
      });
      ruleList.innerHTML = '';
      Object.keys(rules).forEach(t => ruleList.appendChild(K.el('li', {}, 'Rule learned: "' + t + '" spans go to ' + rules[t])));
      if (!Object.keys(rules).length) ruleList.appendChild(K.el('li', { class: 'muted' }, 'No rules yet. Pick a category for a "Needs review" span.'));
      const tot = {}; let open = 0;
      spans.forEach(s => { if (s.cat) tot[s.cat] = (tot[s.cat] || 0) + s.min; else open += s.min; });
      const pp = tot['Placements prep'] || 0, goal = 180;
      goalBar.firstChild.style.width = Math.min(100, pp / goal * 100) + '%';
      goalTxt.textContent = hm(pp) + ' of 3h Placements';
      const parts = Object.keys(tot).sort((a, b) => tot[b] - tot[a]).map(c => hm(tot[c]) + ' on ' + c.toLowerCase());
      journal.textContent = 'Today: ' + (parts.length ? parts.join(', ') : 'nothing filed yet') + '.' + (open ? ' ' + hm(open) + ' still unsorted, waiting for your call.' : ' Every minute is accounted for.') + (pp >= goal ? ' The 3-hour placements goal is done, streak continues.' : ' ' + hm(goal - pp) + ' short of the daily placements goal.');
    }
    host.appendChild(K.el('div', { class: 'sim-head' }, [K.badge('Sample data'), K.el('span', {}, 'Twelve spans from an invented day. Nothing here is tracked from you.')]));
    host.appendChild(K.el('label', { class: 'sim-check' }, [K.el('input', { type: 'checkbox', checked: true, onchange(e) { teach = e.target.checked; } }), ' Teach a rule when I correct a span']));
    host.appendChild(list);
    host.appendChild(ruleList);
    host.appendChild(K.el('div', { class: 'sim-bar-row on' }, [K.el('span', { class: 'sim-bar-l' }, 'Daily goal'), goalBar, goalTxt]));
    host.appendChild(K.el('h4', { class: 'sim-sub' }, 'The journal it writes'));
    host.appendChild(journal);
    host.appendChild(K.note('Try this: file one YouTube tutorial under Learning with the box ticked. The other tutorial spans file themselves. That is the whole bet of the app: you correct once, and rules do the boring work before any AI is asked.'));
    render();
    return { destroy() {} };
  };
})();
