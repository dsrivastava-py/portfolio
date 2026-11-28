/* ============================================================
   contact.js - Contact form handler.
   If SITE_CONFIG.emailjs.enabled is true, loads the EmailJS SDK
   from jsDelivr and sends {from_name, reply_to, message}. If it is
   off or fails, shows a friendly toast and points the visitor to
   LinkedIn and email, so the form is never a dead end.
   Needs: js/config.js (SITE_CONFIG) and ui.js (showToast).
   ============================================================ */
(function contactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const submit = document.getElementById('cf-submit');
  const cfg = window.SITE_CONFIG || {};
  const ejs = cfg.emailjs || {};
  const LINKEDIN = cfg.linkedin || 'https://linkedin.com/in/connectwithdevansh';
  const EMAIL = cfg.email || 'devansh.kmc@gmail.com';
  const GAP_MS = (cfg.minSecondsBetweenSends || 30) * 1000;
  const toast = (m) => { if (typeof showToast === 'function') showToast(m); };
  let lastSent = 0;
  let sdkPromise = null;

  function loadSdk() {
    if (window.emailjs) return Promise.resolve(window.emailjs);
    if (!sdkPromise) {
      sdkPromise = new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = ejs.sdkUrl || 'https://cdn.jsdelivr.net/npm/@emailjs/browser@4.4.1/dist/email.min.js';
        if (ejs.sdkIntegrity) { s.integrity = ejs.sdkIntegrity; s.crossOrigin = 'anonymous'; }
        s.async = true;
        s.onload = () => (window.emailjs ? resolve(window.emailjs) : reject(new Error('sdk-missing')));
        s.onerror = () => reject(new Error('sdk-load'));
        document.head.appendChild(s);
      });
    }
    return sdkPromise;
  }

  function showFallback(text) {
    let box = document.getElementById('cf-fallback');
    if (!box) {
      box = document.createElement('p');
      box.id = 'cf-fallback';
      box.className = 'cf-fallback';
      box.setAttribute('role', 'status');
      form.appendChild(box);
    }
    box.textContent = '';
    box.append(text + ' You can reach me on ');
    const li = document.createElement('a');
    li.href = LINKEDIN; li.target = '_blank'; li.rel = 'noopener'; li.textContent = 'LinkedIn';
    const em = document.createElement('a');
    em.href = 'mailto:' + EMAIL; em.textContent = EMAIL;
    box.append(li, ' or at ', em, '.');
  }

  function clearFallback() {
    const box = document.getElementById('cf-fallback');
    if (box) box.remove();
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    const trap = form.website ? form.website.value.trim() : '';

    if (trap) {
      // Autofill can fill the hidden field for a real person, so never reset the form or
      // drop the message. Nothing is sent; point to the direct routes instead.
      showFallback('This message was not sent because a hidden field was filled in (browser autofill can do that). Your text is still in the form.');
      return;
    }
    if (!name || !email || !message) { toast('Fill in name, email and message'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { toast('That email looks off'); return; }
    if (message.length > 4000) { toast('That message is a bit long. Keep it under 4000 characters'); return; }
    if (Date.now() - lastSent < GAP_MS) { toast('Message already sent. Give it a few seconds'); return; }

    clearFallback();
    const original = submit.innerHTML;
    submit.disabled = true;
    submit.textContent = 'Sending...';
    try {
      if (!ejs.enabled) throw new Error('disabled');
      const sdk = await loadSdk();
      await sdk.send(
        ejs.serviceId,
        ejs.templateId,
        { from_name: name, reply_to: email, message: message },
        { publicKey: ejs.publicKey }
      );
      lastSent = Date.now();
      toast('Message sent. I will get back to you');
      form.reset();
    } catch (err) {
      if (ejs.enabled) toast('The form hit a snag. Please use LinkedIn or email instead');
      else toast('The form is not switched on yet. LinkedIn or email works right now');
      showFallback(ejs.enabled ? 'Your message was not sent.' : 'This form is not live yet.');
      if (cfg.fallbackToLinkedIn && ejs.enabled) window.open(LINKEDIN, '_blank', 'noopener');
    } finally {
      submit.disabled = false;
      submit.innerHTML = original;
    }
  });
})();
