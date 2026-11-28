/* ============================================================
   api/contact.js — Vercel serverless function.
   Emails Devansh on each contact-form submit via Resend's REST
   API. No npm dependency — uses the global fetch on Vercel's
   Node runtime.

   Setup (2 minutes):
     1. Create an API key at https://resend.com  → API Keys
     2. Vercel → Project → Settings → Environment Variables:
          RESEND_API_KEY = re_xxx        (required)
          CONTACT_TO     = your@email     (optional, defaults below)
          CONTACT_FROM   = Name <addr>    (optional; default uses
                           Resend's shared onboarding sender, which
                           can email the account owner with no domain)
     3. Redeploy.

   Until the key is set the function returns 503 and the front-end
   falls back to opening LinkedIn — so the form is never a dead end.
   ============================================================ */
module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'method_not_allowed' });
  }
  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const name = String(body.name || '').trim().slice(0, 120);
    const email = String(body.email || '').trim().slice(0, 160);
    const message = String(body.message || '').trim().slice(0, 5000);

    if (!name || !email || !message) return res.status(400).json({ error: 'missing_fields' });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: 'bad_email' });

    const key = process.env.RESEND_API_KEY;
    if (!key) return res.status(503).json({ error: 'email_not_configured' });

    const to = process.env.CONTACT_TO || 'devansh.kmc@gmail.com';
    const from = process.env.CONTACT_FROM || 'Portfolio <onboarding@resend.dev>';
    const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to,
        reply_to: email,
        subject: `Portfolio contact — ${name}`,
        html: `<p><strong>From:</strong> ${esc(name)} &lt;${esc(email)}&gt;</p><p style="white-space:pre-wrap;">${esc(message)}</p>`,
        text: `From: ${name} <${email}>\n\n${message}`
      })
    });

    if (!r.ok) {
      const detail = await r.text().catch(() => '');
      return res.status(502).json({ error: 'send_failed', detail: detail.slice(0, 200) });
    }
    return res.status(200).json({ ok: true });
  } catch (e) {
    return res.status(500).json({ error: 'server_error' });
  }
};
