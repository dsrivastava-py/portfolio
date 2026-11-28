# GOD-LEVEL ANALYSIS REPORT
### Devansh Srivastava — Portfolio Website
### An exhaustive, final teardown + rebuild plan

> **Purpose.** This is the single source of truth for turning the current site
> from *"a good AI-built template with real content"* into *the standout
> portfolio in the Data Science / AI-ML space.* It catalogs **every** issue —
> from a one-pixel typography nit to a career-affecting credibility risk — and
> gives the **exact** change for each.
>
> **Scope note.** This report is documentation only. The codebase was refactored
> (single `index.html` → `css/` + `js/` + scaffold) **without fixing anything**,
> so this report and the code describe the *same* current behaviour. Nothing
> below has been applied yet.
>
> **How to read severity:**
> - 🔴 **P0 — Critical.** Actively hurts credibility or is broken. Fix before anyone sees it.
> - 🟠 **P1 — High.** The difference between "nice" and "standout." Fix next.
> - 🟡 **P2 — Medium.** Real polish gaps a discerning reviewer notices.
> - ⚪ **P3 — Low.** Nice-to-have, delight, long-tail.
>
> **The one-line thesis of this whole report:**
> The site currently *describes* a strong candidate but *proves* very little, and
> a few claims will make a senior reviewer suspicious rather than impressed. The
> fix is to make every interactive element **honest, real, and useful**, and to
> reframe the boldest claims so they read as *confidence backed by rigor* instead
> of *inflation*. Prove competence; don't assert it, and never test the visitor's.

---

## TABLE OF CONTENTS

