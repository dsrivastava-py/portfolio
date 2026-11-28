/* ============================================================
   config.js - Site settings you may want to change.
   Loaded before contact.js. Placeholders only: the EmailJS public
   key is designed to be exposed in the browser, but keep this file
   free of anything else secret. See README, "EmailJS setup".
   ============================================================ */
window.SITE_CONFIG = {
  emailjs: {
    enabled: false,                       // flip to true after filling the three values below
    publicKey: 'YOUR_EMAILJS_PUBLIC_KEY',
    serviceId: 'YOUR_SERVICE_ID',
    templateId: 'YOUR_TEMPLATE_ID',
    sdkUrl: 'https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js'
  },
  email: 'devansh.kmc@gmail.com',
  linkedin: 'https://linkedin.com/in/connectwithdevansh',
  github: 'https://github.com/dsrivastava-py',
  fallbackToLinkedIn: true,               // when EmailJS is off or fails, open LinkedIn
  minSecondsBetweenSends: 30              // client-side rate limit
};
