"""Authoring helper: regenerates the static pages in /cursor/stores/self/site (shared header/footer/mobile bar).
Run: python3 build_pages.py   (output is plain HTML; the site itself has no build step)."""
import os
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")

NAV = [("about.html","About"),("why-dholera.html","Why Dholera"),("master-plan.html","Master Plan"),("pricing.html","Pricing")]

ICONS = {
 "call":'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>',
 "wa":'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.3-4.2A8 8 0 1 1 8.2 18.7z"/><path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 .8c-1-.4-1.8-1.2-2.2-2.2l.8-1-1-2z"/></svg>',
 "doc":'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/></svg>',
 "cal":'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="1"/><path d="M4 10h16M8 3v4M16 3v4"/></svg>',
}

def header(cur):
    items = "".join(f'<li><a href="{h}"{" aria-current=\"page\"" if h==cur else ""}>{t}</a></li>' for h,t in NAV)
    return f'''<a class="skip" href="#main">Skip to main content</a>
<header class="site-header">
  <div class="container">
    <a class="logo" href="index.html" aria-label="Akru City, home">
      <span class="logo__word">AKRU CITY</span><span class="logo__tag">A BOND WITH HAPPINESS</span>
    </a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu"><span></span></button>
    <nav class="nav" id="site-nav" aria-label="Primary">
      <ul>{items}</ul>
      <a class="btn btn--gold btn--sm" href="book-site-visit.html">Book Consultation</a>
    </nav>
  </div>
</header>'''

def footer():
    return f'''<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div>
        <span class="logo__word">AKRU CITY</span>
        <p>Premium residential plotted development &bull; Akru, near Dholera SIR, Gujarat</p>
        <p><strong>Your Land. Your Legacy.</strong></p>
      </div>
      <div>
        <h4>Explore</h4>
        <ul>
          <li><a href="about.html">About</a></li>
          <li><a href="why-dholera.html">Why Dholera</a></li>
          <li><a href="master-plan.html">Master Plan</a></li>
          <li><a href="pricing.html">Pricing &amp; Calculator</a></li>
          <li><a href="book-site-visit.html">Book Consultation</a></li>
        </ul>
      </div>
      <div>
        <h4>Contact</h4>
        <ul class="contact-list">
          <li><small>Phone</small><a data-contact="call" href="book-site-visit.html#enquiry"><span data-contact-text="phone">Phone number to be confirmed</span></a></li>
          <li><small>Email</small><a data-contact="email" href="book-site-visit.html#enquiry"><span data-contact-text="email">Email to be confirmed</span></a></li>
          <li><small>Site address</small><span data-contact-text="address">Address to be confirmed</span></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p class="disclaimer">This estimate is indicative and does not constitute a booking confirmation or sale agreement. Prices are subject to revision and availability. Development charges, applicable PLC, stamp duty, registration and other charges are payable as applicable. Final pricing must be confirmed by an authorised project representative.</p>
      <p>Images shown are schematic placeholders / artistic impressions, not actual project photographs or approved designs.</p>
      <p>&copy; <span data-year>2026</span> Akru City. All rights reserved.</p>
    </div>
  </div>
</footer>
<nav class="mobile-bar" aria-label="Quick actions">
  <a data-contact="call" href="book-site-visit.html?intent=callback#enquiry">{ICONS["call"]}Call</a>
  <a data-contact="whatsapp" href="book-site-visit.html?intent=whatsapp#enquiry">{ICONS["wa"]}WhatsApp</a>
  <a data-contact="brochure" href="book-site-visit.html?intent=brochure#enquiry">{ICONS["doc"]}Brochure</a>
  <a class="is-primary" href="book-site-visit.html">{ICONS["cal"]}Consultation</a>
</nav>'''

def page(fname, title, desc, cur, body, scripts=()):
    sc = "".join(f'<script src="js/{s}"></script>\n' for s in scripts)
    html = f'''<!DOCTYPE html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#103B32">
<script>document.documentElement.classList.remove("no-js")</script>
<link rel="preload" href="fonts/manrope-400-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="css/fonts.css">
<link rel="stylesheet" href="css/styles.css">
</head>
<body>
{header(cur)}
<main id="main">
{body}
</main>
{footer()}
<script src="js/config.js"></script>
<script src="js/pricing-engine.js"></script>
{sc}<script src="js/site.js"></script>
</body>
</html>
'''
    open(os.path.join(OUT, fname), "w").write(html)

