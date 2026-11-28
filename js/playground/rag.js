/* ============================================================
   playground/rag.js — Module B "Ask My Work" (front-end preview)
   A retrieval UI over a small corpus of Devansh's own project
   write-ups. Ask a question; it surfaces the most relevant chunks
   and a stubbed answer.

   HONEST SCOPE: this is the FRONT-END only. Today it ranks by
   lightweight keyword overlap and the answer is stubbed. The real
   pipeline (bge-m3 embeddings + cosine retrieval + Ollama llama3.2
   generation) is being wired to a backend and will drop in behind
   this exact UI — no visual change. Labeled as such in the module.
   ============================================================ */
function askMyWork() {
  const form = document.getElementById('rag-form');
  if (!form) return;
  const input = document.getElementById('rag-q');
  const results = document.getElementById('rag-results');

  // corpus = Devansh's real project write-ups, chunked
  const CORPUS = [
    { src: 'Debt Collection & Recovery Analytics', text: "Structured 60,000+ loan snapshots with DPD-bucket segmentation and roll-rate analysis, then scored recovery probability with a Random Forest so agents work the accounts most likely to pay before a single call goes out. Cost Per Recovery and Recovery Rate tracked across the lifecycle." },
    { src: 'Demand Heatmap & Ad Optimization', text: "Real-time DBSCAN clustering over live location data finds high-velocity demand zones; LangChain + Hugging Face turn those zones into hyper-local ad-targeting rules, shipped as a Streamlit dashboard with Folium heatmaps and DSP-ready exports." },
    { src: 'RAG Teaching Assistant', text: "End-to-end Retrieval-Augmented Generation over multilingual lecture transcripts. Whisper transcribes, bge-m3 embeds context into a vector store, and Ollama's llama3.2 generates grounded answers so students never re-watch a 90-minute lecture to find one explanation." },
    { src: 'Face Detection & Attendance', text: "Real-time YOLOv8n + OpenCV detection with facenet-pytorch embeddings and a CentroidTracker for multi-face tracking. A non-blocking tkinter dialog lets a new person self-register live, mid-stream, without freezing the camera feed." },
    { src: 'Credit Default Prediction', text: "Credit-risk classification on borrower features — feature engineering, class-imbalance handling, and model evaluation with ROC-AUC and precision/recall to flag likely defaulters." },
    { src: 'Retail Sales Forecast', text: "Demand forecasting with an automated ETL front-end and a scikit-learn pipeline; evaluated on held-out periods to keep the forecast honest for inventory and capacity planning." },
    { src: 'Experience — Deccan AI', text: "AI Data Consultant building post-training data pipelines for frontier LLM labs: evaluated model and agentic outputs against benchmarks, caught 15+ bias patterns, and ran 10,000+ sample annotation inside an ISO27001 & SOC2 framework." }
  ];

  const STOP = new Set('the a an of to in on for and or is are was with which that this it from by as at into over your you who what how does do can i my me we our them their they be model models built build using use used run runs ran'.split(' '));
  const tok = s => s.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(w => w.length > 2 && !STOP.has(w));

  function retrieve(query) {
    const q = tok(query);
    if (!q.length) return [];
    return CORPUS.map(c => {
      const words = tok(c.text + ' ' + c.src);
      let hits = 0;
      q.forEach(w => { if (words.some(x => x === w || x.startsWith(w) || w.startsWith(x))) hits++; });
      // bounded pseudo-similarity for display (keyword overlap, honestly labeled)
      const sim = hits === 0 ? 0 : Math.min(0.94, 0.42 + 0.5 * (hits / q.length));
      return { ...c, sim };
    }).filter(r => r.sim > 0).sort((a, b) => b.sim - a.sim).slice(0, 3);
  }

  function highlight(text, query) {
    const q = tok(query);
    let out = text;
    q.forEach(w => {
      out = out.replace(new RegExp('\\b(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\w*)', 'gi'), '<mark>$1</mark>');
    });
    return out;
  }

  function run(query) {
    const hits = retrieve(query);
    if (!hits.length) {
      results.innerHTML = `<div class="rag-empty">No matching chunk. Try “credit risk”, “RAG”, or “demand zones”.</div>`;
      return;
    }
    let html = `<div class="rag-answer"><span class="rag-tag">stubbed answer</span>Based on the top ${hits.length} retrieved chunk${hits.length > 1 ? 's' : ''}, the most relevant work is <strong>${hits[0].src}</strong>. <span class="rag-note">— generation is stubbed in this static preview; the live pipeline answers from these chunks with llama3.2.</span></div>`;
    html += `<div class="rag-chunks-label">retrieved · ranked by relevance</div>`;
    hits.forEach(h => {
      html += `<div class="rag-chunk">
        <div class="rag-chunk-head"><span class="rag-src">${h.src}</span><span class="rag-sim">sim ${h.sim.toFixed(2)}</span></div>
        <div class="rag-chunk-text">${highlight(h.text, query)}</div>
      </div>`;
    });
    results.innerHTML = html;
  }

  form.addEventListener('submit', (e) => { e.preventDefault(); if (input.value.trim()) run(input.value.trim()); });
  document.querySelectorAll('#mod-rag .rag-chip').forEach(chip => {
    chip.addEventListener('click', () => { input.value = chip.dataset.q; run(chip.dataset.q); });
  });

  // seed with one example so the module isn't empty on load
  run('Who has done credit risk and RAG work?');
}
window.whenVisible(document.getElementById('mod-rag'), askMyWork);
