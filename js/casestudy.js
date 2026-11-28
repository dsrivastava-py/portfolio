/* ============================================================
   casestudy.js — In-page case-study deep-dives (modal).
   Triggered by [data-case] buttons on the flagship project cards.
   Structure per case: Problem → Data → Approach → Key decision
   & tradeoff → Result → What I'd do next.
   Content is honest: no fabricated accuracy numbers; the debt case
   leads on business outcome + pipeline, not a headline AUC.
   ============================================================ */
(function caseStudies() {
  const modal = document.getElementById('cs-modal');
  if (!modal) return;
  const content = document.getElementById('cs-content');
  const closeBtn = document.getElementById('cs-close');

  const CASES = {
    debt: {
      title: 'AI-Driven Debt Collection & Recovery Analytics',
      tagline: 'BFSI collections · Python · Random Forest · Power BI',
      img: 'assets/diagram-debt.svg',
      imgAlt: 'Debt-recovery pipeline: loan snapshots → DPD bucketing → roll-rate features → Random Forest scoring → prioritised calling → collections dashboard',
      sections: [
        ['The problem', 'Collections teams chase every overdue account with equal effort. That burns Cost Per Recovery on accounts that were never going to pay, and starves the ones that would have — if someone had called them first. The real question is not “who defaulted?” but “which accounts are worth an agent’s next hour?”'],
        ['The data', '60,000+ loan snapshots. The first job was structure, not modelling: segment accounts into Days-Past-Due (DPD) buckets and compute roll-rates — the rate at which accounts migrate from one bucket to the next. Roll-rate is the earliest honest signal of whether an account will cure or slide.'],
        ['The approach', 'A Random Forest scores recovery probability per account from DPD history, roll-rate, and account features. The score feeds a prioritised calling list, and the outcomes feed a Power BI collections dashboard tracking Cost Per Recovery and Recovery Rate across the lifecycle — so the model is judged on money recovered, not on an offline metric.'],
        ['The key decision', 'The decision threshold is a ₹-decision, not a default of 0.5. Because each call costs money and each recovery returns outstanding principal, the profit-maximising cut-off sits wherever expected net recovery peaks — which is almost never “call everyone.” That single reframe is what the interactive <strong>Collections Desk</strong> above lets you feel: drag the calling budget and watch net recovered rise, peak, then fall.'],
        ['Validation & honesty', 'The model was validated with 5-fold cross-validation. I deliberately audited the feature set for target leakage — any feature that quietly encodes the outcome (post-hoc status flags, recovered-amount fields) is dropped before training, because a collections model that looks perfect offline usually leaked. The Desk’s numbers are a seeded, illustrative distribution modelled on the project’s score profile — not live customer data.'],
        ['What I’d do next', 'Add an uplift model (who is persuadable, not just who will pay), a champion/challenger loop on the calling policy, and per-bucket recovery-cost calibration so the threshold self-tunes as the book ages.']
      ]
    },
    rag: {
      title: 'RAG-based AI Teaching Assistant',
      tagline: 'Retrieval-Augmented Generation · Whisper · bge-m3 · Ollama llama3.2',
      img: 'assets/diagram-rag.svg',
      imgAlt: 'RAG pipeline: multilingual lecture audio → Whisper transcription → chunking → bge-m3 embeddings → vector store → top-k retrieval → llama3.2 grounded answer',
      sections: [
        ['The problem', 'A 90-minute multilingual lecture is unsearchable. A student who wants one explanation re-watches the whole thing. The knowledge exists; it just isn’t retrievable.'],
        ['The data', 'Raw lecture audio in multiple languages. Whisper transcribes it; the transcript is chunked into passages small enough to embed precisely but large enough to stay coherent.'],
        ['The approach', 'Each chunk is embedded with <strong>bge-m3</strong> (strong multilingual retrieval) into a vector store. A student’s question is embedded the same way; cosine similarity pulls the top-k chunks; <strong>Ollama’s llama3.2</strong> generates an answer grounded strictly in those retrieved chunks — so it cites the lecture instead of hallucinating.'],
        ['The key decision', 'Retrieval quality is the whole game — a weak retriever makes even a strong LLM guess. Choosing bge-m3 over a smaller English-only encoder was the decision that made multilingual grounding actually work. The <strong>Ask My Work</strong> module above previews this exact retrieval UI (its backend is being wired now).'],
        ['The result', 'Ask a question, get a grounded answer with the source passages — no re-watching. The pattern generalises: swap the corpus and the same pipeline answers over any document set.'],
        ['What I’d do next', 'Add reranking over the top-k, streamed token output, and an eval harness that scores answer-groundedness against the retrieved chunks so regressions are caught automatically.']
      ]
    },
    demand: {
      title: 'Dynamic Demand Heatmap & Ad Optimization',
      tagline: 'DBSCAN · LangChain · Hugging Face · Streamlit · Folium',
      img: 'assets/diagram-demand.svg',
      imgAlt: 'Demand pipeline: live location pings → DBSCAN density clustering → hot-zone detection → LLM targeting rules → Streamlit/Folium dashboard → DSP-ready export',
      sections: [
        ['The problem', 'Ad spend gets sprayed across a whole city when demand is actually spiking in four specific blocks right now. Spraying wastes budget on cold area; the money should follow the density.'],
        ['The data', 'Live location “demand pings.” The number of real demand zones is unknown up front and changes through the day — so you cannot pre-declare “k = 3 clusters.”'],
        ['The approach', 'DBSCAN clusters by density, not by a fixed cluster count — it finds however many hot zones exist and labels the sparse in-between as noise. LangChain + Hugging Face translate each zone into hyper-local targeting rules, shipped as a Streamlit dashboard with Folium heatmaps and a DSP-ready export.'],
        ['The key decision', 'DBSCAN over k-means, precisely because demand is spiky and its zone-count is unknown. The <strong>Demand Map</strong> module above lets you feel this: drop pings, drag epsilon (the density radius), and watch zones form and dissolve — no “number of clusters” knob anywhere.'],
        ['The result', 'A budget split that follows real density (e.g. 50 / 30 / 20 across the top three zones) instead of an even smear across the map — spend concentrated where demand actually is.'],
        ['What I’d do next', 'Add a k-distance elbow picker to choose epsilon defensibly, a time-animation of zones over the day, and a spend-simulator that projects reach per rupee for each split.']
      ]
    }
  };

  function open(key) {
    const c = CASES[key];
    if (!c) return;
    let html = `<div class="cs-hero">
        <div class="cs-eyebrow">CASE STUDY</div>
        <h3 class="cs-title">${c.title}</h3>
        <div class="cs-tagline">${c.tagline}</div>
      </div>
      <figure class="cs-figure">
        <img src="${c.img}" alt="${c.imgAlt}" loading="lazy" width="880" height="360">
        <figcaption>Architecture — generated schematic. Swap for a real dashboard export any time.</figcaption>
      </figure>
      <div class="cs-body">`;
    c.sections.forEach(([h, b]) => {
      html += `<section class="cs-block"><h4>${h}</h4><p>${b}</p></section>`;
    });
    html += `</div>`;
    content.innerHTML = html;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function close() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    content.scrollTop = 0;
  }

  document.querySelectorAll('[data-case]').forEach(btn => {
    btn.addEventListener('click', (e) => { e.preventDefault(); open(btn.dataset.case); });
  });
  closeBtn.addEventListener('click', close);
  modal.addEventListener('click', (e) => { if (e.target === modal || e.target.classList.contains('cs-backdrop')) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('open')) close(); });
})();