def fig(img, title, cap, tag="Artistic impression (placeholder)", cls=""):
    return f'''<figure class="fig {cls} reveal"><span class="tag">{tag}</span><img src="assets/{img}-placeholder.svg" alt="Schematic placeholder: {title}" width="1200" height="800" loading="lazy"><figcaption><strong>{title}</strong>{cap}</figcaption></figure>'''

def phero(eyebrow, h1, lead):
    return f'''<section class="page-hero"><div class="container"><span class="eyebrow">{eyebrow}</span><h1>{h1}</h1><p class="lead">{lead}</p></div></section>'''

# ---------------- HOME ----------------
home = f'''<section class="hero on-dark" aria-labelledby="hero-title">
  <div class="hero__art" data-parallax role="img" aria-label="Schematic placeholder: golden-hour aerial view of a planned plotted layout"></div>
  <span class="art-label">Project image placeholder &middot; replace with approved render</span>
  <div class="container hero__inner">
    <span class="eyebrow">A Bond with Happiness</span>
    <h1 id="hero-title">Own a Piece of <em>Tomorrow. Today.</em></h1>
    <p class="hero__sub">Premium residential plots near Dholera. A thoughtful place to begin your next chapter.</p>
    <p class="price-tag"><strong class="num">&#8377;9,999 per sq. yd.</strong><span>Development charges additional.</span></p>
    <div class="btn-row">
      <a class="btn btn--gold" href="#project">Explore Project</a>
      <a class="btn btn--outline" data-contact="brochure" href="book-site-visit.html?intent=brochure#enquiry">Download Brochure</a>
    </div>
  </div>
  <div class="hero__strip"><div class="container"><ul><li>Residential plots</li><li>Strategic location</li><li>Site visit assistance</li></ul></div></div>
</section>

<section class="section" id="project" aria-labelledby="intro-title">
  <div class="container split">
    <div class="reveal">
      <span class="eyebrow">Akru City</span>
      <h2 id="intro-title">Your Land. Your Legacy.</h2>
      <p class="lead">A thoughtfully planned residential plotted development near Dholera SIR.</p>
      <p>Premium residential plots in Akru, near Dholera SIR, Gujarat &mdash; a thoughtful place to begin your next chapter.</p>
      <div class="btn-row"><a class="btn btn--green" href="about.html">About Akru City</a><a class="btn btn--outline" href="master-plan.html">View Master Plan</a></div>
    </div>
    {fig("entrance","Project image","Architectural render / site photo. Replace with the approved entrance design.","Placeholder",cls="fig--tall")}
  </div>
</section>

<section class="section section--sage" aria-labelledby="pillars-title">
  <div class="container">
    <div class="center reveal"><span class="eyebrow">At a glance</span><h2 id="pillars-title">Residential plots. Strategic location. Site visit assistance.</h2></div>
    <div class="grid-3" style="margin-top:48px">
      <article class="card card--white reveal"><div class="num-big">01</div><h3>Residential plots</h3><p>A thoughtfully planned residential plotted development near Dholera SIR.</p></article>
      <article class="card card--white reveal"><div class="num-big">02</div><h3>Strategic location</h3><p>Akru, near Dholera SIR, Gujarat.</p><a href="why-dholera.html">Why Dholera &rarr;</a></article>
      <article class="card card--white reveal"><div class="num-big">03</div><h3>Site visit assistance</h3><p>See the project in person. Book a consultation and we will assist you.</p><a href="book-site-visit.html">Book Consultation &rarr;</a></article>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="story-title">
  <div class="container">
    <div class="reveal" style="max-width:720px"><span class="eyebrow">Visual story</span><h2 id="story-title">A place to begin your next chapter</h2>
    <p class="note-box"><span class="placeholder">Placeholder imagery</span> Schematic compositions only &mdash; not actual project photographs or approved designs. Replace with original project assets, approved renders and authentic or licensed images.</p></div>
    <div class="grid-4" style="margin-top:40px">
      {fig("entrance","Cinematic entrance","Golden-hour light, stone or brick, elegant signage.")}
      {fig("aerial","Aerial master plan","Neat plots, road network and greenery.")}
      {fig("villa","Future home concept","Natural materials, garden and a calm residential mood.")}
      {fig("infrastructure","Dholera infrastructure","Roads, airport and industrial facilities.")}
    </div>
  </div>
</section>

<section class="section section--green on-dark" id="pricing-teaser" aria-labelledby="price-title">
  <div class="container price-hero">
    <div class="reveal">
      <span class="eyebrow">Clear pricing</span>
      <h2 id="price-title">Calculate Your Plot Price</h2>
      <p class="big-price num">&#8377;9,999 <small>/ sq. yd.</small></p>
      <p class="lead">Development charges additional. Calculate instantly &mdash; no details required.</p>
      <a class="btn btn--gold" href="pricing.html#calculator">Open the Price Calculator</a>
    </div>
    <div class="reveal">
      <p class="label" style="color:var(--gold)" id="quick-label">Select plot area (sq. yd.)</p>
      <div class="chips" role="group" aria-labelledby="quick-label" id="home-chips"></div>
      <p class="help" style="color:var(--sage)">Sizes are illustrative and editable.</p>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="explore-title">
  <div class="container">
    <h2 id="explore-title" class="reveal">Explore Akru City</h2>
    <div class="grid-3" style="margin-top:32px">
      <article class="card reveal"><h3>Why Dholera</h3><p>Understand the location and the infrastructure around Akru.</p><a class="btn btn--outline btn--sm" href="why-dholera.html">Read more</a></article>
      <article class="card reveal"><h3>Master Plan</h3><p>Select a plot and see its area, category and price.</p><a class="btn btn--outline btn--sm" href="master-plan.html">View master plan</a></article>
      <article class="card reveal"><h3>Pricing</h3><p>Transparent charges with live calculations and a downloadable cost sheet.</p><a class="btn btn--outline btn--sm" href="pricing.html">See pricing</a></article>
    </div>
  </div>
</section>

<section class="section cta-band on-dark" aria-labelledby="cta-title">
  <div class="container reveal"><span class="eyebrow">A Bond with Happiness</span><h2 id="cta-title">Your Land. Your Legacy.</h2>
  <p class="lead">A thoughtful place to begin your next chapter.</p>
  <div class="btn-row"><a class="btn btn--gold" href="book-site-visit.html">Book Consultation</a><a class="btn btn--outline" href="pricing.html#calculator">Calculate Your Plot Price</a></div></div>
</section>
'''
page("index.html","Akru City | Premium Residential Plots near Dholera SIR, Gujarat","Own a Piece of Tomorrow. Today. Premium residential plots near Dholera. Residential plots from \u20b99,999 per sq. yd.; development charges additional.","index.html",home,("home.js",))

