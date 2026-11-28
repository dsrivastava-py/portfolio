/* ============================================================
   writing.js — In-page technical posts ("how I think").
   Triggered by [data-post] buttons in the Writing section.
   Reuses the case-study modal element (#cs-modal / #cs-content)
   and its close/Escape/backdrop handlers defined in casestudy.js.
   Every post is grounded in real project work — no fabricated
   numbers, no invented anecdotes. The 0.99-AUC post tells the
   true story: the number was real, 5-fold CV held, and the
   deliberate choice is to lead with the audit, not the number.
   ============================================================ */
(function writing() {
  const modal = document.getElementById('cs-modal');
  if (!modal) return;
  const content = document.getElementById('cs-content');
  const closeBtn = document.getElementById('cs-close');

  const POSTS = {
    auc: {
      title: 'Why I don’t lead with a 0.99 AUC',
      meta: 'BFSI · model evaluation · 6 min read · JUL 2026',
      sections: [
        ['The number', 'My debt-recovery classifier scored a 0.99 AUC. That is the kind of number you want to put in 48-point type at the top of a portfolio. I did the opposite — I took it off the site. Here is why that is the more honest, and frankly the more senior, move.'],
        ['Why 0.99 should scare you', 'Real-world collections models live around <strong>0.72–0.88</strong>. When a credit or recovery model returns 0.99, the base rate says it is almost never “I built a great model.” It is usually one of three things: <strong>target leakage</strong> (a feature that quietly encodes the outcome — a post-hoc status flag, a recovered-amount field), <strong>train/test contamination</strong>, or <strong>scoring on the training set</strong>. An experienced reviewer reads 0.99 and thinks “leak,” not “genius.” The number that is supposed to impress does the reverse.'],
        ['So I tried to break it', 'I ran <strong>5-fold cross-validation</strong> and it held — the score was not an artefact of one lucky split. Then I did the part people skip: I walked the feature set line by line asking “could this column know the answer before the model does?” Anything that encoded post-outcome state was a candidate for removal, because a feature that is only available *after* you know whether the account paid has no business predicting whether it will.'],
        ['What I actually show', 'On the site I do not present the raw number as a trophy. I present the <em>process</em>: 5-fold CV, an explicit leakage audit, and outcomes measured in money (Cost Per Recovery, Recovery Rate) rather than an offline metric that no collections manager can spend. A model is judged on rupees recovered, not on a decimal.'],
        ['The lesson', 'A defensible 0.86 with “I audited for leakage and here’s how” beats an indefensible 0.99 every time. The first sentence signals that you know where these models go wrong; the second invites an interviewer to find the leak live, in front of you. Curation of your own numbers is a seniority signal. Bragging about the highest one is a junior tell.']
      ]
    },
    rag: {
      title: 'Retrieval is 90% of RAG',
      meta: 'RAG · embeddings · 7 min read · JUN 2026',
      sections: [
        ['The tempting mistake', 'When people say “I built a RAG app,” they usually mean “I called an LLM with some context stuffed in the prompt.” The LLM gets the glory. But in my RAG teaching assistant — which answers questions over multilingual lecture transcripts — the model was never the hard part. <strong>Retrieval was.</strong> A strong LLM handed the wrong three chunks will confidently answer the wrong question.'],
        ['The pipeline', 'Whisper transcribes 90-minute lectures; the transcript is chunked small enough to embed precisely but large enough to stay coherent; each chunk is embedded and stored; a student’s question is embedded the same way; cosine similarity pulls the top-k; and only then does the LLM (Ollama’s llama3.2) generate an answer grounded strictly in those chunks. Every arrow before “generate” is retrieval. That is where the wins and losses live.'],
        ['The decision that mattered', 'The lectures are multilingual. A small English-only encoder would have quietly failed on exactly the queries that matter most. Choosing <strong>bge-m3</strong> — a strong multilingual retriever — over a lighter encoder was the single decision that made grounding actually work. No amount of prompt engineering downstream fixes a retriever that pulls the wrong language’s chunk.'],
        ['Cosine similarity is not the scary part', 'The math people are intimidated by is about ten lines of JavaScript: dot product over the product of norms, sort descending, take the top-k. The engineering that matters is upstream — chunk size, embedding choice, and being honest about where retrieval ends and generation begins.'],
        ['Honesty about boundaries', 'On the live “Ask My Work” module the retrieval UI is real and the generation step is explicitly stubbed for the static site — the production pipeline runs llama3.2 locally. Saying that out loud is not a weakness; it is the difference between a demo you trust and a demo you don’t. A system that tells you where its edges are is a system built by someone who knows they exist.']
      ]
    },
    dbscan: {
      title: 'Why DBSCAN beats k-means for demand',
      meta: 'clustering · unsupervised ML · 5 min read · MAY 2026',
      sections: [
        ['The wrong question', 'k-means opens with a question you cannot answer: “how many clusters?” For demand — where hot zones appear and dissolve through the day — pre-declaring “k = 3” is a guess dressed up as a parameter. Guess low and you merge two real zones; guess high and you split one across two ad budgets.'],
        ['What density gets you', 'DBSCAN never asks for a count. It clusters by <strong>density</strong> — wherever pings are packed tightly enough, that is a zone; wherever they are sparse, that is <strong>noise</strong>, greyed out and ignored. The number of zones is an <em>output</em>, not an input. For spiky, shifting demand that is exactly the right shape of answer.'],
        ['The one knob that counts', 'You trade the “k” knob for <strong>epsilon</strong>, the density radius — how close is “close.” It is not a free lunch, but it is the honest knob: epsilon has a defensible way to be chosen (the k-distance elbow), whereas “k” is usually chosen by vibes. The <strong>Demand Map</strong> module on this site lets you feel it — drop pings, drag epsilon, and watch zones form and dissolve with no cluster-count field anywhere.'],
        ['Why it matters to the business', 'The output is a budget split that follows real density — say 50 / 30 / 20 across the top three zones — instead of an even smear across a whole city. Spend concentrated where demand actually is. That is the entire point: the algorithm choice is not academic, it is where the ad rupees go.'],
        ['The takeaway', 'Pick the algorithm whose assumptions match the data, not the one you learned first. Demand has an unknown, changing number of zones and lots of empty space between them. That is a density problem. k-means assumes neither — so on this data it is the wrong tool, confidently applied.']
      ]
    }
  };

  function open(key) {
    const p = POSTS[key];
    if (!p) return;
    let html = `<div class="cs-hero">
        <div class="cs-eyebrow">WRITING</div>
        <h3 class="cs-title">${p.title}</h3>
        <div class="cs-tagline">${p.meta}</div>
      </div>
      <div class="cs-body">`;
    p.sections.forEach(([h, b]) => {
      html += `<section class="cs-block"><h4>${h}</h4><p>${b}</p></section>`;
    });
    html += `</div>`;
    content.innerHTML = html;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  }

  document.querySelectorAll('[data-post]').forEach(btn => {
    btn.addEventListener('click', (e) => { e.preventDefault(); open(btn.dataset.post); });
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(btn.dataset.post); }
    });
  });
})();
