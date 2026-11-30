# Devansh Srivastava: portfolio

Source of [dsrivastava.in](https://dsrivastava.in). A single-page site in plain **HTML, CSS and JavaScript**. No framework, no build step. Three themes (Console, Whitepaper, Terminal), nine full case studies, and a small simulation inside each one.

The site is written as a story first. Each project starts with the person it was for. Simulations live only inside case studies, are labelled when the data is made up, work with a keyboard, and stand still when the visitor prefers reduced motion.

## Structure

```
index.html            Markup and all page copy
404.html              Themed not-found page
resume.html           Print-optimised one-page resume (Print / Save as PDF)
css/
  tokens.css          Design tokens and the three theme palettes
  base.css            Reset, body, fonts
  layout.css          Header, hero (route graphic), marquee, section headers, dividers
  content.css         About, work cards, experience, clients process, leadership, skills, education, certificates, ask, contact
  wins.css            Wins carousel, grid, modal, placeholders, education showcase
  casestudy.css       Case-study modal and every simulation widget
  utilities.css       Toast, reveal on scroll, responsive rules, reduced motion
js/
  theme.js            Theme switch, saved in localStorage
  ui.js               Scroll progress, mobile nav, reveal, toast, count-up
  hero.js             Typewriter, cursor glow, route graphic
  fx.js               Glow cards, magnetic buttons, scroll-linked dividers, active nav link
  config.js           SITE_CONFIG: EmailJS switch and keys, contact links
  contact.js          Contact form handler (EmailJS, with LinkedIn/email fallback)
  ask.js              "Ask my work" preview (front end only, ASK_CONFIG.endpoint is empty)
  charts.js           Dependency-free SVG chart builders (window.CHARTS), theme-aware via CSS variables
  cases.js            Case-study content, one object per project (window.CASES)
  wins.js             All wins as data (window.WINS)
  wins-ui.js          Wins carousel, grid, modal and missing-image placeholders
  casestudy.js        Modal renderer, #case-<slug> deep links, focus trap
  sims/kit.js         Shared helpers for simulations
  sims/<slug>.js      One simulation per case study
  easter.js           Console greeting and Konami code
assets/wins/          Owner-supplied win and campus photos (exact names in docs/OWNER-TODO.md and assets/wins/README.txt)
assets/               Resume, certificates, screenshots, favicon, OG image
assets/thumbs/        16:9 project thumbnails (WebP, 1280x720), one per case study; they are also the case-study hero image
docs/planning/        Old briefs, conversations and the old resume PDF (kept in git, not deployed)
docs/design-references/  The two reference sites the visual style came from
```

Load order matters: scripts are plain globals. `ui.js` and `config.js` before `contact.js`, `cases.js` and `sims/kit.js` before `casestudy.js`. `wins.js` before `wins-ui.js`. CSS order: `tokens, base, layout, content, wins, casestudy, utilities`.

## Editing

- **Page copy:** edit `index.html` directly. Open questions for the owner are in `docs/OWNER-TODO.md`.
- **A case study:** edit its object in `js/cases.js`. The simulation is `js/sims/<slug>.js`.
- **Add a project:** add an object to `window.CASES` and its slug to `window.CASE_ORDER`, add `js/sims/<slug>.js` and its `<script>` tag, then add a card in the Work section with a `data-case="<slug>"` button.
- Open any case study from a link with `#case-<slug>`, for example `#case-debt`.

## Run locally

```bash
python3 -m http.server 8000
```

Open <http://localhost:8000>. There is no build step and no server code. With EmailJS off (the default) the contact form shows a friendly note with LinkedIn and email links.

## EmailJS setup in 5 minutes

The form sends mail straight from the browser through [EmailJS](https://www.emailjs.com). Until you switch it on, visitors get a LinkedIn and email fallback.

1. Create a free EmailJS account and add an **Email Service** (Gmail works). Copy the **Service ID**.
2. Create an **Email Template**. Set "To email" to your address and use exactly these variables:
   - `{{from_name}}` the sender's name
   - `{{reply_to}}` the sender's email (set it as the template's Reply-To)
   - `{{message}}` the message
   Copy the **Template ID**.
3. In **Account > General** copy the **Public Key**. It is meant for browsers, so it is safe to commit.
4. In EmailJS security settings, add `dsrivastava.in` (and `localhost` while testing) to the allowed domains.
5. Optional: add an Auto-Reply template for the sender.
6. Open `js/config.js`, paste the three values, and set `enabled: true`.

`.env.example` lists the same three names for reference only. A static site does not read environment variables. The SDK is loaded from jsDelivr only when `enabled` is true. If sending fails, the visitor sees a toast, a LinkedIn and email link, and LinkedIn opens in a new tab. The form also has a hidden honeypot field and a 30 second client-side rate limit.

## Resume

`resume.html` is the current resume. Open it and press **Print / Save as PDF**. The header icon links to it. The old PDF is in `docs/planning/resume-old.pdf` and is not deployed. For a direct download, drop your latest PDF as `assets/resume-latest.pdf` and link it. The phone number is deliberately not on the page.

## Deploy

Import the repo into Vercel (framework preset **Other**, no build command). Turn on Web Analytics in the project if you want the page-view counts. `docs/` and `.agents/` are excluded from the deploy by `.vercelignore`, so planning files are kept in git but not served.
