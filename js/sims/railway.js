/* sims/railway.js - the real fare and berth rules from my Class XII project,
   plus the lesson I learned after: what string-built SQL does with a bad
   username. Nothing is sent anywhere. No database is involved. */
(function () {
  const K = window.SimKit;

  function berth(age, gender) { // same rules as coach() in DevanshSrivastava.py
    if (age >= 1 && age <= 40) return gender === 'Male' ? 'Upper berth' : gender === 'Female' ? 'Lower berth' : null;
    if (age > 40 && age < 60) return gender === 'Male' ? 'Middle berth' : gender === 'Female' ? 'Lower berth' : null;
    if (age >= 60) return gender === 'Male' ? 'Side lower berth' : gender === 'Female' ? 'Lower berth' : null;
    return null;
  }
  function fare(km) { const p = Math.trunc(km) * 1.5; return Math.trunc(p) === 0 ? 250 : p; }

  window.SIMS.railway = function (host) {
    let km = 320, age = 34, gender = 'Male', user = "devansh";
    const fareOut = K.stat('Ticket price', '', ''), berthOut = K.stat('Berth given', '', '');
    const bad = K.el('pre', { class: 'sim-code' }), good = K.el('pre', { class: 'sim-code' });
    function render() {
      fareOut.set(K.inr(fare(km)).replace('\u20B9', '\u20B9 ') , km === 0 ? 'zero distance falls back to the flat 250' : km + ' km x 1.5');
      const b = berth(age, gender);
      berthOut.set(b || 'None', b ? 'by age band and gender' : 'the original code returned nothing here, which was a bug');
      bad.textContent = 'select * from logindata where Username = \'' + user + '\';';
      good.textContent = 'select * from logindata where Username = %s;\nparams: [' + JSON.stringify(user) + ']';
    }
    host.appendChild(K.el('div', { class: 'sim-head' }, [K.badge('Real rules from the code'), K.el('span', {}, 'The same arithmetic my terminal program ran in Class XII.')]));
    host.appendChild(K.el('div', { class: 'sim-stats' }, [fareOut.wrap, berthOut.wrap]));
    host.appendChild(K.el('div', { class: 'sim-controls' }, [
      K.slider({ label: 'Distance', min: 0, max: 2500, step: 10, value: km, fmt: v => v + ' km', onInput(v) { km = v; render(); } }).wrap,
      K.slider({ label: 'Passenger age', min: 1, max: 90, step: 1, value: age, onInput(v) { age = v; render(); } }).wrap,
      K.segmented('Gender in the form', [{ value: 'Male', label: 'Male' }, { value: 'Female', label: 'Female' }, { value: 'Other', label: 'Other' }], gender, v => { gender = v; render(); })
    ]));
    host.appendChild(K.el('h4', { class: 'sim-sub' }, 'What I would change: the login query'));
    const inp = K.el('input', { type: 'text', class: 'sim-input', value: user, 'aria-label': 'Username to test', oninput(e) { user = e.target.value.slice(0, 60); render(); } });
    host.appendChild(K.el('div', { class: 'sim-form' }, [inp, K.el('button', { type: 'button', class: 'btn-ghost', onclick() { inp.value = "x' OR '1'='1"; user = inp.value; render(); } }, 'Type something nasty')]));
    host.appendChild(K.el('p', { class: 'sim-lbl' }, 'How I built the query (string concatenation)'));
    host.appendChild(bad);
    host.appendChild(K.el('p', { class: 'sim-lbl' }, 'How I would build it today (parameters)'));
    host.appendChild(good);
    host.appendChild(K.note('With the nasty input, the first query becomes "username is x, or 1 equals 1", which is true for every row. The second keeps the input as plain data. I also store passwords as plain text in that project. It was a school project, and I would not ship either habit now.'));
    render();
    return { destroy() {} };
  };
})();
