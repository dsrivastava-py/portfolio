# MASTER BUILD PROMPT — Devansh Srivastava Portfolio Website

> Paste this entire document into Claude Code / Cursor / v0 / Lovable / any AI website builder as a single prompt. It contains the full design system, every section's exact copy, every project's real data, and the interaction spec. Nothing needs to be attached separately — resume, GitHub project data, and reference-site DNA are all baked in below.

---

## 0. THE BRIEF

Build a single-page (with sub-routed deep sections) portfolio website for **Devansh Srivastava** — AI & Data Engineer / ML practitioner / Business Data Analyst / B.Com student at Kirori Mal College, Delhi University.

This is not a generic "hire me" template. The person is a numbers guy who builds analytical systems for a living — debt-recovery models, demand heatmaps, RAG pipelines, attendance systems with computer vision. **The site itself has to prove that**, the way a mathematician's site proves math literacy by letting you drag a triangle, and a programmer's site proves code literacy by switching color themes like a terminal. Devansh's site proves data literacy by letting visitors **touch live models, sliders, thresholds, and a terminal** — not just read about them.

Visual and structural DNA is inherited from two reference sites (full specs in Section 2):
1. **AXIOMA** — a "living mathematics" site: dark, editorial-serif headlines, numbered sections (`01 — PLAYGROUND`), drag-a-vertex triangle, polynomial slider plot, 5-question instant-feedback quiz, step-by-step solution reveal.
2. **/dev/log** — a programmer's notebook site: 3 switchable themes (dark/light/cyber-terminal), monospace stat counters, code-block snippets with syntax-token coloring, archive list, terminal-style footer command.

Devansh's site = AXIOMA's "drag it and watch the math update" interactivity + /dev/log's "3-theme terminal aesthetic" + content that is 100% his real resume and real GitHub projects, rewritten in his actual voice (blunt, numbers-first, zero corporate fluff — full voice rules in Section 5).

---

## 1. TECH STACK (mirror the references exactly — don't over-engineer)

Both reference sites are **single-file vanilla HTML + CSS + JS**, with Tailwind loaded via CDN for utility classes and hand-written CSS for the custom design tokens, SVG, and animation. Build it the same way:

- `index.html` — semantic structure
- Tailwind CDN (`https://cdn.tailwindcss.com`) for layout utilities
- One `<style>` block (or separate `styles.css`) for CSS custom properties, theme variants, custom components, and keyframe animations
- Vanilla JS (no framework) for: theme switching, drag interactions, slider math, scroll reveals, typing animation, quiz logic
- Google Fonts: `Space Grotesk`, `Fraunces` (with `font-variation-settings: 'opsz' 144` for the big serif display moments), `JetBrains Mono`
- Font Awesome (CDN) for icons, matching /dev/log's icon usage
- No build step, no React, no backend — this is a static site deployable on GitHub Pages / Vercel / Netlify in one push
- All SVG graphics (triangle, plot curves, ROC curve, confusion matrix) hand-built with inline SVG + JS-driven path updates, exactly like AXIOMA's `#triangleSVG` / `#plotSVG` pattern

---

## 2. DESIGN SYSTEM

### 2.1 Three Themes (toggle in the header, like /dev/log's `data-theme` switcher)

Devansh's domain is finance + ML + code — so the three themes map to those three identities instead of generic dark/light/cyber:

**Theme 1 — "Console" (default, dark, analytical)**
```css
:root[data-theme="console"] {
  --bg: #0d0e14;
  --bg-elev: #15171f;
  --bg-card: #1a1d28;
  --bg-card-2: #21242f;
  --fg: #eef0f5;
  --muted: #8a8f9e;
  --border: rgba(255,255,255,0.08);
  --border-strong: rgba(255,255,255,0.16);
  --accent: #d4ff3a;      /* lime — primary CTA, primary data series */
  --accent-2: #ff5e62;    /* coral — alerts, wrong-answer, negative deltas */
  --accent-3: #4dd4ac;    /* mint — success, correct-answer, positive deltas */
  --accent-4: #ffb627;    /* amber — secondary highlights */
  --accent-5: #c4a5ff;    /* lavender — tertiary data series */
}
```