# ---------------- ABOUT ----------------
about = phero("A Bond with Happiness","About Akru City","A thoughtfully planned residential plotted development near Dholera SIR.") + f'''
<section class="section"><div class="container split">
  <div class="reveal"><span class="eyebrow">The project</span><h2>Your Land. Your Legacy.</h2>
    <p class="lead">Premium residential plotted development in Akru, near Dholera SIR, Gujarat.</p>
    <p>Akru City offers premium residential plots &mdash; a thoughtful place to begin your next chapter.</p>
    <p class="note-box"><span class="placeholder">Placeholder</span> The brand story, developer profile, approvals / RERA details, amenities and layout specifications were not supplied. Add approved copy here.</p></div>
  {fig("aerial","Aerial master plan","Bird's-eye view with neat plots, road network and greenery. Match the approved layout.","Placeholder")}
</div></section>
<section class="section section--white"><div class="container">
  <span class="eyebrow">Project facts</span><h2 class="reveal">At a glance</h2>
  <dl class="facts reveal">
    <div><dt>Project</dt><dd>Akru City</dd></div>
    <div><dt>Type</dt><dd>Premium residential plotted development</dd></div>
    <div><dt>Location</dt><dd>Akru, near Dholera SIR, Gujarat</dd></div>
    <div><dt>Basic sale price</dt><dd><span class="num">&#8377;9,999 per sq. yd.</span> &mdash; development charges additional</dd></div>
    <div><dt>Plot sizes</dt><dd>117, 150, 171.94, 200, 250 and 300 sq. yd. (illustrative and editable)</dd></div>
    <div><dt>Preferential location</dt><dd>+&#8377;1,000 per sq. yd. for applicable plots</dd></div>
    <div><dt>Approvals / RERA</dt><dd><span class="placeholder">To be supplied</span></dd></div>
    <div><dt>Developer</dt><dd><span class="placeholder">To be supplied</span></dd></div>
  </dl>
</div></section>
<section class="section cta-band on-dark"><div class="container reveal"><h2>See it for yourself</h2><p class="lead">Residential plots &bull; Strategic location &bull; Site visit assistance</p><div class="btn-row"><a class="btn btn--gold" href="book-site-visit.html">Book Consultation</a><a class="btn btn--outline" href="pricing.html#calculator">Calculate Your Plot Price</a></div></div></section>
'''
page("about.html","About | Akru City","About Akru City: a thoughtfully planned residential plotted development near Dholera SIR, Gujarat.","about.html",about)

