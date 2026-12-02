# Akru City website: build notes

Static site (plain HTML / CSS / JS, no build step, no external runtime dependencies). Fonts (Cormorant Garamond, Manrope) are self-hosted in `site/fonts/`.

Location: `/cursor/stores/self/site/` (entry point `index.html`).

## Pages

| Page | File | Contents |
|---|---|---|
| Home | `index.html` | Cinematic hero ("Own a Piece of Tomorrow. Today.", ₹9,999 per sq. yd., Explore Project / Download Brochure), three-point strip, "Your Land. Your Legacy.", visual story (4 image directions), pricing teaser with quick-size chips, explore cards, CTA |
| About | `about.html` | Project description, facts table, placeholders for developer / approvals |
| Why Dholera | `why-dholera.html` | Location intro, infrastructure placeholders (roads, airport, industrial facilities) |
| Master Plan | `master-plan.html` | Plan placeholder + interactive plot selector wired to the pricing engine and calculator |
| Pricing | `pricing.html` | The working price calculator, reference table of illustrative sizes, disclaimer |
| Book a Site Visit | `book-site-visit.html` | Optional lead form (name, phone, email, city, consent), contact placeholders |

Shared: sticky green header with persistent "Book Site Visit", footer with disclaimer, and a mobile bottom bar (Call / WhatsApp / Brochure / Site Visit).

## How to run

```bash
cd /cursor/stores/self/site
python3 -m http.server 8000      # then open http://localhost:8000
```

Opening `index.html` directly also works. `internal/akru-site/build_pages.py` (optional) regenerates the HTML pages from templates, since header and footer are duplicated per page.

## Design system as implemented

- Colours exactly as specified (#103B32, #C9A96E, #F8F5EE, #202824, #DCE5DC, #FFFFFF); ivory, green and sage alternate, gold is used for buttons and accents.
- Cormorant Garamond for headings (48-72 px desktop), Manrope for body (16-18 px), labels and numerals (Manrope semibold for prices).
- 8 px spacing scale, 64-96 px section spacing, gold primary / green or outlined secondary buttons.
- Gentle fade reveals, restrained hero parallax, all disabled under `prefers-reduced-motion`.
- Accessibility: skip link, landmarks, `aria-current`, labelled controls, `aria-live` result and error regions, visible focus rings, 48 px touch targets, keyboard-operable menu (Esc closes).

## Calculator (pricing.html)

- Single pricing source: `site/js/config.js` (`AKRU_CONFIG.pricing`); logic in `js/pricing-engine.js`. The calculator, master plan, reference table, WhatsApp text and PDF all read from it.
- BSP = area × ₹9,999; PLC = area × ₹1,000 only for Preferential; development charges `method: "unset" | "perSqYd" | "fixed"`. When `unset`, shows "Additional", label "Estimated subtotal + development and statutory charges", and never treats it as zero. Statutory charges are listed separately as "Separate".
- Quick sizes 117, 150, 171.94, 200, 250, 300 plus custom decimal area; instant recalculation; invalid input (empty, 0, negative, non-numeric, above `maxArea`) shows an error and clears the result. Indian digit grouping, two decimals only where needed.
- Download Cost Sheet: generated client-side PDF (customer name optional, date, plot ID, area, rate, category, BSP, PLC, development charges, subtotal, disclaimer, contact). Share on WhatsApp: message with the actual selected values.
- Request Payment Plan / Book a Site Visit / Request Callback open the enquiry form pre-filled with the estimate. Calculations are never gated.

### Verification performed

Headless Chrome at 1440 px and 390 px; no console errors, no horizontal overflow on all 6 pages. Calculator results against the PDF reference values:

| Input | Result |
|---|---|
| 200 sq. yd. standard | ₹19,99,800 + charges (matches) |
| 200 sq. yd. preferential | ₹21,99,800 + charges (matches; PLC ₹2,00,000) |
| 117 sq. yd. standard | ₹11,69,883 + charges (matches) |
| 171.94 standard / preferential | ₹17,19,228.06 / ₹18,91,168.06 + charges |
| `abc`, `-3`, `0`, empty | Error message, PDF disabled |
| Configured dev charges (Node check, ₹500/sq. yd. or ₹1,00,000 fixed) | Total computed correctly; label changes to "Estimated total" |

Also checked: PDF opens and text content is correct; WhatsApp URL carries the selected values; master plan (`?demo=1`) selection flows into the calculator (area, plot ID, category); form validation; mobile menu. A screen recording is at `/cursor/stores/self/artifacts/akru-city-site-walkthrough.webm`.

## Placeholders and unconfigured items (nothing invented)

All in `site/js/config.js` unless noted.

1. **Logo**: none supplied, so a plain typographic "AKRU CITY" wordmark is used (no invented mark). Replace when the official logo arrives.
2. **Imagery**: no project assets supplied. Hero and the 4 gallery images are schematic SVGs (`site/assets/`), labelled "placeholder / artistic impression". The hero also carries a visible "replace with approved render" label.
3. **Contact details** (phone, WhatsApp, email, address, brochure URL): empty. Call / WhatsApp / Brochure buttons fall back to the enquiry form until set.
4. **Development charges**: not configured, so shown as "Additional".
5. **Inventory / plot IDs**: not supplied. Master plan shows an "inventory not yet published" state. `master-plan.html?demo=1` loads clearly labelled `SAMPLE-xx` plots only to demonstrate the interaction. Approved master plan drawing: placeholder.
6. **Lead capture backend / CRM**: `leads.endpoint` is empty. The form validates, requires consent, captures UTM source and referrer, and POSTs JSON when an endpoint is set. While unset it reports honestly that the details were not sent (no false success).
7. **Admin controls**: a static site cannot offer a secure admin. Editing `config.js` is the single source; a real admin / CMS needs a backend.
8. **Copy**: only phrases from the PDFs were used. About, Why Dholera and facts text are intentionally thin and flagged with "Placeholder / To be supplied" tags (developer story, approvals / RERA, Dholera facts, amenities). Three short connective lines are my own wording: "See the project in person. Book a site visit and we will assist you."; "Understand the location and the infrastructure around Akru."; "Select a plot and see its area, category and price."
9. **PDF currency symbol**: the built-in PDF fonts lack ₹, so the cost sheet prints "Rs." (the site itself uses ₹). Embedding a font would fix this.
10. **Consent wording** and form field labels are mine; legal text needs approval.
11. `maxArea` (100,000 sq. yd.) is a sanity cap I added.

## Ambiguities in the documents

- Result label: the style guide says "ESTIMATED INVESTMENT", the calculator brief says "ESTIMATED SUBTOTAL". I followed the calculator brief (and its required wording "Estimated subtotal + development and statutory charges"); it switches to "Estimated total" only when development charges are configured.
- "Share on WhatsApp" with no contact number: implemented as a generic `wa.me` share (user picks the recipient). The Call / WhatsApp bottom-bar buttons need approved numbers.
- Preferential plots: "applicable preferential plots" is not defined; implemented as a user-chosen category, or the category on a master plan plot.
- Development charges "configured rate × area, or an approved fixed charge": both methods supported, neither value given.
- Plot sizes are "illustrative and editable" yet the master plan must link to real plot area; used the config inventory for this.
- Font choice is "Cormorant Garamond or Playfair Display" and "Manrope / Inter"; I used Cormorant Garamond and Manrope.
- "Download Brochure" has no file; routes to the enquiry form until `brochureUrl` is set.
- The colour-ratio guide (40/30/10/10/10) was followed approximately.
- Payment plan content is not described; the CTA only opens an enquiry.
