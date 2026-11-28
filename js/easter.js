/* ============================================================
   easter.js — Two tasteful bits of playful register (report §7):
   1. A styled devtools console greeting for anyone who opens the
      source — a portfolio should reward the curious.
   2. A Konami-code theme unlock: ↑ ↑ ↓ ↓ ← → ← → B A flips to the
      Terminal theme with a toast. Uses the global setTheme() from
      theme.js and showToast() from ui.js.
   Both are gated to do nothing harmful and never block the page.
   ============================================================ */
(function easterEggs() {

  /* ---- 1. Console greeting ---- */
  try {
    var accent = 'color:#7dd3a8;font-family:monospace;font-size:13px';
    var muted  = 'color:#8a8f98;font-family:monospace;font-size:12px';
    console.log('%c/devansh', 'color:#7dd3a8;font-family:monospace;font-size:22px;font-weight:700');
    console.log('%cYou opened the source. Respect — that’s the right instinct.', accent);
    console.log('%cEverything here is hand-written: no Tailwind runtime, no Font Awesome, inline SVG sprite, seeded (not random) demos.', muted);
    console.log('%cIf you’re reading this because you’re hiring: devansh.kmc@gmail.com · linkedin.com/in/connectwithdevansh', muted);
    console.log('%cP.S. try ↑ ↑ ↓ ↓ ← → ← → B A', 'color:#e0b341;font-family:monospace;font-size:12px');
  } catch (e) { /* console unavailable — ignore */ }

  /* ---- 2. Konami-code theme unlock ---- */
  var SEQ = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
  var pos = 0;
  document.addEventListener('keydown', function (e) {
    var key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    pos = (key === SEQ[pos]) ? pos + 1 : (key === SEQ[0] ? 1 : 0);
    if (pos === SEQ.length) {
      pos = 0;
      try { if (typeof setTheme === 'function') setTheme('terminal'); } catch (err) {}
      if (typeof showToast === 'function') showToast('▚ terminal mode unlocked — you know the code');
      try { console.log('%c▚ cheat accepted — welcome to terminal mode', 'color:#7dd3a8;font-family:monospace'); } catch (err) {}
    }
  });
})();
