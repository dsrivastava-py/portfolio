/* ============================================================
   playground/cascade.js — "The Cascade" (narrative)
   Click-to-reveal DPD-bucket escalation. Honest storytelling
   about a real collections pipeline — not a fake demo.
   (The dead IntersectionObserver stub from the old build is gone.)
   ============================================================ */
function cascade() {
  const steps = document.querySelectorAll('#cascade-steps .cascade-step');
  const cta = document.getElementById('cascade-next');
  if (!steps.length) return;

  steps.forEach((s, i) => {
    s.classList.toggle('revealed', i === 0);
    // a11y: expose each step as a real, keyboard-operable button
    s.setAttribute('role', 'button');
    s.setAttribute('tabindex', '0');
    s.setAttribute('aria-expanded', i === 0 ? 'true' : 'false');
  });

  function flash(s) { s.classList.add('flash'); setTimeout(() => s.classList.remove('flash'), 600); }

  function reveal(s) {
    const wasNew = !s.classList.contains('revealed');
    s.classList.add('revealed');
    s.setAttribute('aria-expanded', 'true');
    flash(s);
    if (!wasNew || !cta) return;
    const revealed = Array.from(steps).filter(x => x.classList.contains('revealed')).length;
    if (revealed === steps.length) {
      cta.innerHTML = 'Pipeline complete. <svg class="icon"><use href="#i-check"/></svg>';
      cta.classList.add('disabled');
    } else {
      cta.innerHTML = `Click step ${revealed + 1} to continue <svg class="icon"><use href="#i-arrow-down"/></svg>`;
    }
  }

  steps.forEach((s) => {
    s.addEventListener('click', () => reveal(s));
    s.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); reveal(s); }
    });
  });
}
window.whenVisible(document.getElementById('mod-cascade'), cascade);
