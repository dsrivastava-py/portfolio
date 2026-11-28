/* ============================================================
   ask.js - "Ask my work": a front end only, on purpose.
   The backend is not built yet. Until ASK_CONFIG.endpoint is set, the
   box says so plainly and never invents an answer.
   To wire it later: set `endpoint` to a URL that accepts
   POST { question } and returns { answer }.
   ============================================================ */
(function ask() {
  const ASK_CONFIG = {
    endpoint: '' // example: '/api/ask'
  };
  const form = document.getElementById('ask-form');
  if (!form) return;
  const input = document.getElementById('ask-q');
  const status = document.getElementById('ask-status');

  async function submit(q) {
    if (!q) { status.textContent = 'Type a question first.'; return; }
    if (!ASK_CONFIG.endpoint) {
      status.textContent = 'This is a preview. The answering part is not built yet, so I will not make one up. For now, read the case studies above or write to me from the contact form.';
      return;
    }
    status.textContent = 'Thinking...';
    try {
      const res = await fetch(ASK_CONFIG.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ question: q }) });
      if (!res.ok) throw new Error('bad-status');
      const data = await res.json();
      status.textContent = String(data.answer || 'No answer came back.');
    } catch (e) {
      status.textContent = 'Could not reach the answering service. Please try again later.';
    }
  }
  form.addEventListener('submit', (e) => { e.preventDefault(); submit(input.value.trim()); });
  document.querySelectorAll('.ask-chips [data-q]').forEach((b) => {
    b.addEventListener('click', () => { input.value = b.getAttribute('data-q'); submit(input.value); });
  });
})();
