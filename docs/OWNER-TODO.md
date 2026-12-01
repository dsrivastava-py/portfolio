# Owner to-do (not served)

Open questions only the site owner can answer. This file is listed in `.vercelignore`, so it is not deployed.

| # | File and line | Question | Status |
|---|---|---|---|
| 1 | `index.html` contact form | Fill the EmailJS keys in `js/config.js` and set `enabled: true`. If you change the SDK version, recompute `sdkIntegrity`. | **Open** |
| 2 | `index.html` certifications | The Google AI Studio (HCL GUVI) certificate is on the site but not on the latest resume. Keep or remove it. | **Answered: Keep it** (confirmed iter 4) |
| 3 | `assets/resume-latest.pdf` | Generated from `resume.html`. If you change the resume, regenerate it (print `resume.html` to PDF) and replace the file. | **Open** |
| 4 | Education section | Confirm you want Class XII (94.20%) and Class X (93.60%) shown publicly. | **Answered: Yes, show them** (confirmed iter 4) |
| 5 | Clients section, hero stat, `js/wins.js` | Confirm the wording "3 non-profit clients" for the 180 Degrees Consulting work. | **Answered: Yes, confirmed** (confirmed iter 4) |
| 6 | Clients section, wins, experience | Confirm StillFresh (Goodception Consumer Products LLP, MAXMIN) may be named publicly. | **Answered: Yes** (confirmed iter 4) |
| 7 | `js/wins.js` stillfresh | Teammates and the certificate signer are not named, pending consent. Tell me which names you want shown, if any. | **Answered: Ansh Sharma, Kumar Aryan, Taranpreet Singh, Devansh Srivastava** — now in wins.js |
| 8 | `assets/wins/` | The image files you wanted used are not in the repository, so the site shows placeholders. Add them with the exact filenames below. | **Partial** — SVG placeholders created for technofair-*.jpg and new competition cards; real photos still needed for tie-up-*, stillfresh, 180dc, fic, eneur, computer-carnival |
| 9 | `js/wins.js` case-competition, marketing-maestro | Detail text was trimmed to what the certificates state. Add any extra facts you want. | **Answered and applied** (iter 4) — full GTM stories, team names, competition context added |

## Answers applied in iteration 4

- **Inter Campus Case Competition**: LearnMAX EdTech brand, Team Ansh Sharma + Ansh Mahajan + Devansh Srivastava. Full GTM story written into `js/wins.js`.
- **Marketing Maestro (DTU Bizmark'25)**: TACX organic skincare brief. Team "The Strategy Syndicate" (KMC). Full brand strategy story written in. Added thumbnail SVG at `assets/wins/tacx-marketing-maestro.svg`.
- **Sanrakshak AI**: New win entry added. AI crowd safety B-Plan, Team Re-Union (Devansh Srivastava KMC, Devansh Ojha GU, Shaurya Singh BVCOE). Added thumbnail SVG at `assets/wins/sanrakshak-ai.svg`.
- **Computer Carnival host**: Corrected to "PCVN School and Dainik Jagran" in `js/wins.js`.
- **Technofair host/date**: "Shree Sanatan Dharm Education Centre, 4 and 5 August 2023" — already correct. SVG placeholder images created for technofair-core-team.jpg, technofair-certificate.jpg, technofair-stage.jpg.
- **TYE-UP team name**: "Gully Mart" — already correct in `js/wins.js`.
- **StillFresh team names**: Now shown — Ansh Sharma, Kumar Aryan, Taranpreet Singh, Devansh Srivastava.

## Wins photos and certificates still needed

Size: about 1600px wide, under 400 KB each. Use the exact filenames. Any missing file shows a themed "Photo coming soon" placeholder (technofair files now show styled SVG placeholders instead). To add more photos, edit `js/wins.js`.

| File in `assets/wins/` | What it shows | Status |
|---|---|---|
| `tie-up-team.jpg` | Team Gully Mart at the TYE-UP B-Plan Competition, IIT Kanpur | Needed |
| `tie-up-certificate.jpg` | Best Elevator Pitch certificate | Needed |
| `tie-up-cheque.jpg` | The INR 10,000 prize cheque | Needed |
| `case-competition.png` | Optional. The site uses assets/cert-case-competition.png today | Optional |
| `learnmax-case.svg` | LearnMAX EdTech case — branded thumbnail | Done (SVG) |
| `stillfresh-completion.png` | StillFresh Certificate of Completion, 2 June 2025 | Needed |
| `180dc-excellence.jpg` | 180 Degrees Consulting KMC Certificate of Excellence | Needed |
| `fic-merit.jpg` | Finance and Investment Cell KMC Certificate of Merit | Needed |
| `eneur-completion.jpg` | Eneur Certificate of Completion, Entrepreneurship Cell KMC | Needed |
| `technofair-core-team.jpg` | Technofair 2023 core team photo | SVG placeholder present |
| `technofair-certificate.jpg` | Technofair 2023 certificate of recognition | SVG placeholder present |
| `technofair-stage.jpg` | Stage photo from Technofair 2023 | SVG placeholder present |
| `computer-carnival-2022.jpg` | Computer Carnival, first in Pixeyes, 24 Sep 2022 | Needed |
| `computer-carnival-photo-alchemy.jpg` | Photo Alchemy first position certificate (Class XII) | Needed |
| `kmc-campus.jpg` | Kirori Mal College campus, wide shot for the Education banner | Needed |
| `iit-madras-campus.jpg` | IIT Madras campus, wide shot for the Education banner | Needed |
| `iit-kanpur-campus.jpg` | IIT Kanpur campus, wide shot for the Education banner | Needed |
| `sanrakshak-ai.svg` | Sanrakshak AI brand thumbnail (green/yellow) | Done (SVG) |
| `tacx-marketing-maestro.svg` | TACX organic skincare brand thumbnail (mauve/botanical) | Done (SVG) |
