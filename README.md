# Akru City website

Static, responsive site for Akru City (premium residential plots near Dholera SIR, Gujarat). Plain HTML/CSS/JS, no build step.

## Run locally

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

## Structure

- `index.html`, `about.html`, `why-dholera.html`, `master-plan.html`, `pricing.html`, `book-site-visit.html`
- `js/config.js`: single editable source for pricing, contacts, inventory, lead endpoint
- `js/pricing-engine.js`, `js/calculator.js`, `js/pdf.js`: calculator logic, UI, cost sheet PDF
- `tools/build_pages.py`: optional regenerator for the shared header/footer across pages
- `docs/akru-city-website-notes.md`: what was built, placeholders, ambiguities

See the notes file for placeholders (logo, imagery, contact details, development charges, inventory, lead backend).
