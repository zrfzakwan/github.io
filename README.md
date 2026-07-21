# Selamat Hari Merdeka — The MIMOS Journey

A Hari Merdeka (Malaysia Independence Day) tribute website telling the story of
**MIMOS's journey in helping the nation**, through a short scroll-driven timeline.

The design takes its mood from cinematic, scroll-driven brand storytelling
(inspired by [brand.ivress.co.jp](https://brand.ivress.co.jp/en/)) — a dark,
elegant base with tasteful *Jalur Gemilang* (red / blue / gold) accents and
smooth reveal-on-scroll animations.

## Files
- `index.html` — the page (hero → narrative intro → timeline → Merdeka closing)
- `styles.css` — dark cinematic theme + responsive timeline
- `script.js` — scroll-reveal, progress bar, subtle parallax (respects
  `prefers-reduced-motion`)
- `assets/` — drop the MIMOS logo here as `mimos-logo.png` (see `assets/README.md`)

## Run locally
```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

No build step and no external dependencies — the site is fully self-contained.

## Notes
Timeline content is adapted from public sources (mimos.my, Wikipedia). This is a
celebratory tribute, not an official MIMOS publication.
