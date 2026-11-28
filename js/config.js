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
    sdkUrl: 'https://cdn.jsdelivr.net/npm/@emailjs/browser@4.4.1/dist/email.min.js',
    sdkIntegrity: 'sha384-SALc35EccAf6RzGw4iNsyj7kTPr33K7RoGzYu+7heZhT8s0GZouafRiCg1qy44AS'  // must match sdkUrl; recompute if you change the version
  },
  email: 'devansh.kmc@gmail.com',
  linkedin: 'https://linkedin.com/in/connectwithdevansh',
  github: 'https://github.com/dsrivastava-py',
  fallbackToLinkedIn: true,               // when EmailJS is off or fails, open LinkedIn
  minSecondsBetweenSends: 30              // client-side rate limit
};