1. [Executive summary — the five things that matter most](#1-executive-summary)
2. [The Playground — why it fails and the full rebuild](#2-the-playground)
3. [The Quiz — why it's the single worst element](#3-the-quiz)
4. [Credibility & claims audit (brutal, honest)](#4-credibility--claims-audit)
5. [Technical & code bugs](#5-technical--code-bugs)
6. [Design, visual & interaction polish (vs. the reference DNA)](#6-design-visual--interaction-polish)
7. [Content, copy & information architecture](#7-content-copy--information-architecture)
8. [Accessibility](#8-accessibility)
9. [Performance](#9-performance)
10. [SEO, meta & shareability](#10-seo-meta--shareability)
11. [What the site is missing entirely](#11-what-the-site-is-missing-entirely)
12. [Prioritized action plan](#12-prioritized-action-plan)

---

## 1. EXECUTIVE SUMMARY

The build is genuinely good on the surface: the three-theme system works, the
voice mostly lands, the structure follows the brief, and the visual language is
coherent. That's the top 20%. The remaining 80% — the part that decides whether
a hiring manager at a real ML team stops scrolling — has five load-bearing
problems:

| # | Problem | Why it's fatal | Section |
|---|---------|----------------|---------|
| 1 | **The Playground proves nothing.** Every module runs on fake, random, or generic data disconnected from his actual work. | The section that's *supposed* to be the "proof of competence" (the reason the site exists) is the emptiest. It could sit on anyone's portfolio. | [§2](#2-the-playground) |
| 2 | **The Quiz tests the visitor.** A portfolio must prove *your* competence, not examine the recruiter's. | It's mildly condescending to the exact senior people you want to impress, and it signals a misunderstanding of what a portfolio is *for*. | [§3](#3-the-quiz) |
| 3 | **"0.99 AUC" reads as a data-leakage tell, and the site contradicts itself about it.** | To anyone who has shipped a real collections model, 0.99 AUC screams target leakage or overfitting. Meanwhile the ROC demo shows ~0.85. The headline number undermines trust in *all* the numbers. | [§4](#4-credibility--claims-audit) |
| 4 | **Every project links to the same dead URL, and the résumé "download" is broken.** | All 8 "View Repo →" links point at the bare profile, not the repos. The two most important conversion actions on the site — *see the code* and *get the résumé* — both fail. | [§5](#5-technical--code-bugs) |
| 5 | **Nothing is *deep*.** No case studies, no screenshots, no writing, no live artifact. | DS/AI hiring is evidence-based. One-paragraph cards with no images and dead links give a curious reviewer nowhere to go. The site has no floor beneath the surface. | [§11](#11-what-the-site-is-missing-entirely) |

Fix these five and the site goes from "impressive for a student" to "I want to
talk to this person." Everything else in this report is in service of that.

---

## 2. THE PLAYGROUND

### 2.1 Why the current Playground fails

The Playground is the thesis of the entire site — the brief says it should do for
Devansh what the drag-a-triangle does for AXIOMA: **prove competence by letting
the visitor manipulate something real.** Right now it does the opposite. It is
**keyword-driven, not application-driven.** The logic that built it was "a data
scientist should have regression + a threshold + a quiz + a terminal, so bolt
those on" — not "what real decision from my real work can a visitor operate?"

Module-by-module, here is the specific failure:

#### 🔴 P0 — Module 01 "The Model" (draggable regression) — *conceptually dishonest*
- It's **18 random points** (`js/playground/regression.js`, the `for` loop seeding `pts`). Regenerated randomly every load.
- The caption reads: *"This is the same mechanic behind the debt-recovery model below — except that one has 60,000 points, not 18."* **This is false.** The debt-recovery model is a **Random Forest classifier**. Dragging points to refit an **ordinary-least-squares line** has *nothing* to do with it — different problem (regression vs classification), different algorithm, different everything. A reviewer who knows ML reads this caption and concludes the author is blurring concepts he should know cold.
- The `Points` readout is hardcoded to `18` in the HTML and **never updated by JS** — and there's no add/remove-point interaction, so it's a dead stat.
- Verdict: **the most generic possible ML demo, mislabeled as his signature work.** Cut it or replace it (see 2.3).

#### 🔴 P0 — Module 02 "The Threshold" — *fake data pretending to be real*
- The score distributions are **`Math.random()`** (`genScores()` in `js/playground/threshold.js`), regenerated on every page load. The confusion matrix, precision/recall/F1, and ROC are all **different on every refresh** and are **not reproducible**.
- The caption claims: *"Same logic that decided which of 60,000 loan accounts were worth a recovery call."* It's not his logic, his data, or his model — it's a beta-approximation with hardcoded shape parameters.
- Worse, the synthetic AUC is ~0.85, which **visibly contradicts the "0.99 AUC" headline stat** two screens up. The site argues with itself.
- The *idea* (threshold → precision/recall tradeoff) is the strongest of the five. The *execution* is hollow. Keep the idea; rebuild it honestly and give it real stakes (see 2.3, Module A).

#### 🟠 P1 — Module 03 "The Cascade" (DPD step-reveal) — *half-broken, but salvageable*
- The click-to-reveal works. But the `IntersectionObserver` at the bottom of `js/playground/cascade.js` is **dead code** — its body is a `setTimeout` loop whose only statement is a comment (`// leave for user to click...`). It does nothing. Either wire it to actually stagger-reveal on scroll, or delete it.
- Conceptually this one is *fine* — it's honest storytelling about a real pipeline, not a fake demo. It's the least broken module. Keep it as narrative; just fix the dead code and consider tying each step to a number (how many of the 60k accounts sit in each bucket).

#### 🔴 P0 — Module 04 "The Quiz" — *see [§3](#3-the-quiz).* Kill it.

#### 🟡 P2 — Module 05 "The Terminal" — *harmless flavor, but reinforces the lie*
- A hardcoded fake training run. As pure aesthetic it's fine (both reference sites lean on terminal cosplay). But it hardcodes `Fold 1/5 — AUC: 0.991 … Mean AUC: 0.990`, which **doubles down on the leakage-tell problem** (§4). If you keep it, make the numbers realistic (0.82–0.88 range) and label it honestly as a *replay*, or replace it with the real RAG demo (2.3, Module B), which is far more impressive.

### 2.2 The principle for the rebuild

Every Playground module must pass **all four** of these tests. If it fails one, cut it:

1. **Real.** It uses his actual project domain and honestly-labeled data. If data is illustrative, it *says so* — reproducible (seeded), never `Math.random()` per load.
2. **Operable.** The visitor manipulates a genuine tradeoff (a threshold, a budget, a query, a density parameter) and sees a **consequence**, ideally in the unit that matters (₹, calls, recovered accounts, retrieved chunks).
3. **Useful or revealing.** The visitor either learns something real or gets something they can use — and it reveals *your judgment*, not their trivia recall.
4. **Un-fakeable.** A keyword-matching template can't produce it. It could only exist because the author actually did the work.

**Collapse 5 weak modules into 3 strong ones.** Fewer, deeper, honest beats five shallow keyword demos. Quality of proof > quantity of widgets.

### 2.3 The rebuild — recommended module + alternates for each slot

---

#### ▶ MODULE A (flagship) — "The Collections Desk"
*A cost-sensitive decision simulator. Absorbs the old Threshold module **and** the Quiz.*

**The real-world problem it proves he understands:** In BFSI collections you
**cannot call everyone** — each call costs money, each recovery returns money
weighted by outstanding principal, and the whole game is choosing *which*
accounts to work. The optimal decision threshold is **not 0.5** — it's wherever
expected net recovery peaks. That business insight — "the threshold is a
₹-decision, not a default" — is exactly what separates someone who *ran* a
collections model from someone who read about AUC.

**The interaction:**
- One primary control: a **"calling budget"** slider (e.g. "you can afford to call 200 of 1,000 overdue accounts") *or* the decision threshold — pick whichever reads more intuitively; budget is more visceral.
- Live outputs, in **money and accounts**, not just ratios:
  - **Net recovered: ₹X** (the hero number, big)
  - Accounts called · accounts recovered · calls wasted on non-payers
  - Cost of calling · gross recovered · **net**
  - A small "**you left ₹Y on the table**" callout when the visitor's choice is below the profit-maximizing point, which is marked on the curve.
- A profit-vs-threshold curve with the optimum highlighted, so dragging *toward* it feels like winning.

**Honesty rule:** pre-bake a **deterministic, seeded** score distribution shaped
to resemble the real project's profile, and label it plainly: *"Illustrative
distribution modeled on the real project's score profile — not live customer
data."* That single honest sentence buys more trust than any inflated number.

**Why it's a killer:** it's the same core mechanic as the old threshold toy, but
now it (a) tells the truth about its data, (b) is reproducible, (c) expresses the
tradeoff in ₹, and (d) demonstrates *business judgment*, which is the rarest and
most valuable signal for a BFSI/analytics hire. It also **kills the quiz** by
teaching the same "why accuracy/threshold matters" lesson through play instead of
an exam.

**Implementation notes (static-site friendly):** all client-side. Seed a PRNG
(e.g. mulberry32) so the distribution is identical every load. Precompute the
profit curve once. No backend. Reuse the existing confusion-matrix CSS but relabel
cells as **₹ impact** (a "confusion matrix in money" is itself a memorable idea).

**Alternates (ranked):**
1. **"Confusion matrix as money."** Each of TP/FP/FN/TN shows its ₹ consequence (TP = recovered principal, FP = wasted call cost, FN = missed recovery, TN = correctly skipped). Same data, reframed — devastatingly clear.
2. **"Wasted calls vs missed recoveries."** Drop precision/recall jargon entirely; the slider trades "agents' time wasted" against "money left uncollected." Pure business framing.
3. **Keep precision/recall/F1 readouts** but seed the data and fix the AUC to match the (revised, honest) headline number. Minimal-effort version.

---

#### ▶ MODULE B — "Ask My Work" *(a real, working, in-browser RAG retrieval demo)*
*Replaces the fake Terminal. Gives the strongest project — the RAG teaching assistant — actual life.*

**The real-world problem it proves:** His RAG project is arguably his most
impressive work, and on the current site it's **a dead paragraph with a dead
link.** That's a tragedy. RAG is the single most in-demand AI skill right now, and
he can *show it running* instead of describing it.

**The interaction:** a search box over a **small, fixed, pre-embedded corpus**
(his own project write-ups, or a sample multilingual lecture transcript). The
visitor types a question; the demo:
1. Embeds the query (or matches against pre-embedded chunks),
2. Retrieves and **highlights the top-k matching chunks** with similarity scores,
3. Shows a generated-style answer.

**This is genuinely buildable on a static site:**
- **Offline (once):** run his real embedding model (bge-m3, or a small MiniLM for size) over the corpus, export the vectors to a `corpus.json` (~a few hundred KB for a small corpus).
- **In-browser:** either ship a tiny embedding model via `transformers.js` (Hugging Face's in-browser runtime — very on-brand for him) to embed the query live, *or* pre-embed a fixed set of example questions and match by cosine similarity. Cosine similarity in JS is ~10 lines.
- **The "generation" step** can be honestly stubbed for the static site: *"Retrieval is live; generation is stubbed for this static demo — the real pipeline uses Ollama llama3.2."* Retrieval being real is already 90% of the wow.

**Why it's a killer:** almost no student portfolio has a **working** RAG demo
running client-side. It proves embeddings, retrieval, cosine similarity, and
honest system-boundary communication — all at once. It is the *most
differentiating single thing* this site could contain. It is completely
un-fakeable by a template.

**Alternates (ranked):**
1. **"Semantic search over this portfolio."** The corpus *is* his projects; a visitor asks "who has done credit risk?" and it retrieves the right project card. Doubles as useful site navigation.
2. **Live `transformers.js` query embedding** (fully live retrieval, no pre-baked question set) — most impressive, slightly heavier payload.
3. **Pre-baked Q→A pairs** with retrieved-chunk highlighting (lightest; retrieval "real" over a fixed question set). Ship this if bundle size is a concern.

---

#### ▶ MODULE C — "The Demand Map" *(real DBSCAN clustering the visitor can perturb)*
*Replaces the generic draggable-regression toy with the actual algorithm from a real project.*

**The real-world problem it proves:** His demand-heatmap project uses **DBSCAN**
to find high-velocity demand zones for ad targeting. Unlike the regression toy
(which has nothing to do with his real work), **DBSCAN clustering is literally
what that project does.** So let the visitor *run it.*

**The interaction:**
- A map/scatter of "demand pings." The visitor can **add points** (tap to drop demand) and drag an **epsilon (density radius)** slider.
- Live: DBSCAN re-clusters, hot-zones get outlined and labeled, noise points greyed out.
- Output in the unit that matters: *"3 demand zones detected · recommended budget split 50/30/20 · N points flagged as noise."*

**Why it's a killer:** it's a *real algorithm* on *visitor-controlled* data tied
to a *real project*, and it produces a *useful business output* (where to spend).
It also naturally teaches *why density-based clustering beats k-means here*
(you don't pre-specify the number of zones) — turning the old quiz's dead DBSCAN
trivia question into a *demonstration* instead of an exam.

**Implementation notes:** DBSCAN is ~40 lines of JS. Reuse the SVG canvas
pattern already in the codebase. Seed the initial points deterministically.
Optionally overlay on a real map tile for the Folium callback, but a styled
scatter is enough.

**Alternates (ranked):**
1. **k-distance "elbow" picker** — the visitor tunes epsilon by finding the elbow, showing he knows *how* the parameter is actually chosen in practice.
2. **DBSCAN vs k-means toggle** — same points, both algorithms, so the visitor *sees* why density wins for spiky demand. Directly replaces the quiz's DBSCAN question with proof.
3. **A pre-clustered static heatmap with a play/pause "demand over time" animation** — lower interactivity, lower effort, still visual.

---

#### ▶ Keep (fixed) — "The Cascade" as narrative connective tissue
Retain the DPD step-reveal as *story*, not *demo*. Fix the dead
`IntersectionObserver` (2.1). Optionally annotate each bucket with how many of
the 60k accounts sit there — turning a static explainer into a data point.

### 2.4 Net result of the rebuild

Five shallow, mostly-fake widgets (**regression toy, fake threshold, half-broken
cascade, an exam, fake terminal**) become **three deep, honest, un-fakeable
proofs + one fixed narrative**:

| Slot | Before | After |
|------|--------|-------|
| Flagship | Threshold (fake data) + Quiz (exam) | **The Collections Desk** — cost-sensitive ₹ decision, seeded/honest |
| AI showcase | Fake typing terminal | **Ask My Work** — real in-browser RAG retrieval |
| Algorithm | Draggable regression (mislabeled) | **The Demand Map** — real DBSCAN on live-editable points |
| Narrative | Cascade (dead JS) | **Cascade** — same story, working code |

That is the difference between "this person made a portfolio" and "this person
handed me a sandbox of their actual judgment."

---

## 3. THE QUIZ

**Severity: 🔴 P0 — remove it.**

The quiz is the single most counterproductive element on the site, for reasons
that go beyond "the questions are basic."

1. **It inverts the purpose of a portfolio.** A portfolio exists to prove *the
   author's* competence. A quiz proves nothing about the author — it tests the
   *visitor*. You've built a machine that grades the recruiter.

2. **It's quietly condescending to your ideal reader.** The people you most want
   to impress — a senior DS, an ML lead, a hiring manager — know what AUC 0.5
   means. Asking them ("*What does an AUC of 0.5 mean?*") reads, at best, as
   filler and, at worst, as *"do you even know the basics?"* aimed at someone who
   forgot more ML than the questions cover. You never want the most powerful
   person in the room to feel quizzed by the candidate.

3. **The questions are trivia, and trivia is the lowest form of ML signal.**
   "RAG stands for ___", "DBSCAN clusters by ___" — these are flashcard facts,
   not judgment. Even if a quiz belonged here (it doesn't), *definitions* are the
   weakest thing to test.

4. **It competes with your own content.** Every second a visitor spends answering
   your quiz is a second not spent reading your work or contacting you.

**What to do instead:** delete the module. **Fold its intent into play.** The two
concepts it gestures at are already covered better by the rebuild:
- "Why accuracy/threshold matters" → *demonstrated* by **The Collections Desk** (2.3-A).
- "Why DBSCAN (density) matters" → *demonstrated* by **The Demand Map** (2.3-C).

If you feel the site loses a bit of playfulness, replace the quiz's *slot* with a
single **"try to stump the retriever"** prompt inside Module B (Ask My Work) —
which flips the dynamic entirely: now the *visitor* asks *you* questions and your
system answers. That's the correct direction for a portfolio: the site should
answer questions, not pose them.

---

## 4. CREDIBILITY & CLAIMS AUDIT

> This section is deliberately blunt, as requested. None of it questions whether
> Devansh did the work — it flags how specific claims will *read* to an
> experienced, skeptical reviewer, and gives an honest reframe that stays
> impressive. **The goal is to sound like rigor, not like inflation.** A single
> claim that trips a reviewer's skepticism can retroactively discount every other
> (true) number on the page.

### 🔴 P0 — "0.99 AUC" is the biggest credibility risk on the site
- **Where:** hero stat strip, About paragraph, project card, terminal module (`Mean AUC: 0.990`).
- **The problem:** to anyone who has shipped a real credit/collections model, **0.99 AUC is a red flag, not a brag.** Real-world debt-recovery models land roughly in the **0.72–0.88** range. 0.99 almost always means one of: **target leakage** (a feature that encodes the outcome — e.g. "amount recovered" or a post-hoc status flag leaked into training), **train/test contamination**, or **evaluating on the training set.** The number that's meant to impress instead makes an expert think *"they leaked their target and didn't catch it."*
- **It also contradicts the site's own demo:** the ROC in the Threshold module renders a realistic ~0.85 curve. Headline says 0.99; the interactive says 0.85. Pick one truth.
- **The fix (honest and *more* impressive):**
  - Report a believable number (e.g. **"0.86 AUC, 5-fold CV, no leakage"**) and — this is the power move — **explicitly say you checked for leakage.** *"0.86 AUC on 5-fold CV; audited features for target leakage and dropped 3 that encoded post-outcome state."* That one clause signals more seniority than 0.99 ever could. Skeptics relax; experts nod.
  - If the 0.99 is genuinely real, it is **almost certainly leakage** and you should re-examine the feature set before an interviewer does it for you live.

### 🟠 P1 — "18% CTR lift over baseline" — unverifiable and probably not from real traffic
- **The problem:** "lift over baseline" implies a controlled comparison (A/B test) against real ad traffic. For a solo/student project, there was almost certainly no live campaign with a real control group — so the number reads as *invented precision.* "18%" is suspiciously specific for something that likely wasn't measured against served impressions.
- **The fix:** either (a) describe the *methodology* honestly ("in backtest/simulation, targeting the top-3 DBSCAN zones concentrated X% of demand into Y% of the map area") and drop the CTR framing, or (b) if you truly ran a test, *name the test* (sample size, duration, control). Vague metrics hurt; honest mechanism helps.

### 🟠 P1 — "110x ROI in 25 days" sits awkwardly next to production ML
- **The problem:** ₹500 → ~₹55,000 from a small reselling/consumer venture is a fine entrepreneurship story, but as a **headline stat in the hero, weighted equally with "0.99 AUC,"** it dilutes the ML narrative. A reviewer scanning the four hero numbers sees three model/analytics metrics and one small-scale reselling multiple, and the odd one out cheapens the set. Also, "110x" from a tiny base is trivially achievable and savvy readers know it (110x of ₹500 ≠ 110x of ₹5,00,000).
- **The fix:** keep the venture in Experience (it shows hustle), but **replace the hero stat** with a fourth *technical* number (e.g. "4 production ML systems shipped" or a real dataset size) so all four hero stats reinforce one story.

### 🟠 P1 — Job title "AI Data Engineer" vs. the described work
- **The problem:** the bullets under Deccan AI describe **data annotation, LLM output evaluation, labeling pipelines, RLHF-style feedback** — that is a **data annotation / AI training / data-operations** role, not **data engineering** (which implies building pipelines, warehouses, ETL infra, orchestration). An experienced reviewer will read the title, read the bullets, and note the mismatch immediately. Title inflation is one of the fastest trust-killers on a résumé.
- **The fix:** use the title that matches the work — e.g. **"AI Data Specialist," "AI Training Data Analyst," "LLM Data / RLHF Contributor."** It's not a demotion; it's *accuracy*, and accuracy is what makes the rest believable. If Deccan AI's official title really is "AI Data Engineer," keep it but make the bullets show at least one genuinely *engineering* task, or the mismatch stands.

### 🟠 P1 — "for frontier AI clients including Google"
- **The problem:** name-dropping **Google** as a client for annotation work you contributed to is (a) likely covered by an **NDA** — stating client identities can be a real contractual problem — and (b) reads as **borrowed prestige.** Reviewers discount "including [famous company]" phrasing because everyone does it; some will probe it in interview ("what did *you* specifically build for Google?") and the answer ("I labeled data that may have gone into their training set") deflates.
- **The fix:** drop the specific client name (protects you legally and reads as *more* professional — discretion signals seniority). *"post-training data pipelines for frontier LLM labs"* is stronger and safer than *"including Google."*

### 🟡 P2 — Timeline compression / plausibility density
- **The problem:** the site simultaneously claims: full-time B.Com student (4th sem, started 2024), AI Data Engineer at Deccan AI (2025–present), consultant at 180DC (2024–2025), founder of DSHORN-Animez (2023–2024), *and* co-founder of DevsCrest Solutions — while also "spending the last two years building things most people assume need a CS degree." That's a lot of concurrent senior-sounding roles for someone in the 4th semester of a bachelor's. Individually plausible; stacked and each described in weighty language, it strains.
- **The fix:** keep them all, but **calibrate the language** so scope matches reality (student ventures and part-time/contract roles framed as such). Over-claiming scope on *any one* makes a reviewer re-read *all* of them skeptically. Under-claiming slightly and then over-delivering in conversation is the stronger play.

### 🟡 P2 — Certifications presented with equal visual weight regardless of signal
- **The problem:** the cert grid gives identical cards to **"ML — Andrew Ng/Coursera"** (strong, widely respected) and **"Data Science — CodeWithHarry.com"** / **"HCL GUVI"** (low external signal). Presenting low-signal certs at parity with real ones can *lower* the perceived value of the strong ones by association, and padding the count is a junior tell.
- **The fix:** either (a) show only the 2–3 highest-signal certs and drop the rest, or (b) visually de-emphasize the weaker ones (smaller, secondary row). Curation is a seniority signal; a long cert list is not.

### 🟡 P2 — Publicly listed phone number
- **The problem:** `+91-8736956764` is printed in plaintext in the contact section, footer, and the résumé view — inviting spam/scraping. Not a credibility issue, a privacy one.
- **The fix:** consider gating the phone behind the résumé PDF or a mailto, and keep email as the public channel. Minor, but worth a conscious choice.

### The meta-point
None of the above says "lie less." It says **"let the rigor show."** The single
highest-leverage edit in this entire report is changing **0.99 → an honest number
plus a leakage-audit clause.** That one change flips the site's most memorable
stat from *"suspicious"* to *"this person is careful"* — and careful is exactly
what you're selling.

---

## 5. TECHNICAL & CODE BUGS

Concrete, reproducible defects in the current code. File paths refer to the
refactored tree.

### 🔴 P0 — Every "View Repo →" link is dead (points to bare profile)
- **Where:** all 8 project cards in `index.html` — every `.project-link` href is `https://github.com/dsrivastava-py` (the profile), not the actual repo.
- **Impact:** the single most important action a technical reviewer takes — *"show me the code"* — lands on a generic profile page. If any repo is private or the username is wrong, it's worse: a 404 in front of a hiring manager.
- **Also verify:** the profile handle itself. Confirm `github.com/dsrivastava-py` exists and is the intended public account. The résumé view and social icons repeat it, so a wrong handle is wrong everywhere.
- **Fix:** point each card at its real repo URL. If a repo isn't public yet, either make it public (with a real README + screenshots) or remove the link and mark the card "private — available on request." A dead link is worse than no link.

### 🔴 P0 — Résumé "download" is broken/misleading
- **Where:** `js/resume.js`, wired to `#resume-link` (header) and `#resume-link-2` (hero).
- **Problems:**
  1. It's labeled **"Download résumé ↓"** but it **downloads nothing** — it `window.open()`s a generated HTML page and tells the user to Ctrl/Cmd+P. Label says download; behavior says "manually print." That's a broken promise on a primary CTA.
  2. It **silently fails if popups are blocked** — many browsers block `window.open` not triggered as a direct user gesture, and the only feedback is a toast most users won't parse. A blocked popup = the button appears to do nothing.
  3. The generated résumé **duplicates all résumé content in a second place** (`js/resume.js` hardcodes experience/projects/certs/skills). Now every content edit must be made twice or the résumé silently drifts out of date.
- **Fix (recommended):** produce a real, single-page, ATS-friendly **`assets/resume.pdf`** and make both buttons a plain `<a href="assets/resume.pdf" download>`. Delete the generated-view code. One source of truth, real download, no popup risk. (`assets/README.md` already notes this.)

### 🟠 P1 — Dead `IntersectionObserver` in the Cascade module
- **Where:** `js/playground/cascade.js`, bottom block. The observer fires, runs a `setTimeout` loop whose body is only a comment, then unobserves. It is pure dead code.
- **Fix:** either implement the intended staggered auto-reveal or delete the observer entirely. Don't ship no-op code in a portfolio a reviewer may open the source of.

### 🟠 P1 — `reg-count` stat is a lie / dead element
- **Where:** `#reg-count` in `index.html` is hardcoded `18`; `js/playground/regression.js` never touches it and offers no add/remove-point interaction. A "live" readout that never updates undermines the "everything here is live" pitch.
- **Fix:** either make points addable/removable and update the count, or remove the row.

### 🟠 P1 — `innerHTML +=` in animation/render loops (perf + latent bug)
- **Where:** `hero.js`, `regression.js`, `threshold.js`, `terminal.js` all build SVG/DOM via `grid.innerHTML +=` and `pointsG.innerHTML += …` inside loops, and `render()` rebuilds **all** point nodes + re-binds every listener on **every drag frame** (`regression.js`).
- **Impact:** `innerHTML +=` re-parses the entire subtree each iteration; rebinding listeners each frame is wasteful and can drop pointer captures on low-end devices. Functional today, but it's the kind of code a senior reviewer skims and dings.
- **Fix:** build strings then assign once, or use `createElementNS` for SVG. In `regression.js`, create points once and only update `cx/cy` + the line on drag; bind listeners a single time.

### 🟡 P2 — `hero.js` `setInterval` never pauses off-screen
- **Where:** `hero.js` runs a `setInterval(…, 2200)` redraw forever, even when the hero is scrolled out of view or the tab is hidden.
- **Fix:** gate on an `IntersectionObserver` and/or `document.visibilitychange`. Battery/CPU manners; also a common interview talking point.

### 🟡 P2 — Scroll handlers do layout reads without rAF batching
- **Where:** `ui.js` scroll listener reads `scrollHeight`/`innerHeight` and writes `navProgress.style.width` directly on every scroll event. It's `{passive:true}` (good) but still forces layout on the write path.
- **Fix:** wrap the DOM write in `requestAnimationFrame` and cache the document height (recompute on resize), avoiding layout thrash on fast scroll.

### 🟡 P2 — Two full copies of the marquee content in markup
- **Where:** `index.html` marquee duplicates the entire keyword span list twice for the loop. Fine visually, but it's hand-maintained duplication — edit one, forget the other, and the loop seam becomes visible.
- **Fix:** generate the second copy in JS (clone the first track's children), so the content has one source.

### 🟡 P2 — `role="group"` theme switcher isn't a real toggle group for AT
- **Where:** theme buttons are plain `<button>`s toggling an `active` class; screen readers get no "pressed"/"selected" state. (Covered functionally in §8.)

### ⚪ P3 — `console`/whitepaper/terminal theme flash on load
- **Where:** `theme.js` reads `localStorage` and calls `setTheme` at script execution, but the document ships with `data-theme="console"` hardcoded on `<html>`. A visitor who last chose "terminal" sees a **console→terminal flash** on every load because the stylesheet paints before `theme.js` runs.
- **Fix:** inline a tiny blocking `<script>` in `<head>` that sets `data-theme` from `localStorage` *before* first paint (a standard anti-FOUC snippet). Small touch, very "senior."

### ⚪ P3 — No `favicon`, no web-app manifest, no theme-color meta
- Browser tab shows a blank/default icon. Add a favicon (even a mono "/d" glyph), `theme-color`, and optionally a manifest.

### ⚪ P3 — `console.log`-free but no error boundaries
- If any `getElementById` returns null (e.g. markup edited), the IIFEs throw and silently kill that module with no user-visible fallback. Consider defensive guards so one broken module can't blank the section.

---

## 6. DESIGN, VISUAL & INTERACTION POLISH

Benchmarked against the two reference sites' actual DNA (AXIOMA's living-math
interactivity; /dev/log's premium micro-interaction craft). The build captured
the *layout* and *palette* of that DNA but missed much of the *motion polish*
that makes both references feel alive.

### 🟠 P1 — The three themes aren't equally finished
- **Console** (dark) is clearly the design target and looks great. **Whitepaper** (light) and **Terminal** (neon) were palette-swapped but not *art-directed*:
  - **Whitepaper:** on a cream bg, the faint `--border` grid, glow blobs, and low-contrast muted text lose the intentionality they have on dark. The lime→amber accent works, but shadows tuned for dark (`rgba(0,0,0,0.3)`) look muddy on cream.
  - **Terminal:** the neon palette needs the signature **CRT scanline** treatment the reference's cyber theme has (`body::before` repeating-linear-gradient) to feel like a *theme* and not just "console with different variables." Right now it's the least differentiated of the three despite being the most visually promising.
- **Fix:** treat each theme as a first-class design, not a variable swap. Per-theme shadow colors, per-theme glow opacity, and a scanline/CRT layer for Terminal. Screenshot all three side by side and tune until each looks *chosen*.

### 🟠 P1 — Missing the micro-interactions that make the references feel premium
The reference teardown catalogs dozens of small touches. The build has the basics
(hover-lift cards, reveal-on-scroll, nav progress) but is missing the ones that
create the "alive" feeling:
- **No animated stat count-up.** /dev/log counts its stats up on load with cubic ease-out. Here the hero stats (`60K+`, `0.99`, `18%`, `110x`) are static text. Animating them counting up on first view is high-impact, low-effort.
- **No mouse-follow glow** in the hero (the reference has a 700px radial glow tracking the cursor). The float-dots drift but don't respond to the user.
- **No `theme-anim` transition on load**, and the theme transition only covers `background-color/color/border-color` (`base.css`) — the reference transitions `fill` and `box-shadow` too, so SVGs and shadows snap instead of easing during a theme switch.
- **No spring/overshoot easing.** Both references lean on `cubic-bezier(0.34,1.56,0.64,1)` for a bouncy, personable feel. This build uses `cubic-bezier(0.2,0.8,0.2,1)` (smooth but flat) everywhere. A little overshoot on cards/buttons/toasts adds personality.
- **No custom scrollbar, no `::selection` styling.** /dev/log themes both. Cheap wins that make the whole site feel considered.
- **Fix:** add count-up, hero cursor-glow, richer theme transition, selective spring easing, themed scrollbar + selection. These are a day of work and they're most of the perceived gap between "template" and "crafted."

### 🟠 P1 — The hero visual is ambient noise, not a hook
- The hero SVG is a regression line that jitters via random drift every 2.2s. It's *fine*, but it's not a **hook** — it doesn't invite interaction, and (like Module 01) regression isn't actually his signature work. AXIOMA's hero blob is mesmerizing *and* signature; /dev/log's typewriter is *inviting*.
- **Fix:** make the hero visual either (a) genuinely interactive (a teaser of the flagship Collections Desk or Demand Map — hover to perturb), or (b) a signature motion piece with more craft than random jitter (e.g. points settling toward a fit with eased motion, not `Math.random()` per tick). Bonus: a **typewriter eyebrow** cycling through his identities ("AI Data Specialist" / "collections modeler" / "RAG builder") would echo /dev/log's most inviting mechanic.

### 🟡 P2 — Typographic + spacing nits
- **`opsz` on small serif text:** `.font-display`/`.section-title` hardcode `font-variation-settings:'opsz' 144` (the *display* optical size) even where Fraunces renders at 19–22px (`.timeline-role`, `.project-title`, `.edu-degree`, `.about-card .value`). Optical size 144 is meant for huge headlines; on small text it's slightly too delicate. Use a smaller `opsz` (~20–40) for sub-30px serif.
- **Number-in-body-font violations:** the brief's single most important type rule is *"numbers are NEVER in the body font."* Mostly followed, but audit spots like the CGPA "8.77" context and any inline stat in prose to ensure mono is used.
- **`.hero h1` mobile clamp:** at 560px it's forced to `44px` via an override that *also* fights the `clamp()`; verify no awkward mid-width jump.
- **Section number continuity:** About is `00`, Skills `01`… but the Playground *internally* restarts at `01 — THE MODEL` while the section itself is `04 — PLAYGROUND`. Two competing numbering systems on one screen is mildly confusing. Consider `04.1, 04.2…` or distinct labels.
- **Marquee is `aria-hidden` but also the only place some skills are emphasized** — fine, but ensure nothing meaningful is *only* in the marquee.

### 🟡 P2 — Card and grid rhythm
- Projects are a rigid 2-col grid of equal cards; the **flagship debt-recovery project looks identical to the bundled "Quant Lab" case studies.** Visual hierarchy should signal which projects matter. Consider a **featured first card** (full-width, with a screenshot) and smaller cards below.
- Cert cards, edu cards, and about-side cards all share near-identical styling, making the page feel same-y in the lower half. Introduce a little variety (or a different layout for at least one).

### 🟡 P2 — Empty/again states
- The quiz "Restart ↻" and cascade "Pipeline complete" are the only completion states; most modules have no satisfying "you finished exploring" payoff. The references reward completion (toasts, confetti-adjacent flashes). Small dopamine matters on an interactive site.

### ⚪ P3 — Iconography
- Font Awesome solid icons are fine but generic. A couple of custom inline SVGs (especially for the theme toggle and the logo) would lift the brand.
- The IBM cert uses `fa-brands fa-ibm`; verify all brand icons render in the installed FA version (some brand glyphs move between releases).

---

## 7. CONTENT, COPY & INFORMATION ARCHITECTURE

The voice is the site's strongest non-visual asset — mostly it nails the brief's
"blunt, numbers-first, zero fluff" mandate. Remaining issues:

### 🟠 P1 — Projects are told, not shown
- Every project is **one paragraph of prose and nothing else** — no screenshot, no diagram, no metric visualization, no demo, and (currently) a dead link. For a *visual* field like DS/ML, this is the biggest content gap. A collections dashboard, a Folium heatmap, a confusion matrix, a RAG architecture diagram — these are the artifacts that prove the work. Their absence is conspicuous.
- **Fix:** every project card gets at least one real image (screenshot or diagram). The top 2–3 get a dedicated deep-dive (see §11 case studies).

### 🟠 P1 — No dates/《recency》signals on projects
- Experience has dates; projects don't. A reviewer can't tell what's current vs. two years old. Recency matters (RAG work from 2025 >> a 2022 CRUD app).
- **Fix:** add a small mono date/updated chip per project.

### 🟡 P2 — The About section buries the lede slightly
- It opens strong ("The degree says commerce. The actual work says AI Data Engineer.") but then runs long. The DevsCrest co-founder + 180DC + venture pile-up in one column is dense. Consider tightening to the 3 strongest sentences and moving the rest to Experience.

### 🟡 P2 — Some copy over-claims in ways §4 flags
- "the models that decide which face walks through the door" (hero) is punchy but slightly oversells an attendance demo as access-control. "Production ML pipelines in practice" — ensure "production" is defensible (did these actually run in production, or are they portfolio projects? "Production-grade" is safer if the latter).

### 🟡 P2 — Contact section is thin
- "If the numbers look right to you, I'd be glad to walk through any of this in detail." is good, but there's no **clear next step** beyond email/phone. No calendar link, no "currently open to [internships/roles]" availability signal, no location/timezone for remote work. Recruiters want to know *are you available and for what.*
- **Fix:** add an availability line ("Open to ML/DS internships · Remote or Delhi · can start [when]") and optionally a scheduling link.

### 🟡 P2 — Achievements section is an afterthought
- Two chips ("Won Case Competitions…", "Best Pitch Award ₹10K"). "Won Case Competitions at SRCC, Hindu & KMC" is vague (which competitions? what placement?). Specifics or cut it.

### ⚪ P3 — Nav/IA
- Nav lists 7 sections but omits **Education** and **Achievements** (they exist but aren't linked). Either add them or intentionally fold them.
- No "back to top," no active-section highlighting in the nav as you scroll (a standard polish the nav-progress bar hints at but doesn't deliver).
- The logo `/devansh` links to `#` (top) — fine, but consider it should also be the "home" affordance on a one-pager.

### ⚪ P3 — Microcopy opportunities (the brief invited "desi touch where natural")
- The 404-page / easter-egg register the brief mentions doesn't exist (it's a one-pager with no 404). The footer command is the only playful terminal moment. Room for one or two more tasteful ones (e.g. a `console.log` easter egg in devtools, a Konami-style theme unlock).

---

## 8. ACCESSIBILITY

DS/AI teams increasingly care about this, and it's cheap signal. Current state is
"basic ARIA present, real semantics thin."

### 🟠 P1 — Interactive SVG modules are keyboard-inoperable
- The regression drag, threshold slider (slider itself is OK — native range), DBSCAN (future), and cascade rely on pointer events. Keyboard users can't drag points or reveal steps. The brief explicitly asked for "keyboard-operable theme toggle and quiz."
- **Fix:** make draggable points focusable (`tabindex`) and movable via arrow keys; make cascade steps real `<button>`s (they're `<div>`s with click handlers now — not keyboard/AT accessible).

### 🟠 P1 — Theme toggle doesn't expose state to assistive tech
- Buttons toggle a class but have no `aria-pressed`/`aria-checked`. A screen-reader user can't tell which theme is active.
- **Fix:** use `aria-pressed="true|false"` (or a radgroup with `aria-checked`) synced in `theme.js`.

### 🟠 P1 — No `prefers-reduced-motion` support
- Both reference sites honor `@media (prefers-reduced-motion: reduce)`. This build has **marquee, drift, blink, typewriter, count-up (future), reveal** all running unconditionally. Users with vestibular sensitivity get no relief.
- **Fix:** add the reduced-motion media query to disable/park animations, and gate JS-driven motion (marquee clone, hero interval, terminal typing) on `matchMedia('(prefers-reduced-motion: reduce)')`.

### 🟡 P2 — Color contrast in Whitepaper/Terminal themes
- `--muted` on `--bg` needs a contrast check in all three themes, especially Whitepaper (`#6b6358` on cream) and Terminal (`#4e9c7c` on near-black). Likely borderline for WCAG AA on small text.
- **Fix:** verify each theme's muted/border text hits ≥4.5:1 for body, ≥3:1 for large text; nudge tokens as needed.

### 🟡 P2 — Focus states are default/invisible
- No visible custom `:focus-visible` styling on nav links, buttons, pills, or cards. Keyboard focus is hard to track.
- **Fix:** add a consistent accent `:focus-visible` outline across interactive elements.

### 🟡 P2 — SVG semantics
- The SVGs have `aria-label`s (good) but the *live readouts* (R², precision, confusion counts) update silently. A screen-reader user dragging a slider hears nothing change.
- **Fix:** mark readout regions `aria-live="polite"` so metric changes are announced.

### 🟡 P2 — Heading order & landmarks
- Verify a single `<h1>` (hero) and no skipped levels; module titles are `<h3>` inside a section whose title is `<h2>` — OK, but the playground sub-`section-num`s aren't headings, fine. Add `<main>` landmark wrapping the sections (currently sections sit directly in `<body>`), and a skip-to-content link.

### ⚪ P3 — `alt`/`desc` for meaningful graphics; `lang` on any Hindi microcopy.

---

## 9. PERFORMANCE

The brief targets **Lighthouse 90+ mobile.** Current build will likely miss it,
mostly from CDN choices, not app code.

### 🟠 P1 — Tailwind loaded via the CDN runtime (`cdn.tailwindcss.com`)
- **Problem:** that script is the **JIT compiler running in the browser** — it ships a large JS payload and generates CSS at runtime. It's explicitly "not for production" per Tailwind's own docs. It blocks and bloats. And notably, **this site barely uses Tailwind** — nearly all styling is hand-written CSS (now in `css/`). You're paying a big tax for a few utility classes.
- **Fix:** drop the Tailwind CDN entirely and replace the handful of utility classes with real CSS (or keep a tiny hand-written utility file). This is likely the single biggest Lighthouse win available.

### 🟠 P1 — Render-blocking font + icon CDNs, no `font-display` control beyond `&display=swap`
- Three font families with many weights (Fraunces has a huge variable range requested) + the full Font Awesome CSS from cdnjs. That's a lot of blocking network before first paint.
- **Fix:** subset fonts to the weights actually used; self-host or preload the critical ones; replace Font Awesome (huge) with a handful of inline SVG icons (the site uses maybe ~15 glyphs — the full FA is massive overkill).

### 🟡 P2 — No lazy-loading / deferral of below-the-fold work
- All five playground IIFEs run on load and build DOM immediately even though they're far below the fold. The terminal/cascade already use observers to *start animations*, but the setup work isn't deferred.
- **Fix:** initialize heavy modules on first scroll-into-view (`IntersectionObserver`), per the brief's "lazy-load below-the-fold SVG interactions, defer non-critical JS."

### 🟡 P2 — `will-change`/compositing not set for animated layers
- Marquee, float-dots, drift use transforms (good) but without `will-change`, and blur(60px) on the float-dots is expensive on mobile GPUs.
- **Fix:** add `will-change: transform` to animating layers; reduce blur radius or size on small screens.

### 🟡 P2 — Layout thrash on scroll (see §5) and forever-running hero interval (see §5).

### ⚪ P3 — No caching headers / asset versioning (deploy-time concern), no image pipeline yet (there are no images — but once §7 adds them, they must be sized/compressed/`loading="lazy"`).

---

## 10. SEO, META & SHAREABILITY

### 🟠 P1 — Open Graph is incomplete; link previews will look broken
- `index.html` has `og:title`, `og:description`, `og:type` — but **no `og:image`, no `og:url`, no Twitter Card tags.** Shared on LinkedIn/Twitter/WhatsApp (where a portfolio actually spreads), the preview will be a bare text link with no image. For a *design* portfolio, a missing preview image is self-defeating.
- **Fix:** add a designed `og:image` (1200×630 — the hero with name + tagline), `og:url`, `twitter:card=summary_large_image`, `twitter:title/description/image`.

### 🟡 P2 — No structured data (JSON-LD `Person`)
- Google rich results and AI answer engines increasingly use `schema.org/Person`. A portfolio is the canonical use case (name, jobTitle, alumniOf, sameAs socials, knowsAbout skills).
- **Fix:** add a `Person` JSON-LD block. Cheap, future-proofs discoverability.

### 🟡 P2 — Thin/duplicative meta; no canonical; no sitemap/robots
- `<title>` is good. But no `<link rel="canonical">`, no `robots`/`sitemap.xml` (trivial for one page), no `meta name="author"`, no keywords/description tuned for "Devansh Srivastava" + role searches.
- **Fix:** add canonical, a one-URL sitemap, robots.txt, author meta.

### ⚪ P3 — `lang="en"` only; no hreflang (fine unless multilingual), no `theme-color` (also §5).

---

## 11. WHAT THE SITE IS MISSING ENTIRELY

The gaps that separate a *good portfolio* from a *standout* one. None of these
exist today.

### 🔴 P0 — Depth. There is no floor beneath the surface.
- Every project is a paragraph and a (dead) link. There are **no case studies, no
  screenshots, no code, no writing, no live demos.** A curious reviewer who wants
  to go deeper has *nowhere to go.* The site is all lobby, no building.
- **Fix (highest ROI content work):** build **2–3 real case-study pages** (or
  expandable deep-dives) for the flagship projects — debt recovery, RAG, demand
  map. Structure: Problem → Data → Approach → **the key decision & tradeoff** →
  Result → What I'd do next. Include real artifacts (charts, matrices, diagrams,
  code snippets). *This* is what proves competence at the level DS/AI hiring
  demands. One excellent case study outweighs the entire current Playground.

### 🟠 P1 — A live, working artifact
- The strongest thing a DS/AI portfolio can have is *something running.* The
  rebuilt **Ask My Work** RAG module (§2.3-B) or **Demand Map** (§2.3-C) is that
  artifact. Right now there is zero live ML on a site whose whole pitch is "touch
  live models."

### 🟠 P1 — Writing / thought leadership
- No blog, no notes, no "how I think." /dev/log's entire identity is *writing.*
  Even 2–3 short technical posts ("Why 0.99 AUC is a red flag, and how I caught
  leakage in my collections model" — turning §4's biggest liability into a
  *strength*) would demonstrate communication skill, which is the #1
  differentiator among technically-similar candidates.

### 🟠 P1 — Social proof
- No testimonials, no recommendations, no "as seen at," no links to the actual
  competition results/certificates. Claims with zero corroboration read as
  claims. Even one LinkedIn recommendation quote or a photo from the IIT Kanpur
  pitch win adds credibility the prose can't.

### 🟡 P2 — A real résumé PDF (see §5) and a proper "Now" / availability state (see §7).

### 🟡 P2 — Analytics
- No privacy-friendly analytics (Plausible/Umami). You'll have no idea which
  projects get attention or where drop-off happens. For a portfolio you're
  iterating, that's flying blind.

### 🟡 P2 — 404 page / error states / offline
- One-pager with no 404, no service worker. The brief's playful register (404,
  easter eggs) is unrealized.

### ⚪ P3 — Dark/light *system* preference detection (`prefers-color-scheme`) on first visit before localStorage exists; PWA installability; print stylesheet for the résumé view.

---

## 12. PRIORITIZED ACTION PLAN

The order that maximizes credibility-per-hour. Do them top-down.

### Phase 0 — Stop the bleeding (a few hours, do today)
These are actively costing you credibility right now.
1. **Fix the "0.99 AUC" claim** → honest number + leakage-audit clause everywhere it appears (hero, About, project card, terminal). *(§4)* — highest-leverage single edit on the site.
2. **Fix all 8 dead "View Repo" links** → real repo URLs, or remove/relabel. Verify the GitHub handle. *(§5)*
3. **Fix the résumé button** → ship a real `assets/resume.pdf`, make buttons `download` links, delete the generated-view code. *(§5)*
4. **Delete the Quiz.** *(§3)*
5. **Reframe the shakiest claims** → job title vs. work, drop "including Google," recalibrate the "110x ROI" hero stat, tone "CTR lift." *(§4)*

### Phase 1 — Make the proof real (the core of the whole effort)
6. **Rebuild the Playground into 3 honest modules + fixed cascade:** Collections Desk, Ask My Work (RAG), Demand Map (DBSCAN). Seed all data; label illustrative data honestly. *(§2)*
7. **Add depth:** 2–3 real case-study deep-dives with actual screenshots/diagrams/charts for the flagship projects. *(§11)*
8. **Show, don't tell, on project cards:** a real image on every card; feature the flagship; add dates. *(§6, §7)*

### Phase 2 — Make it feel premium (the craft gap vs. the references)
9. **Micro-interactions:** stat count-up, hero cursor-glow, richer theme transition (fill+shadow), selective spring easing, themed scrollbar + `::selection`. *(§6)*
10. **Finish all three themes** as first-class designs (per-theme shadows/glow, Terminal scanlines). *(§6)*
11. **Rework the hero visual** into a hook (interactive teaser or crafted signature motion + typewriter eyebrow). *(§6)*
12. **Accessibility pass:** keyboard-operable modules, `aria-pressed` toggle, `prefers-reduced-motion`, focus-visible, `aria-live` readouts, `<main>` + skip link, contrast fixes. *(§8)*

### Phase 3 — Make it fast & findable
13. **Drop the Tailwind CDN runtime** and the full Font Awesome; inline the ~15 icons; subset/self-host fonts. *(§9)*
14. **Defer below-the-fold module init; fix scroll thrash and the forever-running hero interval; add anti-FOUC theme script.** *(§5, §9)*
15. **Complete OG/Twitter/JSON-LD/canonical/sitemap; add a designed `og:image`.** *(§10)*

### Phase 4 — Make it a platform, not a page
16. **Add writing** (2–3 technical posts; lead with the leakage-audit story). *(§11)*
17. **Add social proof** (a recommendation quote, competition proof, cert links). *(§11)*
18. **Add availability/"Now" state, a scheduling link, and privacy-friendly analytics.** *(§7, §11)*
19. **Playful register:** 404 page, a tasteful easter egg or two, devtools `console.log` greeting. *(§7)*

### The single sentence to remember
> **Make every number defensible and every interaction real** — then the site
> stops *claiming* Devansh is the strongest DS/AI candidate in the room and starts
> *demonstrating* it, which is the only thing that actually wins the interview.

---

*End of report.*

