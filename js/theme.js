/* ============================================================
   theme.js — Three-way theme switch (Console / Whitepaper /
   Terminal) with localStorage persistence and the brief
   .theme-anim colour-transition flash.
   Extracted verbatim from index.html.
   ============================================================ */

/* ============ THEME SWITCH ============ */
const themeBtns = document.querySelectorAll('.theme-btn');
const root = document.documentElement;
const savedTheme = (typeof localStorage !== 'undefined' && localStorage.getItem('ds-theme')) || 'console';
setTheme(savedTheme);

function setTheme(theme) {
  root.setAttribute('data-theme', theme);
  themeBtns.forEach(b => {
    const on = b.dataset.theme === theme;
    b.classList.toggle('active', on);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
  try { localStorage.setItem('ds-theme', theme); } catch(e) {}
  // brief transition flash
  document.body.classList.add('theme-anim');
  setTimeout(() => document.body.classList.remove('theme-anim'), 300);
}
themeBtns.forEach(btn => btn.addEventListener('click', () => setTheme(btn.dataset.theme)));