# ---------------- WHY DHOLERA ----------------
why = phero("Strategic location","Why Dholera","Akru City sits in Akru, near Dholera SIR, Gujarat.") + f'''
<section class="section"><div class="container split">
  <div class="reveal"><span class="eyebrow">The location</span><h2>A strategic address</h2>
    <p class="lead">A residential plotted development near Dholera SIR &mdash; a thoughtful place to begin your next chapter.</p>
    <p class="note-box"><span class="placeholder">Placeholder</span> Facts and figures about Dholera SIR (distances, timelines, projects) were not supplied and have intentionally not been written. Add verified copy and cite official sources.</p></div>
  {fig("infrastructure","Dholera infrastructure","Use authentic, licensed or official images of roads, airport and industrial facilities.","Placeholder")}
</div></section>
<section class="section section--green on-dark"><div class="container">
  <div class="center reveal"><span class="eyebrow">Infrastructure</span><h2>Roads, airport and industrial facilities</h2></div>
  <div class="grid-3" style="margin-top:48px">
    <article class="card card--white reveal" style="color:var(--char)"><h3 style="color:var(--green)">Roads</h3><p><span class="placeholder">Content to be supplied</span></p></article>
    <article class="card card--white reveal" style="color:var(--char)"><h3 style="color:var(--green)">Airport</h3><p><span class="placeholder">Content to be supplied</span></p></article>
    <article class="card card--white reveal" style="color:var(--char)"><h3 style="color:var(--green)">Industrial facilities</h3><p><span class="placeholder">Content to be supplied</span></p></article>
  </div>
</div></section>
<section class="section cta-band on-dark" style="background:var(--ivory);color:var(--char)"><div class="container reveal"><h2>Visit and see the location</h2><p class="lead" style="color:var(--muted)">Site visit assistance is available.</p><div class="btn-row"><a class="btn btn--gold" href="book-site-visit.html">Book Consultation</a><a class="btn btn--outline" style="color:var(--green);border-color:var(--green)" href="master-plan.html">View Master Plan</a></div></div></section>
'''
page("why-dholera.html","Why Dholera | Akru City","Why Dholera: Akru City is located in Akru, near Dholera SIR, Gujarat.","why-dholera.html",why)

