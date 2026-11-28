/* ============================================================
   contact.js - Contact form submit handler.
   POSTs to the Vercel serverless function /api/contact, which
   emails Devansh (Resend). If the API is unreachable or not yet
   configured, it falls back to opening LinkedIn - so the form is
   never a dead end. Depends on global showToast() from ui.js.
   ============================================================ */
(function contactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const submit = document.getElementById('cf-submit');
  const LINKEDIN = 'https://linkedin.com/in/connectwithdevansh';

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    if (!name || !email || !message) { showToast('Fill in name, email and message'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showToast('That email looks off'); return; }

    const original = submit.innerHTML;
    submit.disabled = true;
    submit.innerHTML = 'Sending…';
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message })
      });
      if (!res.ok) throw new Error('bad-status');
      showToast('Message sent ✓ - I’ll get back to you');
      form.reset();
    } catch (err) {
      // graceful fallback → LinkedIn (per spec) so the visitor is never stuck
      showToast('Server unavailable - opening LinkedIn');
      window.open(LINKEDIN, '_blank', 'noopener');
    } finally {
      submit.disabled = false;
      submit.innerHTML = original;
    }
  });
})();
