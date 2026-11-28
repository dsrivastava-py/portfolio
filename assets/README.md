# assets/

Static files served alongside the site.

## resume.pdf

The **Download résumé** buttons (header + hero) link directly to `assets/resume.pdf`
via `<a href="assets/resume.pdf" download>`. Keep this file a single-page,
ATS-friendly PDF and it just works — no JS, no popup, no print step. Replace the
file to update the résumé.

## Project diagrams (generated, swappable)

`diagram-*.svg` are honest, code-generated architecture schematics — **not**
photographic screenshots (the report's #1 rule: never fabricate). Each project
card and case study references one via `<img src="assets/diagram-<name>.svg">`.

| File | Project |
|---|---|
| `diagram-debt.svg` | Debt Collection & Recovery Analytics (featured) |
| `diagram-demand.svg` | Dynamic Demand Heatmap (DBSCAN) |
| `diagram-rag.svg` | RAG Teaching Assistant |
| `diagram-face.svg` | Face Detection & Attendance |
| `diagram-railway.svg` | Railway Management System |
| `diagram-retail.svg` | Retail Sales Forecast |
| `diagram-credit.svg` | Credit Default Prediction |
| `diagram-chanakya.svg` | ChanakyaOS |

**To swap in a real screenshot later:** export a PNG (e.g. a Streamlit dashboard,
Power BI report, or Folium heatmap), drop it in `assets/`, and change the `src`
on that card in `index.html` (and the `img` in `js/casestudy.js` for the three
flagship case studies). No other code changes needed.

## Other

- `favicon.svg` — the `/d` glyph tab icon.
- `og-image.svg` — 1200×630 social-share preview. For maximum compatibility on
  older link-preview crawlers, export it to `og-image.png` and update the
  `og:image` / `twitter:image` URLs in `index.html`.