# ---------------- MASTER PLAN ----------------
mp = phero("Interactive master plan","Master Plan","Select a plot to see its area, category and price.") + '''
<section class="section" data-masterplan>
  <div class="container">
    <div class="mp">
      <div class="mp__board reveal">
        <div class="plan-ph" role="img" aria-label="Placeholder for the approved master plan drawing"><div><span class="placeholder">Placeholder</span><br>Approved master plan / layout drawing to be supplied<br><small>Aerial view with plots, road network and greenery</small></div></div>
        <div id="demo-banner" class="note-box" hidden><strong>Sample data preview.</strong> These plots are fictitious test entries shown only because <code>?demo=1</code> is in the address. They are not Akru City inventory.</div>
        <div id="plot-empty" class="note-box"><strong>Plot inventory not yet published.</strong> Plot IDs, sizes and categories have not been supplied, so none are shown &mdash; inventory is never invented. Add plots to <code>js/config.js</code> and they will appear here and link into the calculator. Meanwhile, <a href="pricing.html#calculator">use the price calculator</a> with any plot size.</div>
        <div id="plot-grid" class="plot-grid" role="group" aria-label="Plots"></div>
        <div class="legend" aria-hidden="true"><span><i></i>Standard</span><span><i class="p"></i>Preferential location</span></div>
      </div>
      <aside class="mp__side reveal" aria-live="polite" aria-label="Selected plot">
        <h3>Selected plot</h3>
        <p id="plot-hint" style="color:var(--sage)">Choose a plot from the plan to view its estimate.</p>
        <div id="plot-panel" hidden>
          <dl class="summary"><div style="grid-column:1/-1"><dt>Plot ID</dt><dd id="pp-id"></dd></div><div><dt>Area</dt><dd id="pp-area"></dd></div><div style="grid-column:span 2"><dt>Category</dt><dd id="pp-cat"></dd></div></dl>
          <dl class="lines"><div><dt>Basic sale price</dt><dd class="num" id="pp-bsp"></dd></div><div><dt>PLC</dt><dd class="num" id="pp-plc"></dd></div><div><dt>Development charges</dt><dd class="num" id="pp-dev"></dd></div></dl>
          <div class="estimate"><p class="estimate__label">Estimated subtotal</p><p class="estimate__value num" id="pp-total"></p><p class="estimate__sub">+ development and statutory charges</p></div>
          <a class="btn btn--gold" id="pp-link" href="pricing.html#calculator" style="width:100%">Open in Price Calculator</a>
        </div>
      </aside>
    </div>
  </div>
</section>
<section class="section section--sage"><div class="container"><p class="disclaimer">Final price subject to confirmed charges and inventory. Plot selections pass area, plot ID and PLC category to the calculator.</p></div></section>
'''
page("master-plan.html","Master Plan | Akru City","Akru City interactive master plan: select a plot and open it in the price calculator.","master-plan.html",mp,("masterplan.js",))

