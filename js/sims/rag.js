/* sims/rag.js - the Teaching Assistant pipeline, stepped through, plus a
   small "Ask the course" demo over 13 real subtitle chunks copied from the
   project's own jsons/ (Sigma Web Development course by Code With Harry).
   Ranking here is TF-IDF cosine in JS, a stand-in for bge-m3 embeddings. */
(function () {
  const K = window.SimKit;
  const CHUNKS = [
    { n: 3, t: 'Basic Structure of an HTML Website', s: 345, x: 'Meta description is a very important keyword for SEO.' },
    { n: 4, t: 'Heading, Paragraphs and Links', s: 719, x: 'This background color was coming from inline CSS.' },
    { n: 6, t: 'SEO and Core Web Vitals in HTML', s: 0, x: "In today's video, we will learn about Core Web Vitals and why they are important." },
    { n: 6, t: 'SEO and Core Web Vitals in HTML', s: 392, x: 'Now I want to tell you about meta tags and meta description.' },
    { n: 9, t: 'Id & Classes in HTML', s: 30, x: 'Similarly, you can give a class named BGRed to an article tag and a header tag.' },
    { n: 10, t: 'Video, Audio & Media in HTML', s: 15, x: 'and how you can enable and disable the video controls.' },
    { n: 10, t: 'Video, Audio & Media in HTML', s: 202, x: 'So you can see here that it has been autoplayed.' },
    { n: 11, t: 'Semantic Tags in HTML', s: 348, x: 'So we understood about the header tag that it is used to represent the top section of a webpage.' },
    { n: 15, t: 'Inline, Internal & External CSS', s: 8, x: 'The first way is inline CSS which is used as a style attribute and added to HTML pages.' },
    { n: 15, t: 'Inline, Internal & External CSS', s: 23, x: 'And after that, the most used is external CSS.' },
    { n: 17, t: 'CSS Selectors MasterClass', s: 428, x: 'It means that I want to give all the elements a margin of 0.' },
    { n: 18, t: 'CSS Box Model - Margin, Padding & Borders', s: 136, x: 'CSS box model means that there is padding outside your content, there is a border outside it, and there is a margin outside it.' },
    { n: 18, t: 'CSS Box Model - Margin, Padding & Borders', s: 181, x: 'What I will do is using a universal selector, it happens that our browser plays a little bit smart from its side.' }
  ];
  const STAGES = [
    ['1. Video to audio', 'process.py', 'ffmpeg strips each lecture down to an mp3.', 'Lecture 10.mp4 \u2192 10_Video, Audio & Media in HTML.mp3'],
    ['2. Audio to text', 'audiototext.py', 'Whisper large-v3 listens to the Hindi audio and writes English, with a start and end time for every chunk.', '{"number":"10","start":202,"end":...,"text":"So you can see here that it has been autoplayed."}'],
    ['3. Text to vectors', 'embeddings.py', 'Every chunk becomes a vector with bge-m3, running locally through Ollama. All of them are saved in one joblib file.', 'chunk \u2192 [0.021, -0.113, 0.047, ... 1024 numbers]'],
    ['4. Find the closest chunks', 'similarities.py', 'Your question becomes a vector too. Cosine similarity ranks every chunk, in small batches so a laptop does not run out of memory, and the top 3 go forward.', 'question: "video tags" \u2192 top 3 chunks, all from video 10'],
    ['5. Answer like a person', 'prompt + llama3.2', 'The three chunks and your question go to llama3.2 with one rule: say which video and which minute, and refuse questions that are not about the course.', '"Video 10 (Video, Audio & Media in HTML) talks about video tags around 6:56 and 10:48. Go watch those parts."']
  ];
  const STOP = new Set('a an the is are of to in and or it that this you i we for on be as with at by how what where which do does about video tell me can your my'.split(' '));
  const tok = s => (s.toLowerCase().match(/[a-z0-9]+/g) || []).filter(w => !STOP.has(w)).map(w => w.length > 3 ? w.replace(/s$/, '') : w);
  const mmss = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');

  const docs = CHUNKS.map(c => tok(c.x + ' ' + c.t));
  const df = {}; docs.forEach(d => new Set(d).forEach(w => { df[w] = (df[w] || 0) + 1; }));
  const idf = w => Math.log(1 + CHUNKS.length / (1 + (df[w] || 0)));
  function vec(ws) { const v = {}; ws.forEach(w => { v[w] = (v[w] || 0) + idf(w); }); return v; }
  const dv = docs.map(vec);
  const norm = v => Math.sqrt(Object.keys(v).reduce((s, k) => s + v[k] * v[k], 0)) || 1;
  function rank(q) {
    const qv = vec(tok(q)), qn = norm(qv);
    return CHUNKS.map((c, i) => {
      let dot = 0; for (const k in qv) if (dv[i][k]) dot += qv[k] * dv[i][k];
      return { c, score: dot / (qn * norm(dv[i])) };
    }).sort((a, b) => b.score - a.score);
  }

  window.SIMS.rag = function (host) {
    host.appendChild(K.el('div', { class: 'sim-head' }, [K.badge('Real chunks, stand-in ranking'), K.el('span', {}, 'Step through the pipeline, then ask the course something.')]));
    const tabs = K.el('div', { class: 'sim-tabs', role: 'tablist', 'aria-label': 'Pipeline stages' });
    const panel = K.el('div', { class: 'sim-panel', role: 'tabpanel', 'aria-live': 'polite' });
    function show(i) {
      [].forEach.call(tabs.children, (b, j) => { b.setAttribute('aria-selected', String(i === j)); b.tabIndex = i === j ? 0 : -1; });
      const s = STAGES[i];
      panel.innerHTML = '';
      panel.appendChild(K.el('div', { class: 'sim-file' }, s[1]));
      panel.appendChild(K.el('p', {}, s[2]));
      panel.appendChild(K.el('pre', { class: 'sim-code' }, s[3]));
    }
    STAGES.forEach((s, i) => tabs.appendChild(K.el('button', { type: 'button', role: 'tab', class: 'sim-tab', onclick() { show(i); },
      onkeydown(e) { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { const j = (i + d + STAGES.length) % STAGES.length; show(j); tabs.children[j].focus(); } } }, s[0])));
    host.appendChild(tabs); host.appendChild(panel); show(0);

    host.appendChild(K.el('h4', { class: 'sim-sub' }, 'Ask the course'));
    const input = K.el('input', { type: 'text', class: 'sim-input', placeholder: 'Try: video controls, meta description, box model', 'aria-label': 'Ask a question about the course', value: 'video tags' });
    const out = K.el('div', { class: 'sim-rank', 'aria-live': 'polite' });
    function ask() {
      const q = input.value.trim(); out.innerHTML = '';
      if (!q) return;
      const res = rank(q).slice(0, 3), top = res[0];
      if (top.score < 0.12) { out.appendChild(K.el('p', { class: 'sim-answer' }, 'That does not look like it is about the course, so the assistant would say so instead of guessing.')); return; }
      res.forEach((r, i) => out.appendChild(K.el('div', { class: 'sim-hit' + (i === 0 ? ' top' : '') }, [
        K.el('div', { class: 'sim-hit-h' }, [K.el('strong', {}, 'Video ' + r.c.n + ' at ' + mmss(r.c.s)), K.el('span', {}, r.c.t)]),
        K.el('div', { class: 'sim-hit-t' }, '\u201C' + r.c.x + '\u201D'),
        K.el('div', { class: 'sim-bar-t' }, K.el('span', { class: 'sim-bar-f', style: 'width:' + Math.round(r.score * 100) + '%' }))
      ])));
      out.appendChild(K.el('p', { class: 'sim-answer' }, 'The assistant would say: "Start with video ' + top.c.n + ', ' + top.c.t + ', around ' + mmss(top.c.s) + '."'));
    }
    host.appendChild(K.el('form', { class: 'sim-form', onsubmit(e) { e.preventDefault(); ask(); } }, [input, K.el('button', { type: 'submit', class: 'btn-primary' }, 'Find the video')]));
    host.appendChild(out);
    host.appendChild(K.note('The real project ranks with bge-m3 embeddings over all 18 lectures. This page uses word overlap over 13 lines, so it only finds words that really appear. That gap is the reason embeddings exist.'));
    ask();
    return { destroy() {} };
  };
})();
