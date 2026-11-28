# Devansh Srivastava: portfolio

Source of [dsrivastava.in](https://dsrivastava.in). A single-page site in plain **HTML, CSS and JavaScript**. No framework, no build step. Three themes (Console, Whitepaper, Terminal), nine full case studies, and a small simulation inside each one.

The site is written as a story first. Each project starts with the person it was for. Simulations live only inside case studies, are labelled when the data is made up, work with a keyboard, and stand still when the visitor prefers reduced motion.

## Structure

```
index.html            Markup and all page copy
404.html              Themed not-found page
api/contact.js        Vercel function, emails via Resend (fallback for the form)
css/
  tokens.css          Design tokens and the three theme palettes
  base.css            Reset, body, fonts
  layout.css          Header, hero (route graphic), marquee, section headers, dividers
  content.css         About, work cards, experience, leadership, skills, education, certificates, notes, ask, contact
  casestudy.css       Case-study modal and every simulation widget
  utilities.css       Toast, reveal on scroll, responsive rules, reduced motion
js/
  theme.js            Theme switch, saved in localStorage
  ui.js               Scroll progress, mobile nav, reveal, toast, count-up
  hero.js             Typewriter, cursor glow, route graphic
  fx.js               Glow cards, magnetic buttons, scroll-linked dividers, active nav link
  contact.js          Contact form handler
  ask.js              "Ask my work" preview (front end only, ASK_CONFIG.endpoint is empty)
  cases.js            Case-study content, one object per project (window.CASES)
  casestudy.js        Modal renderer, #case-<slug> deep links, focus trap
  sims/kit.js         Shared helpers for simulations
  sims/<slug>.js      One simulation per case study
  easter.js           Console greeting and Konami code
assets/               Resume, certificates, diagrams, screenshots, favicon, OG image
docs/planning/        Old briefs and conversations (not part of the site, noindexed)
docs/design-references/  The two reference sites the visual style came from
```

Load order matters: scripts are plain globals. `ui.js` before `contact.js`, `cases.js` and `sims/kit.js` before `casestudy.js`. CSS order: `tokens, base, layout, content, casestudy, utilities`.

## Editing

- **Page copy:** edit `index.html` directly. Search for `TODO(user)` to find things only the owner can confirm.
- **A case study:** edit its object in `js/cases.js`. The simulation is `js/sims/<slug>.js`.
- **Add a project:** add an object to `window.CASES` and its slug to `window.CASE_ORDER`, add `js/sims/<slug>.js` and its `<script>` tag, then add a card in the Work section with a `data-case="<slug>"` button.
- Open any case study from a link with `#case-<slug>`, for example `#case-debt`.

## Run locally

```bash
python3 -m http.server 8000
```

The contact function runs only on Vercel (`npm i -g vercel`, then `vercel dev`).

## Deploy

Import the repo into Vercel (framework preset **Other**, no build command). Set `RESEND_API_KEY` if you want the Resend fallback for the form (see `.env.example`). Turn on Web Analytics in the project if you want the page-view counts. `docs/` is disallowed in `robots.txt` and served with `noindex`.
