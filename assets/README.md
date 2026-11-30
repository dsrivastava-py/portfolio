# assets/

Static files served alongside the site.

## Resume PDF

There is no resume PDF here on purpose. The resume buttons open `resume.html` (print to PDF). To offer a direct
download, drop your latest PDF as `assets/resume-latest.pdf` and link it from `index.html`. PDFs are served with
`must-revalidate`, so replacing the file is picked up without renaming. The old PDF is kept in
`docs/planning/resume-old.pdf` and is not deployed.

## Project thumbnails

`thumbs/<slug>.webp` are 1280x720 thumbnails used on each project card and as the
hero of the matching case study. ChanakyaOS and Sanjaya wrap real screenshots
(`chanakya-hero.png`, `sanjaya-today.png`); the others are rendered from the
real data in each repo (loan buckets, demand points, transcript chunks, monthly
sales, scorecard bands). To replace one, drop a 1280x720 WebP at the same path.

| File | Notes |
|---|---|
| `chanakya-hero.png` | Screenshot of the live ChanakyaOS hero (captured from chanakya-os.vercel.app) |
| `resume-latest.pdf` | Latest resume, generated from `resume.html` |


## Other

- `favicon.svg` - the `/d` glyph tab icon.
- `og-image.svg` - 1200×630 social-share preview. For maximum compatibility on
  older link-preview crawlers, export it to `og-image.png` and update the
  `og:image` / `twitter:image` URLs in `index.html`.
