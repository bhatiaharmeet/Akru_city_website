(function () {
  "use strict";
  var cfg = window.AKRU_CONFIG;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Header: mobile menu + scrolled state
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("menu-open", open);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") { toggle.click(); toggle.focus(); }
    });
    nav.addEventListener("click", function (e) { if (e.target.closest("a") && toggle.getAttribute("aria-expanded") === "true") toggle.click(); });
  }
  function onScroll() { if (header) header.classList.toggle("is-scrolled", window.scrollY > 24); }
  onScroll(); window.addEventListener("scroll", onScroll, { passive: true });

  // Contact wiring: use approved details when configured, otherwise fall back to the enquiry form.
  var c = cfg.contact;
  document.querySelectorAll("[data-contact]").forEach(function (a) {
    var kind = a.dataset.contact, href = "";
    if (kind === "call" && c.phone) href = "tel:+" + c.phone.replace(/\D/g, "");
    if (kind === "whatsapp" && c.whatsapp) href = "https://wa.me/" + c.whatsapp.replace(/\D/g, "");
    if (kind === "brochure" && c.brochureUrl) { href = c.brochureUrl; a.setAttribute("download", ""); }
    if (kind === "email" && c.email) href = "mailto:" + c.email;
    if (href) { a.href = href; return; }
    var intent = kind === "brochure" ? "brochure" : kind === "whatsapp" ? "whatsapp" : "callback";
    a.href = "book-site-visit.html?intent=" + intent + "#enquiry";
    a.dataset.pending = "true";
  });
  document.querySelectorAll("[data-contact-text]").forEach(function (n) {
    var v = c[n.dataset.contactText];
    if (v) n.textContent = v;
  });

  // Reveal on scroll (gentle fades)
  var revealEls = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (n) { n.classList.add("is-visible"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    revealEls.forEach(function (n) { io.observe(n); });
  }

  // Restrained hero parallax
  var heroArt = document.querySelector("[data-parallax]");
  if (heroArt && !reduce) {
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () {
        var y = Math.min(window.scrollY, 700);
        heroArt.style.transform = "translate3d(0," + (y * 0.12).toFixed(1) + "px,0) scale(1.06)";
        ticking = false;
      });
    }, { passive: true });
  }

  // Lead forms
  var form = document.querySelector("[data-lead-form]");
  if (form) {
    var q = new URLSearchParams(location.search);
    var intent = q.get("intent");
    var sel = form.querySelector('[name="interest"]');
    if (intent && sel && sel.querySelector('option[value="' + intent + '"]')) sel.value = intent;
    var ctx = [];
    if (q.get("plot")) ctx.push("Plot ID: " + q.get("plot"));
    if (q.get("area")) ctx.push("Area: " + q.get("area") + " sq. yd.");
    if (q.get("cat")) ctx.push("Category: " + q.get("cat"));
    var ctxEl = form.querySelector("[data-context]");
    if (ctxEl && ctx.length) { ctxEl.hidden = false; ctxEl.querySelector("span").textContent = ctx.join(" | "); }

    var status = form.querySelector(".form-status");
    function setErr(field, msg) {
      var holder = field.closest(".field");
      var err = holder.querySelector(".field__error");
      field.setAttribute("aria-invalid", msg ? "true" : "false");
      err.textContent = msg || ""; err.hidden = !msg;
    }
    function validate() {
      var ok = true, first = null;
      function fail(f, m) { setErr(f, m); ok = false; if (!first) first = f; }
      var name = form.elements.name, phone = form.elements.phone, email = form.elements.email, consent = form.elements.consent;
      setErr(name, ""); setErr(phone, ""); setErr(email, ""); setErr(consent, "");
      if (!name.value.trim()) fail(name, "Please enter your name.");
      var digits = phone.value.replace(/[^\d]/g, "");
      if (!/^[+\d][\d\s\-()]*$/.test(phone.value.trim()) || digits.length < 8 || digits.length > 15) fail(phone, "Enter a valid phone number (8 to 15 digits).");
      if (email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) fail(email, "Enter a valid email address or leave it blank.");
      if (!consent.checked) fail(consent, "Please give consent so we can contact you.");
      if (first) first.focus();
      return ok;
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      status.className = "form-status"; status.textContent = "";
      if (form.elements.company_website.value) return; // honeypot
      if (!validate()) return;
      var data = {
        name: form.elements.name.value.trim(), phone: form.elements.phone.value.trim(),
        email: form.elements.email.value.trim(), city: form.elements.city.value.trim(),
        interest: form.elements.interest.value, message: form.elements.message.value.trim(),
        consent: true, consentText: form.querySelector("[data-consent-text]").textContent.trim(),
        context: ctx.join(" | "),
        source: { utm_source: q.get("utm_source") || "", utm_medium: q.get("utm_medium") || "", utm_campaign: q.get("utm_campaign") || "", referrer: document.referrer || "", page: location.pathname }
      };
      if (!cfg.leads.endpoint) {
        status.className = "form-status is-error";
        status.textContent = "Your details have not been sent: the enquiry service is not connected yet. Please try again later or contact the project team directly.";
        return;
      }
      var btn = form.querySelector('[type="submit"]'); btn.disabled = true; btn.textContent = "Sending...";
      fetch(cfg.leads.endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) })
        .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); form.reset(); status.className = "form-status is-success"; status.textContent = "Thank you. Your enquiry has been received and our team will be in touch."; })
        .catch(function () { status.className = "form-status is-error"; status.textContent = "We could not send your enquiry. Please try again."; })
        .then(function () { btn.disabled = false; btn.textContent = btn.dataset.label; });
    });
  }

  var y = document.querySelector("[data-year]"); if (y) y.textContent = new Date().getFullYear();
})();