# ---------------- PRICING ----------------
pricing = phero("Transparent pricing","Pricing &amp; Calculator","A simple, high-trust cost calculator with live calculations and transparent charges.") + '''
<section class="section" id="calculator" aria-labelledby="calc-title">
  <div class="container">
    <div class="calc" data-calculator>
      <div class="calc__panel">
        <div class="calc__head"><h2 id="calc-title">Calculate Your Plot Price</h2><p class="calc__rate num" data-rate>&#8377;9,999 / sq. yd.</p></div>

        <fieldset>
          <legend>Select plot size (sq. yd.)</legend>
          <div class="chips" id="calc-chips"></div>
        </fieldset>

        <div class="field">
          <label class="label" for="calc-area">Custom area (sq. yd.)</label>
          <div class="input-unit"><input type="text" id="calc-area" inputmode="decimal" autocomplete="off" aria-describedby="calc-help calc-error" value="200"><span>sq. yd.</span></div>
          <p class="help" id="calc-help">Decimals are accepted, for example 171.94. Sizes above are illustrative and editable.</p>
          <p class="calc__error" id="calc-error" role="alert" hidden></p>
        </div>

        <fieldset>
          <legend>Plot category</legend>
          <div class="radios">
            <div class="radio"><input type="radio" name="calc-category" id="cat-std" value="standard" checked><label for="cat-std"><b>Standard plot</b><span>No PLC</span></label></div>
            <div class="radio"><input type="radio" name="calc-category" id="cat-pref" value="preferential"><label for="cat-pref"><b>Preferential location</b><span><span data-plc-rate>+&#8377;1,000</span> / sq. yd.</span></label></div>
          </div>
        </fieldset>

        <div class="form-grid">
          <div class="field"><label class="label" for="calc-plot">Plot ID (optional)</label><input type="text" id="calc-plot" autocomplete="off" maxlength="40"><p class="help" id="calc-plot-note" hidden>Selected from the master plan.</p></div>
          <div class="field"><label class="label" for="calc-name">Your name (optional)</label><input type="text" id="calc-name" autocomplete="name" maxlength="80"></div>
        </div>
        <p class="help">Your name appears on the cost sheet if provided. No personal details are needed to calculate.</p>
      </div>

      <div class="calc__result" id="calc-result" aria-labelledby="result-title">
        <h3 id="result-title">Your estimate</h3>
        <dl class="summary">
          <div><dt>Plot ID</dt><dd id="r-plot">Not selected</dd></div>
          <div><dt>Area</dt><dd class="num" id="r-area"></dd></div>
          <div><dt>Category</dt><dd id="r-cat"></dd></div>
        </dl>
        <dl class="lines">
          <div><dt>Basic sale price</dt><dd class="num" id="r-bsp"></dd></div>
          <div><dt>PLC</dt><dd class="num" id="r-plc"></dd></div>
          <div><dt>Development charges</dt><dd class="num" id="r-dev"></dd></div>
          <div><dt>Stamp duty, registration &amp; others</dt><dd id="r-stat">Separate</dd></div>
        </dl>
        <div class="estimate" aria-live="polite" aria-atomic="true">
          <p class="estimate__label" id="r-label">Estimated subtotal</p>
          <p class="estimate__value num" id="r-total"></p>
          <p class="estimate__sub" id="r-sub"></p>
        </div>
        <div class="calc__actions">
          <button type="button" class="btn btn--gold" id="btn-pdf">Download Cost Sheet</button>
          <a class="btn btn--outline" id="btn-wa" href="#" target="_blank" rel="noopener">Share on WhatsApp</a>
        </div>
        <p class="calc__status" id="calc-status" role="status"></p>
        <div class="calc__more">
          <a class="btn btn--outline btn--sm" data-intent="payment-plan" href="book-site-visit.html#enquiry">Request Payment Plan</a>
          <a class="btn btn--outline btn--sm" data-intent="site-visit" href="book-site-visit.html#enquiry">Book Consultation</a>
          <a class="btn btn--outline btn--sm" data-intent="callback" href="book-site-visit.html#enquiry">Request Callback</a>
        </div>
      </div>
    </div>

    <div class="calc-notes">
      <div class="reveal"><h4>Live calculation</h4><p>Area &times; &#8377;9,999. Add area &times; &#8377;1,000 only for applicable preferential plots.</p></div>
      <div class="reveal"><h4>Transparent charges</h4><p>Development charges are additional until a rate is configured. Statutory charges are shown separately.</p></div>
      <div class="reveal"><h4>Conversion actions</h4><p>Download a PDF cost sheet, share on WhatsApp, request a payment plan or book a consultation.</p></div>
    </div>
    <p class="disclaimer reveal" style="margin-top:40px"><strong>Illustrative 200 sq. yd. standard plot: &#8377;19,99,800 + charges.</strong> Final price subject to confirmed charges and inventory. This estimate is indicative and does not constitute a booking confirmation or sale agreement. Prices are subject to revision and availability. Development charges, applicable PLC, stamp duty, registration and other charges are payable as applicable. Final pricing must be confirmed by an authorised project representative.</p>
  </div>
</section>

<section class="section section--white" aria-labelledby="ref-title">
  <div class="container">
    <span class="eyebrow">Reference</span><h2 id="ref-title" class="reveal">Illustrative plot sizes</h2>
    <p class="lead">Basic sale price by plot size, calculated from the single pricing source. Development and statutory charges are additional.</p>
    <div class="table-wrap reveal"><table class="ref-table"><caption class="sr-only">Basic sale price and PLC by illustrative plot size</caption><thead><tr><th scope="col">Plot size</th><th scope="col">Basic sale price</th><th scope="col">PLC (preferential)</th><th scope="col">Subtotal, standard</th><th scope="col">Subtotal, preferential</th></tr></thead><tbody id="ref-body"></tbody></table></div>
  </div>
</section>
'''
page("pricing.html","Pricing & Price Calculator | Akru City","Calculate your Akru City plot price instantly: area x \u20b99,999 per sq. yd., PLC for preferential plots, development charges additional.","pricing.html",pricing,("pdf.js","calculator.js"))