**Theme 2 — "Whitepaper" (light, boardroom/BFSI — nods to the B.Com / financial-analytics side)**
```css
:root[data-theme="whitepaper"] {
  --bg: #f3ecdc;
  --bg-elev: #faf3e1;
  --bg-card: #fffaee;
  --bg-card-2: #f7eedb;
  --fg: #1c1a14;
  --muted: #6b6358;
  --border: rgba(28,26,20,0.12);
  --border-strong: rgba(28,26,20,0.22);
  --accent: #b45309;      /* burnt amber */
  --accent-2: #be123c;    /* deep rose — negative/alert */
  --accent-3: #0e7490;    /* teal — positive/success */
  --accent-4: #92400e;
  --accent-5: #7c2d12;
}
```

**Theme 3 — "Terminal" (near-black, neon, the "AI/hacker" register — mirrors /dev/log's cyber theme)**
```css
:root[data-theme="terminal"] {
  --bg: #02060a;
  --bg-elev: #050d10;
  --bg-card: #071318;
  --bg-card-2: #0a1a20;
  --fg: #d8fff0;
  --muted: #4e9c7c;
  --border: rgba(78,255,150,0.15);
  --border-strong: rgba(78,255,150,0.3);
  --accent: #ffea00;      /* signal yellow */
  --accent-2: #ff10f0;    /* magenta */
  --accent-3: #4eff96;    /* terminal green */
  --accent-4: #00e5ff;
  --accent-5: #ff10f0;
}
```

Theme toggle: three small icon buttons in the header — `chart-line` (Console), `file-invoice` (Whitepaper), `terminal` (Terminal) — same interaction pattern as /dev/log's moon/sun/terminal buttons, including the brief `.theme-anim` flash transition class on `<body>` when switching (150–300ms transition on all colors).

### 2.2 Typography

```css
body { font-family: 'Space Grotesk', sans-serif; }
.font-display { font-family: 'Fraunces', serif; font-variation-settings: 'opsz' 144; letter-spacing: -0.02em; }
.font-mono { font-family: 'JetBrains Mono', monospace; }
```
- **Fraunces** (serif, optical size 144) → all big headlines, hero text, section titles. Use `<em>` inline for italic-serif emphasis on the punch word of every headline (exactly like AXIOMA's `Mathematics,<br><em>made tangible.</em>`).
- **Space Grotesk** → all body copy, nav, buttons.
- **JetBrains Mono** → every number, stat, label, code snippet, section index (`01 —`), data readout. Numbers are NEVER in the body font — this is the single most important visual rule carried over from both references.

### 2.3 Structural Patterns to Copy

- **Numbered section headers**, mono, uppercase, tracked-out: `01 — THE MODEL`, `02 — THE THRESHOLD`, etc. Each section has a `section-kicker` one-line italic/muted subtitle below the H2, same as AXIOMA.
- **Fixed header**, blurred glass background (`backdrop-filter: blur(16px)`), logo on left, nav links center/right, theme toggle + résumé/contact CTA button far right. Thin gradient progress bar under the header tracking scroll position (`.nav-progress`), like AXIOMA.
- **Grid background** (`bg-grid`, `bg-grid-fine` utility classes) behind hero and select sections — faint CSS grid lines via `background-image: linear-gradient(...)` pattern.
- **Floating radial glow blobs** (`float-dot`) behind the hero, colored with the accent vars, soft-blurred, slow-drifting via CSS animation — from /dev/log.
- **Stat strip** under the hero: 4 mono numbers in a row with labels underneath (like /dev/log's `142 / 8.2k / 2d / ∞`) — see Section 3 for Devansh's actual numbers.
- **Marquee strip**: a thin horizontal auto-scrolling band of skills/tech keywords between hero and first content section, border-top/bottom, mono font — copy /dev/log's marquee mechanic exactly, populate with Devansh's tech stack (Section 6).
- **Cards** with `bg-card`, 1px `border`, hover state that lifts (`translateY(-4px)`) and brightens border to `--accent`, used for: project cards, certification cards, archive/blog-style "build logs" if added later.
- **Reveal-on-scroll**: every section header and major content block fades+slides in on `IntersectionObserver`, class `.reveal-on-scroll` → `.is-visible`.
- **Toast component**: bottom-corner micro-notification (`#toast`) for confirmations — "Copied!", "Message sent", "Resume downloading" — mono font, accent border-left, slide-in/out.

---

## 3. HERO SECTION (exact copy — devansh-voice, Hook→Value→Punch)

**Eyebrow (mono, small, uppercase, accent color):**
`AI/ML ENGINEER — DATA ANALYTICS — KANPUR → DELHI`

**Headline (Fraunces display, pattern: `[Noun],<br><em>made [adjective].</em>` — mirrors AXIOMA's exact hero pattern):**
```
Data, made decisive.
```
(rendered as: `Data,<br><em>made decisive.</em>`)

**Sub-headline (body font, ~18–20px, muted color, max-width ~560px):**
> I build the models that decide which loans get recovered, which ad zone gets the budget, and which face walks through the door. B.Com on paper. Production ML pipelines in practice.

**Primary CTA button:** `View the work →` (scrolls to Projects)
**Secondary CTA (ghost button):** `Download résumé ↓` (triggers PDF download — generate from Section 7 content)

**Stat strip (4 mono numbers, under hero text, exact replication of /dev/log's stat-row mechanic):**
| Value | Label |
|---|---|
| `60K+` | loan snapshots scored |
| `0.99` | AUC, 5-fold CV |
| `18%` | CTR lift over baseline |
| `110x` | ROI in 25 days |

**Hero visual (right side, desktop):** an animated SVG — NOT a triangle (that's AXIOMA's signature, don't clone it 1:1) but a **live scatter-plot with a regression line redrawing itself** as ambient background motion (points drift slightly, line angle re-settles every few seconds) — this previews the interactive "Model Playground" section below and signals "this person does regression" before the visitor reads a word.

**Marquee strip directly under hero** (auto-scroll, mono, border-y, pipe-separated, looping):
```
PYTHON · SCIKIT-LEARN · RANDOM FOREST · TENSORFLOW · LANGCHAIN · RAG · LLMs · POWER BI · STREAMLIT · SQL · DBSCAN · HUGGING FACE · DJANGO · FLASK · GIT
```

---

## 4. THE INTERACTIVE "DATA PLAYGROUND" — THE STANDOUT SECTION

This is the section that has to do for Devansh what the drag-a-triangle does for AXIOMA and the theme-switcher does for /dev/log: **prove competence by letting the visitor manipulate something real.** Five numbered modules, same `section-num` / `section-title` / `section-kicker` header pattern as AXIOMA throughout.

### `01 — THE MODEL` (Live Regression Playground)
A scatter plot of ~15–20 draggable points on an SVG canvas (reuse AXIOMA's drag-vertex mechanic, applied to scatter points instead of triangle corners). As points are dragged:
- The least-squares regression line redraws live
- R² value updates in a mono readout panel
- Slope (m) and intercept (b) update live
- A small caption ties it to real work: *"This is the same mechanic behind the debt-recovery model below — except that one has 60,000 points, not 18."*

### `02 — THE THRESHOLD` (Classification Threshold Simulator)
Mirrors AXIOMA's polynomial-coefficient sliders exactly, but for a binary classifier:
- One slider: **decision threshold** (0.00–1.00)
- Live-updating: a small ROC curve (static curve, moving dot along it as threshold changes), a 2×2 confusion matrix (TP/FP/TN/FN counts shift), and Precision / Recall / F1 mono readouts
- Pre-seeded with a probability distribution shaped to roughly mirror the real debt-collection model's profile (high accuracy, slight class imbalance) so the demo is *true to the actual project*, not generic
- Caption: *"Same logic that decided which of 60,000 loan accounts were worth a recovery call."*

### `03 — THE CASCADE` (DPD Bucket Step-Reveal)
Mirrors AXIOMA's "reveal step 1 / step 2…" quadratic-formula walkthrough, but walks through how a real account escalates through Days-Past-Due buckets in the actual collections project:
- Step 1: `0–30 DPD — Early stage. Auto-reminder, no model intervention.`
- Step 2: `31–60 DPD — Roll-rate analysis kicks in. Model scores recovery probability.`
- Step 3: `61–90 DPD — High-probability accounts flagged for priority outbound call.`
- Step 4: `91–120 DPD — Cost Per Recovery (CPR) crosses breakeven; model recommends write-off review.`
- Step 5: `120+ DPD — Dashboard logs the case, feeds back into next quarter's model retrain.`
Each step reveals on click with the same flash/scale animation AXIOMA uses, building toward a clear "this is a real operating pipeline, not a toy."

### `04 — THE QUIZ` (5-Question ML/Stats Trivia)
Direct structural copy of AXIOMA's quiz: 5 multiple-choice cards, instant flash feedback (mint = correct, coral = wrong), running score + accuracy % in mono. Suggested questions (final copy, swap if desired):
1. *A model has 99% accuracy on a dataset that's 99% one class. Is it good?* → No — it's not beating the baseline.
2. *What does AUC of 0.5 mean?* → The model is no better than a coin flip.
3. *DBSCAN clusters points by:* → Density, not distance to a fixed number of centroids.
4. *RAG stands for:* → Retrieval-Augmented Generation.
5. *5-fold cross-validation trains the model:* → 5 times, each time holding out a different 20% as test data.

### `05 — THE TERMINAL` (Typing-Animation CLI Session — unique to this site, riffs on /dev/log's code-block aesthetic)
A fake terminal window (mono font, blinking cursor, traffic-light dots in header bar) that types itself out on scroll-into-view, simulating an actual session from one of the real projects:
```
$ python train_recovery_model.py --folds 5
Loading 60,412 loan snapshots...
Engineering DPD bucket features...
Training RandomForestClassifier (5-fold CV)...
Fold 1/5 — AUC: 0.991
Fold 2/5 — AUC: 0.988
Fold 3/5 — AUC: 0.993
Fold 4/5 — AUC: 0.987
Fold 5/5 — AUC: 0.990
Mean AUC: 0.990 ✓
$ _
```
Typed at a fast, code-editor-like cadence (not slow); cursor blinks after completion. This single module does more to signal "real engineer" than any paragraph of prose could.

---

## 5. VOICE RULES FOR ALL WRITTEN COPY (apply everywhere, not just the hero)

Every heading, button label, project description, and microcopy string on this site must follow these rules:

1. **Zero fluff openers.** Never "I am passionate about…", "I am a highly motivated…", "Welcome to my portfolio". Open every section with the point.
2. **Specifics over claims.** Real numbers, real tool names, real outcomes — never "experienced in data analysis," always "structured 60,000+ loan snapshots."
3. **Hook → Value → Punch** on every project card: what was broken → what was built → what changed, with a number.
4. **Anti-corporate.** No "leverage synergies," no "passionate about driving impact." Plain, declarative sentences.
5. **Problem → Action → Result** for every "Experience" and "Project" entry.
6. **Desi touch where natural, never forced** — light Hindi/desi phrasing is fine in informal microcopy (footer, 404 page, easter eggs) but NOT in the formal résumé-replication sections (Experience, Education, Certifications) — those stay precise and professional.
7. **Confident CTAs, never desperate.** "View the work →", "Let's talk →", never "I would love the opportunity to…".

---

## 6. FULL SITE CONTENT (every section, real data — nothing to fill in)

### 6.1 Navigation
`Logo: DS` (mono, accent-colored `/`, exactly like /dev/log's `/dev/log` logo treatment — render as `/devansh`)
Nav links: `About` · `Skills` · `Experience` · `Projects` · `Playground` · `Certifications` · `Contact`
Right side: theme toggle (3 icons) + `Résumé ↓` button + social icons (LinkedIn, GitHub, mail)

### 6.2 About
**Section header:** `00 — ABOUT`
**Title:** `B.Com on paper.<br><em>Production ML in practice.</em>`
**Body copy:**
> Born in Kanpur. Currently a B.Com student at Kirori Mal College, University of Delhi — CGPA 8.77, 4th semester. The degree says commerce. The actual work says AI Data Engineer.
>
> I've spent the last two years building things most people assume need a CS degree: a Random Forest model scoring 60,000+ loan accounts at 0.99 AUC, a real-time geo-clustering pipeline for ad targeting, a RAG-based teaching assistant that transcribes lectures in multiple languages, and a YOLOv8 face-detection attendance system that registers new faces without freezing the camera feed.
>
> I currently work as an **AI Data Engineer at Deccan AI**, building post-training data pipelines for frontier AI clients — including Google — inside an ISO27001 & SOC2-certified framework. Before that: Research & Analytics Consultant at **180 Degrees Consulting**, and founder of a consumer venture that turned a ₹500 seed budget into a 110x return in 25 days under IIT Kanpur's CSR incubation program.
>
> Outside of all that, I co-founded **DevsCrest Solutions**, an IT solutions and web development agency in Kanpur — where I run AI/ML architecture, financial management, and product strategy.
>
> I mix numbers with narrative. That's the whole pitch.

### 6.3 Skills (rendered as tagged pill-grid or card-grid, grouped — mono labels, exactly mirroring /dev/log's tag styling)

**Languages:** Python · SQL · MySQL

**ML & Data Science:** Pandas · NumPy · Scikit-learn · TensorFlow · Random Forest · DBSCAN · Feature Engineering · Statistical Analysis · EDA · Data Cleaning/ETL · Model Evaluation

**Generative AI & NLP:** LLMs · RAG · LangChain · Hugging Face · OpenAI Whisper · Ollama · Embeddings · Prompt Engineering · Google AI Studio

**Analytics & Visualization:** Power BI · Streamlit · Plotly · Matplotlib · Folium · Excel (Advanced) · Ratio Analysis · ESG Analytics · Market Research

**Web & Tools:** Django · Flask · Git · GitHub · VS Code · Jupyter Lab · Google Colab · Linux

### 6.4 Experience (timeline layout, numbered, mono dates, Problem→Action→Result bullets)

**`01` AI Data Engineer — Deccan AI** *(Remote, 2025–Present)*
*Series A, $25M — A91 Partners, Susquehanna, Prosus Ventures*
- Contributed to post-training data pipelines for frontier AI clients including Google — evaluated LLM and agentic model outputs against defined benchmarks, identifying 15+ critical bias patterns and edge cases that improved training accuracy.
- Managed end-to-end data annotation pipelines across 10,000+ samples inside an ISO27001 & SOC2-certified quality framework, holding high-precision labeling consistency across multiple concurrent model tracks.
- Streamlined cross-functional feedback loops between data and engineering teams, accelerating review-to-iteration turnaround across 3 concurrent model development workstreams.

**`02` Research & Analytics Consultant — 180 Degrees Consulting** *(Kirori Mal College, Delhi, 2024–2025)*
- Delivered data-backed recommendations and financial impact analyses across 3 client engagements, supporting strategic decisions for non-profit organizations through market research and ratio analysis.
- Built and presented analytical pitch decks for consulting competitions — ranked top 3 teams through structured quantitative and qualitative research synthesis.

**`03` Founder & Business Lead — DSHORN-Animez** *(IIT Kanpur CSR Incubation, Kanpur, 2023–2024)*
- Launched a consumer venture from a ₹500 seed budget — hit 110x ROI within 25 days through data-driven cost-revenue monitoring and targeted growth campaigns.
- Designed P&L tracking frameworks and ran end-to-end operations, scaling revenue channels to a self-sustaining model inside a lean startup structure.

### 6.5 Projects (cards — Hook→Value→Punch copy below; real GitHub data merged with resume detail)

> Sourced live from `github.com/dsrivastava-py` — 14 public repos, filtered to the ones that matter. Each card: title, one-line hook, stack tags, two metric chips, `View Repo →` link.

**`AI-Driven Debt Collection & Recovery Analytics`**
> BFSI collections teams chase every overdue account with the same effort — burning Cost Per Recovery on accounts that were never going to pay. I structured 60,000+ loan snapshots using DPD bucket segmentation and roll-rate analysis, then built a Random Forest scoring model (0.99 AUC, 5-fold CV) that flags high-probability recoverable accounts before a single call goes out. The output feeds a BFSI Collections Dashboard tracking CPR and Recovery Rate across the full recovery lifecycle.
`Python · Random Forest · Scikit-learn · Power BI · EDA` — `60K+ records` · `0.99 AUC`

**`Dynamic Demand Heatmap & Ad Optimization Assistant`**
> Ad spend usually gets sprayed across an entire city instead of pointed at the four blocks where demand is spiking right now. I built a real-time analytics pipeline using DBSCAN clustering on live location data to find high-velocity demand zones, then wired in LangChain and Hugging Face to turn those zones into automated hyper-local ad targeting recommendations — shipped as a Streamlit dashboard with Folium heatmaps, exporting DSP-ready targeting rules.
`Python · LangChain · Hugging Face · Streamlit · Folium · DBSCAN` — `18% CTR lift` · `real-time clustering`

**`RAG-based AI Teaching Assistant`**
> A 90-minute multilingual lecture is unsearchable — students re-watch the whole thing to find one explanation. I built an end-to-end RAG pipeline that transcribes multilingual lectures, embeds context with `bge-m3`, and generates intelligent, personalized answers via Ollama's `llama3.2` — no re-watching required.
`Python · RAG · bge-m3 · Ollama · llama3.2` — `multilingual` · `end-to-end RAG`

**`Face Detection & Attendance System`**
> Manual attendance is slow and easy to fake — and most automated alternatives can't register a new face without freezing the camera feed. I built a real-time YOLOv8n + OpenCV detection pipeline with facenet-pytorch embeddings and a CentroidTracker for multi-face tracking across frames, plus a non-blocking tkinter dialog that lets a new person self-register live, mid-stream, with zero interruption to detection.
`YOLOv8n · OpenCV · facenet-pytorch · CentroidTracker · tkinter` — `real-time` · `live self-registration`

**`ChanakyaOS — AI-Powered Career Operating System`**
> *"Confusion is expensive. Choose wisdom over luck."* Indian students don't lack ambition — they lack a system. I scoped and designed a full AI-powered career OS: a 26-page PRD, 9 core features, a 4-phase roadmap, and a complete design spec (dark navy/gold palette, Clash Display/Satoshi typography, bento grid layout).
`Product Strategy · PRD · Design Systems · TypeScript` — `26-page PRD` · `9 core features`

**`Railway Management System`**
> Most student "booking system" projects are toy CRUD apps. I built a simulated IRCTC-style Railway Operations Analytics and Ticket Booking System with automated ETL, MySQL integration, and visual analytics layered on top to optimize ticketing, capacity, and revenue.
`Python · MySQL · ETL · Analytics` — `simulated ops pipeline`

**`ET AI Hackathon 2026 — Live Build`** *(in progress)*
> Currently building toward the ET AI Hackathon 2026 — converted the full problem statement into a structured analysis pipeline (Claude Code prompt chain for idea evaluation) and a React/Tailwind/Vite dashboard visualizing the resulting report.
`JavaScript · React · Tailwind · Vite` — `🟢 in progress`

**`Quant Lab`** *(smaller case studies, bundled as one card with sub-links)*
> Retail Sales Forecast · Credit Default Prediction — two smaller Python/ML case studies in demand forecasting and credit-risk classification.
`Python · Scikit-learn` — link both repos individually

### 6.6 Certifications (chip/badge row, mono dates)

| Certification | Issuer | Date |
|---|---|---|
| Machine Learning Certification | Andrew Ng / Coursera | Dec 2025 |
| LLM Certification | Hugging Face | Oct 2025 |
| AI Fundamentals | IBM | May 2026 |
| Build & Deploy Apps with Google AI Studio | HCL GUVI | Apr 2026 |
| Data Science Certification — The Ultimate Job Ready Data Science Course | CodeWithHarry.com | Sep 2025 |

### 6.7 Education

- **Bachelor of Commerce** — Kirori Mal College, University of Delhi — CGPA **8.77** — 2024–2027
- **CBSE Class XII (Commerce)** — Shree Sanatan Dharm Education Centre, Kanpur — **94.20%** — 2024
- **CBSE Class X** — Shree Sanatan Dharm Education Centre, Kanpur — **93.60%** — 2022

### 6.8 Achievements (mono badge strip or ticker)
`Won Case Competitions at SRCC, Hindu & KMC` · `Best Pitch Award (₹10K) — IIT Kanpur TYE-UP 2024`

### 6.9 Contact / Footer
**Header:** `Let's build something that ships.`
**Body:** *"If the numbers look right to you, I'd be glad to walk through any of this in detail."*
**Primary CTA:** `Email me →` (`mailto:devansh.kmc@gmail.com`)
**Socials (icons, footer + header):**
- LinkedIn — `linkedin.com/in/connectwithdevansh`
- GitHub — `github.com/dsrivastava-py`
- Phone — `+91-8736956764`

**Footer terminal-style sign-off line** (mirrors /dev/log's `$ echo "thanks for reading" | sudo tee /dev/stdout`):
```
$ echo "built by devansh, scored by random forest" | sudo tee /dev/stdout
```

---

## 7. RÉSUMÉ DOWNLOAD

Add a `Download Résumé` button (header + contact section) that downloads a clean PDF export containing Sections 6.4 (Experience), 6.5 (Projects, condensed), 6.6 (Certifications), 6.7 (Education), and contact info — formatted as a single-page ATS-friendly résumé matching the structure of Devansh's existing résumé. If generating dynamically isn't feasible in plain HTML/JS, simply link to a static `/resume.pdf` placed in the project root — instruct the builder to ask Devansh for the file or regenerate it from his existing résumé.

---

## 8. TECHNICAL REQUIREMENTS

- Fully responsive: mobile breakpoint collapses nav into a hamburger/slide-out menu, the regression-playground and ROC-threshold modules switch to vertical stacked layout with touch-drag support (not just mouse drag) on the SVGs
- Lighthouse performance target: 90+ on mobile — lazy-load below-the-fold SVG interactions, defer non-critical JS
- All interactive SVGs must work via both mouse and touch events (`pointerdown/pointermove/pointerup`, not separate mouse/touch handlers)
- Theme preference persists across page reloads (in-memory is fine for a single session; if persistence across visits is wanted, note that `localStorage` is the natural mechanism for a real deployed site — just don't use it if this is being previewed inside an environment that blocks browser storage)
- Smooth-scroll for all in-page nav links, with the scroll-progress bar in the header updating accordingly
- Open Graph meta tags + a clean `<title>` (`Devansh Srivastava — AI & Data Engineer`) for link previews
- Accessible: every interactive SVG control has an `aria-label`, sufficient color contrast in all 3 themes, keyboard-operable theme toggle and quiz

---

## 9. WHAT TO DELIVER

1. `index.html` — full single-page site, all sections from Section 6, in the structural order: Header → Hero (§3) → Marquee → About (§6.2) → Skills (§6.3) → Experience (§6.4) → Projects (§6.5) → Playground (§4, all 5 modules) → Certifications (§6.6) → Education (§6.7) → Achievements (§6.8) → Contact/Footer (§6.9)
2. Embedded or linked CSS implementing the 3-theme system (§2.1) and all structural patterns (§2.3)
3. Embedded or linked vanilla JS powering: theme switch, scroll-reveal, scroll-progress bar, marquee, all 5 Playground modules' interactivity, mobile nav
4. Clean, commented code so Devansh can hand-edit content later without breaking the interactive modules

Build it now, section by section, starting with the design tokens and header, then hero, then working straight down the structural order above.
