# Devansh Srivastava — Portfolio

A single-page, vanilla **HTML + CSS + JS** portfolio for an AI Data Consultant /
ML practitioner. Dark editorial-serif aesthetic, three switchable themes
(Console / Whitepaper / Terminal), and an interactive "Data Playground" you can
actually operate.

No framework, no build step. One tiny serverless function powers the contact
form on Vercel; everything else is static. Icons are an inline SVG sprite (no
Font Awesome); only Google Fonts load from a CDN, non-render-blocking.

> **Provenance:** originally a single ~1,670-line `index.html`, split into the
> tree below, then rebuilt through **Phases 0–4** of
> **[`GOD_LEVEL_ANALYSIS_REPORT.md`](./GOD_LEVEL_ANALYSIS_REPORT.md)** — the
> project's source of truth. Every interactive element is now honest, real, and
> useful; no fabricated metrics. Phase 4 added the Writing section, verifiable
> certificate links, a themed 404 page, playful easter eggs, and privacy-friendly
> analytics.

## Project structure

```
PORTFOLIO/
├── index.html                 # Markup — links the CSS + JS below
├── api/
│   └── contact.js             # Vercel serverless fn — emails on contact submit (Resend)
├── css/
│   ├── tokens.css             # Design tokens + the 3 theme palettes
│   ├── base.css               # Reset, <body>, font-family helpers
│   ├── layout.css             # Header/nav, hero, marquee, section headers
│   ├── content.css            # About…Footer + project media, case-study modal, contact form
│   ├── playground.css         # Collections Desk, Ask My Work, Demand Map, Cascade
│   └── utilities.css          # Toast, reveal, reduced-motion, responsive
├── js/
│   ├── theme.js               # 3-way theme switch + localStorage + aria-pressed
│   ├── ui.js                  # Scroll progress, mobile nav, reveal, toast, smooth-scroll
│   ├── hero.js                # Ambient hero regression animation
│   ├── contact.js             # Contact form → /api/contact, LinkedIn fallback
│   ├── casestudy.js           # In-page case-study modals (debt / rag / demand)
│   ├── writing.js             # In-page technical posts (reuses the modal)
│   ├── easter.js              # Console greeting + Konami-code theme unlock
│   └── playground/
│       ├── collections.js     # Module A — cost-sensitive ₹ decision simulator (seeded)
│       ├── rag.js             # Module B — "Ask My Work" retrieval preview (front-end)
│       ├── demandmap.js       # Module C — live in-browser DBSCAN
│       └── cascade.js         # DPD-bucket narrative step-reveal
├── 404.html                   # Themed not-found page (Vercel serves automatically)
├── assets/                    # resume.pdf, certificate files, SVG diagrams, favicon, og-image
├── design-references/         # AXIOMA + /dev/log reference sites (DNA sources)
├── vercel.json                # cleanUrls + cache/security headers
├── robots.txt · sitemap.xml   # SEO
├── .env.example               # Contact-form env vars (Resend)
├── master_prompt.md           # Original build brief
└── GOD_LEVEL_ANALYSIS_REPORT.md
```

## The Playground (rebuilt)

Five shallow widgets → **three deep, honest proofs + one narrative**:

| Module | What it proves |
|---|---|
| **The Collections Desk** | Cost-sensitive judgment. Drag a calling budget; net recovery (in ₹) rises, peaks, falls. The optimum is marked. Data is a **seeded, illustrative** distribution modeled on the real project — labeled as such, never live customer data. |
| **Ask My Work** | Retrieval UI over real project write-ups. *Front-end preview* — ranks by keyword overlap, answer stubbed; the bge-m3 + llama3.2 backend drops in behind the same UI. |
| **The Demand Map** | Real **DBSCAN** running in-browser on points you place. Tune epsilon, watch zones form — the same algorithm as the demand-heatmap project. |
| **The Cascade** | Honest narrative of the DPD-bucket collections pipeline. |

## Contact form

`js/contact.js` POSTs to `api/contact.js`, which emails via **Resend**. Until
`RESEND_API_KEY` is set the API returns 503 and the front-end gracefully opens
LinkedIn — so the form is never a dead end. See `.env.example`.

## Run locally

Static parts work by opening `index.html` directly, or serve it:

```bash
python -m http.server 8000     # or: npx serve .
```

The `/api/contact` function only runs under Vercel. To test it locally:

```bash
npm i -g vercel
vercel dev
```

## Deploy (Vercel)

1. Import the repo into Vercel — no build command, framework preset **Other**.
2. Add env var `RESEND_API_KEY` (get one free at resend.com). Optional:
   `CONTACT_TO`, `CONTACT_FROM`. See `.env.example`.
3. Deploy. Update the domain in `index.html` (canonical + OG `og:url`/`og:image`),
   `robots.txt`, and `sitemap.xml` if you use a custom domain.
4. **Enable Web Analytics** in the Vercel project (Analytics tab → Enable). The
   `/_vercel/insights/script.js` tag is already in `index.html` + `404.html`; it
   only records data once analytics is switched on. Privacy-friendly, no cookies.

## Load order (important)

Plain global `<script>`s, not ES modules. `ui.js` defines `showToast()` and must
load before `contact.js`. CSS cascade: `tokens → base → layout → content →
playground → utilities` (utilities last so its media queries win).

## Editing content

All copy lives in `index.html`. Playground module data sits at the top of each
`js/playground/*.js`; case-study text is in `js/casestudy.js`; the retrieval
corpus is in `js/playground/rag.js`.