# ---------------- BOOK ----------------
book = phero("Site visit assistance","Book Consultation","Residential plots &bull; Strategic location &bull; Site visit assistance") + '''
<section class="section" id="enquiry" aria-labelledby="enq-title">
  <div class="container split" style="align-items:start">
    <div class="reveal">
      <span class="eyebrow">Get in touch</span>
      <h2 id="enq-title">Plan your visit</h2>
      <p class="lead">Share a few details and our team will get back to you. The price calculator never requires them.</p>
      <ul class="contact-list" style="margin-top:32px">
        <li><small>Phone</small><a data-contact="call" href="#enquiry"><span data-contact-text="phone">Phone number to be confirmed</span></a></li>
        <li><small>WhatsApp</small><a data-contact="whatsapp" href="#enquiry"><span data-contact-text="whatsapp">WhatsApp number to be confirmed</span></a></li>
        <li><small>Email</small><a data-contact="email" href="#enquiry"><span data-contact-text="email">Email to be confirmed</span></a></li>
        <li><small>Site address</small><span data-contact-text="address">Address to be confirmed</span></li>
      </ul>
      <p class="note-box" style="margin-top:32px"><span class="placeholder">Placeholder</span> Approved contact details were not supplied. They show here once added to <code>js/config.js</code>.</p>
    </div>
    <div class="form-card reveal">
      <form data-lead-form novalidate>
        <div class="ctx" data-context hidden><strong>Your estimate: </strong><span></span></div>
        <div class="form-grid">
          <div class="field"><label class="label" for="f-name">Full name *</label><input type="text" id="f-name" name="name" autocomplete="name" required aria-describedby="e-name"><p class="field__error" id="e-name" role="alert" hidden></p></div>
          <div class="field"><label class="label" for="f-phone">Phone *</label><input type="tel" id="f-phone" name="phone" autocomplete="tel" inputmode="tel" required aria-describedby="e-phone"><p class="field__error" id="e-phone" role="alert" hidden></p></div>
          <div class="field"><label class="label" for="f-email">Email</label><input type="email" id="f-email" name="email" autocomplete="email" aria-describedby="e-email"><p class="field__error" id="e-email" role="alert" hidden></p></div>
          <div class="field"><label class="label" for="f-city">City</label><input type="text" id="f-city" name="city" autocomplete="address-level2"></div>
          <div class="field full"><label class="label" for="f-interest">I would like to</label>
            <select id="f-interest" name="interest"><option value="site-visit">Book a consultation</option><option value="callback">Request a callback</option><option value="payment-plan">Request a payment plan</option><option value="brochure">Receive the brochure</option><option value="whatsapp">Chat on WhatsApp</option></select></div>
          <div class="field full"><label class="label" for="f-msg">Message (optional)</label><textarea id="f-msg" name="message"></textarea></div>
          <div class="hp" aria-hidden="true"><label>Website <input type="text" name="company_website" tabindex="-1" autocomplete="off"></label></div>
          <div class="field full"><div class="check"><input type="checkbox" id="f-consent" name="consent" aria-describedby="e-consent"><label for="f-consent" data-consent-text>I agree to be contacted by Akru City regarding my enquiry by phone, WhatsApp, SMS or email. *</label></div><p class="field__error" id="e-consent" role="alert" hidden></p></div>
        </div>
        <button class="btn btn--gold" type="submit" data-label="Send Enquiry">Send Enquiry</button>
        <p class="form-status" role="status" aria-live="polite"></p>
      </form>
    </div>
  </div>
</section>
'''
page("book-site-visit.html","Book Consultation | Akru City","Book a consultation to Akru City, premium residential plots near Dholera SIR, Gujarat.","book-site-visit.html",book)
print("ok")
