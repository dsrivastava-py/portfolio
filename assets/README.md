# assets/

Static files served alongside the site.

## Resume PDF

There is no resume PDF here on purpose. The resume buttons open `resume.html` (print to PDF). To offer a direct
download, drop your latest PDF as `assets/resume-latest.pdf` and link it from `index.html`. PDFs are served with
`must-revalidate`, so replacing the file is picked up without renaming. The old PDF is kept in
`docs/planning/resume-old.pdf` and is not deployed.

## Project diagrams (generated, swappable)

`diagram-*.svg` are honest, code-generated architecture schematics - **not**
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
| `chanakya-hero.png` | Screenshot of the live ChanakyaOS hero (captured from chanakya-os.vercel.app) |
| `resume-latest.pdf` | Latest resume, generated from `resume.html` |

**To swap in a real screenshot later:** export a PNG (e.g. a Streamlit dashboard,
Power BI report, or Folium heatmap), drop it in `assets/`, and change the `src`
on that card in `index.html` (and the `img` in `js/casestudy.js` for the three
flagship case studies). No other code changes needed.

## Other

- `favicon.svg` - the `/d` glyph tab icon.
- `og-image.svg` - 1200×630 social-share preview. For maximum compatibility on
  older link-preview crawlers, export it to `og-image.png` and update the
  `og:image` / `twitter:image` URLs in `index.html`.
