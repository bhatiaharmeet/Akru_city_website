(function () {
  "use strict";
  var root = document.querySelector("[data-calculator]");
  if (!root) return;

  var cfg = window.AKRU_CONFIG, P = window.AkruPricing, pricing = cfg.pricing;
  var $ = function (s) { return root.querySelector(s); };

  var chipHost = $("#calc-chips");
  pricing.quickSizes.forEach(function (n) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "chip num"; b.dataset.area = n; b.textContent = P.formatArea(n);
    b.setAttribute("aria-pressed", "false"); b.setAttribute("aria-label", P.formatArea(n) + " square yards");
    chipHost.appendChild(b);
  });
  var refBody = document.getElementById("ref-body");
  if (refBody) {
    pricing.quickSizes.forEach(function (n) {
      var s = P.compute(pricing, n, "standard"), p = P.compute(pricing, n, "preferential");
      var tr = document.createElement("tr");
      [P.formatArea(n) + " sq. yd.", P.formatINR(s.bsp), P.formatINR(p.plc), P.formatINR(s.subtotal) + " + charges", P.formatINR(p.subtotal) + " + charges"].forEach(function (t, i) {
        var cell = document.createElement(i === 0 ? "th" : "td"); if (i === 0) cell.scope = "row"; cell.textContent = t; if (i) cell.className = "num"; tr.appendChild(cell);
      });
      refBody.appendChild(tr);
    });
  }
  var els = {
    area: $("#calc-area"), error: $("#calc-error"), chips: root.querySelectorAll("[data-area]"),
    cats: root.querySelectorAll('input[name="calc-category"]'),
    plot: $("#calc-plot"), name: $("#calc-name"), plotNote: $("#calc-plot-note"),
    rateView: root.querySelectorAll("[data-rate]"),
    rArea: $("#r-area"), rPlot: $("#r-plot"), rCat: $("#r-cat"),
    rBsp: $("#r-bsp"), rPlc: $("#r-plc"), rDev: $("#r-dev"), rStat: $("#r-stat"),
    rLabel: $("#r-label"), rTotal: $("#r-total"), rSub: $("#r-sub"),
    result: $("#calc-result"), pdf: $("#btn-pdf"), wa: $("#btn-wa"), status: $("#calc-status"),
    links: root.querySelectorAll("[data-intent]")
  };

  var state = { area: pricing.defaultArea, areaRaw: String(pricing.defaultArea), category: "standard", plotId: "", valid: true, calc: null };

  els.rateView.forEach(function (n) { n.textContent = P.formatINR(pricing.bspPerSqYd) + " / sq. yd."; });
  root.querySelectorAll("[data-plc-rate]").forEach(function (n) { n.textContent = "+" + P.formatINR(pricing.plcPerSqYd); });

  function setStatus(msg) {
    els.status.textContent = msg || "";
    if (msg) { clearTimeout(setStatus.t); setStatus.t = setTimeout(function () { els.status.textContent = ""; }, 5000); }
  }

  function render() {
    var parsed = P.parseArea(els.area.value, pricing);
    els.chips.forEach(function (c) {
      var on = parsed.ok && Number(c.dataset.area) === parsed.value;
      c.setAttribute("aria-pressed", on ? "true" : "false");
    });
    if (!parsed.ok) {
      state.valid = false; state.calc = null;
      els.area.setAttribute("aria-invalid", "true");
      els.error.textContent = parsed.error;
      els.error.hidden = false;
      root.classList.add("is-invalid");
      [els.rArea, els.rBsp, els.rPlc, els.rDev, els.rTotal].forEach(function (n) { n.textContent = "\u2014"; });
      els.rLabel.textContent = "Estimated subtotal";
      els.rSub.textContent = "Enter a valid plot area to see your estimate.";
      els.pdf.disabled = true; els.wa.setAttribute("aria-disabled", "true"); els.wa.removeAttribute("href");
      return;
    }
    state.valid = true;
    els.area.removeAttribute("aria-invalid");
    els.error.hidden = true; els.error.textContent = "";
    root.classList.remove("is-invalid");

    state.area = parsed.value;
    var c = state.calc = P.compute(pricing, parsed.value, state.category);
    els.rArea.textContent = P.formatArea(c.area) + " sq. yd.";
    els.rPlot.textContent = state.plotId || "Not selected";
    els.rCat.textContent = c.plcApplies ? "Preferential location" : "Standard";
    els.rBsp.textContent = P.formatINR(c.bsp);
    els.rPlc.textContent = c.plcApplies ? P.formatINR(c.plc) : "Nil";
    if (c.devConfigured) {
      els.rDev.textContent = P.formatINR(c.dev);
      els.rLabel.textContent = "Estimated total";
      els.rTotal.textContent = P.formatINR(c.total);
      els.rSub.textContent = "Excludes statutory charges (stamp duty, registration and others), payable separately.";
    } else {
      els.rDev.textContent = "Additional";
      els.rLabel.textContent = "Estimated subtotal";
      els.rTotal.textContent = P.formatINR(c.subtotal) + " + charges";
      els.rSub.textContent = "Estimated subtotal + development and statutory charges";
    }
    els.pdf.disabled = false;
    els.wa.removeAttribute("aria-disabled");
    els.wa.href = waUrl();
    els.result.classList.remove("pulse"); void els.result.offsetWidth; els.result.classList.add("pulse");
    updateIntentLinks();
    syncUrl();
  }

  function summaryLines() {
    var c = state.calc, L = [];
    L.push("Akru City - plot price estimate");
    if (state.plotId) L.push("Plot ID: " + state.plotId);
    L.push("Plot area: " + P.formatArea(c.area) + " sq. yd.");
    L.push("Rate: " + P.formatINR(c.rate) + " / sq. yd.");
    L.push("Category: " + (c.plcApplies ? "Preferential location" : "Standard"));
    L.push("Basic sale price: " + P.formatINR(c.bsp));
    L.push("PLC: " + (c.plcApplies ? P.formatINR(c.plc) : "Nil"));
    L.push("Development charges: " + (c.devConfigured ? P.formatINR(c.dev) : "Additional"));
    if (c.devConfigured) L.push("Estimated total: " + P.formatINR(c.total) + " (excl. statutory charges)");
    else L.push("Estimated subtotal: " + P.formatINR(c.subtotal) + " + development and statutory charges");
    L.push("Indicative only; subject to confirmation by an authorised project representative.");
    return L;
  }

  function waUrl() {
    var num = (cfg.contact.whatsapp || "").replace(/\D/g, "");
    return "https://wa.me/" + num + "?text=" + encodeURIComponent(summaryLines().join("\n"));
  }

  function updateIntentLinks() {
    els.links.forEach(function (a) {
      var q = new URLSearchParams({ intent: a.dataset.intent, area: state.area, cat: state.category });
      if (state.plotId) q.set("plot", state.plotId);
      a.href = "book-site-visit.html?" + q.toString() + "#enquiry";
    });
  }

  function syncUrl() {
    if (!window.history || !history.replaceState) return;
    var q = new URLSearchParams(location.search);
    q.set("area", state.area); q.set("cat", state.category);
    if (state.plotId) q.set("plot", state.plotId); else q.delete("plot");
    try { history.replaceState(null, "", "?" + q.toString() + location.hash); } catch (e) { /* file:// restrictions */ }
  }

  function setPlot(id) {
    state.plotId = id || "";
    els.plot.value = state.plotId;
    els.plotNote.hidden = !state.plotId;
  }

  els.chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      els.area.value = chip.dataset.area;
      setPlot("");
      render();
    });
  });
  els.area.addEventListener("input", function () { if (state.plotId) setPlot(""); render(); });
  els.cats.forEach(function (r) {
    r.addEventListener("change", function () { state.category = r.value; if (state.plotId) setPlot(""); render(); });
  });
  els.plot.addEventListener("input", function () { state.plotId = els.plot.value.trim(); els.plotNote.hidden = true; render(); });

  els.pdf.addEventListener("click", function () {
    if (!state.valid) return;
    var blob = buildPdf();
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "Akru-City-Cost-Sheet-" + P.formatArea(state.area).replace(/,/g, "") + "sqyd.pdf";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    setStatus("Cost sheet downloaded.");
  });

  function buildPdf() {
    var c = state.calc, pg = new AkruPdf.Page(), M = 48, R = AkruPdf.W - 48;
    pg.rect(0, 0, AkruPdf.W, 130, "#103B32");
    pg.rect(0, 130, AkruPdf.W, 4, "#C9A96E");
    pg.text("AKRU CITY", M, 66, { font: "F3", size: 30, color: "#F8F5EE", spacing: 3 });
    pg.text("A BOND WITH HAPPINESS", M, 88, { font: "F2", size: 9, color: "#C9A96E", spacing: 2.5 });
    pg.text("Plot Cost Sheet", R, 66, { font: "F3", size: 20, color: "#F8F5EE", align: "right" });
    pg.text("Residential plotted development, " + cfg.project.location, R, 88, { size: 9, color: "#DCE5DC", align: "right" });

    var y = 172;
    var date = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
    var cust = els.name.value.trim();
    pg.text("Prepared for", M, y, { font: "F2", size: 8.5, color: "#103B32", spacing: 1.5 });
    pg.text(cust || "-", M, y + 16, { size: 12 });
    pg.text("Estimate date", R, y, { font: "F2", size: 8.5, color: "#103B32", spacing: 1.5, align: "right" });
    pg.text(date, R, y + 16, { size: 12, align: "right" });

    y = 232;
    var rows = [
      ["Plot ID", state.plotId || "Not selected"],
      ["Plot area", P.formatArea(c.area) + " sq. yd."],
      ["Rate", P.formatINR(c.rate) + " / sq. yd."],
      ["Plot category", c.plcApplies ? "Preferential location" : "Standard"]
    ];
    rows.forEach(function (r, i) {
      pg.rect(M, y - 15, R - M, 28, i % 2 ? "#FFFFFF" : "#F8F5EE");
      pg.text(r[0], M + 12, y + 3, { size: 11 });
      pg.text(r[1], R - 12, y + 3, { font: "F2", size: 11, align: "right" });
      y += 28;
    });
    y += 18;
    pg.text("PRICE BREAKDOWN", M, y, { font: "F2", size: 9, color: "#103B32", spacing: 2 });
    pg.line(M, y + 8, R, "#C9A96E", 1);
    y += 34;
    var calcRows = [
      ["Basic sale price (BSP)", P.formatINR(c.bsp), false],
      ["Preferential location charge (PLC)", c.plcApplies ? P.formatINR(c.plc) : "Nil", false],
      ["Development charges", c.devConfigured ? P.formatINR(c.dev) : "Additional", false],
      ["Stamp duty, registration and other statutory charges", "Separate", false]
    ];
    calcRows.forEach(function (r) {
      pg.text(r[0], M + 12, y, { size: 11 });
      pg.text(r[1], R - 12, y, { font: "F2", size: 11, align: "right" });
      pg.line(M, y + 10, R, "#DCE5DC", 0.6);
      y += 30;
    });
    y += 6;
    pg.rect(M, y - 8, R - M, 88, "#103B32");
    pg.text(c.devConfigured ? "ESTIMATED TOTAL" : "ESTIMATED SUBTOTAL", M + 16, y + 14, { font: "F2", size: 9, color: "#C9A96E", spacing: 2 });
    pg.text(c.devConfigured ? P.formatINR(c.total) : P.formatINR(c.subtotal) + " + charges", M + 16, y + 44, { font: "F3", size: 26, color: "#F8F5EE" });
    pg.text(c.devConfigured ? "Excludes statutory charges payable separately" : "Estimated subtotal + development and statutory charges", M + 16, y + 66, { size: 9, color: "#DCE5DC" });
    y += 116;

    pg.text("DISCLAIMER", M, y, { font: "F2", size: 9, color: "#103B32", spacing: 2 });
    y += 18;
    AkruPdf.wrap(cfg.disclaimer, 9, R - M).forEach(function (ln) { pg.text(ln, M, y, { size: 9, color: "#202824" }); y += 13; });

    var contact = [cfg.contact.phone && ("Phone: " + cfg.contact.phone), cfg.contact.email && ("Email: " + cfg.contact.email)].filter(Boolean).join("   |   ");
    pg.line(M, 780, R, "#C9A96E", 0.8);
    pg.text(contact || "Contact details: to be confirmed by the project team", M, 800, { size: 8.5, color: "#202824" });
    pg.text("Akru City - " + cfg.project.location, R, 800, { size: 8.5, color: "#202824", align: "right" });
    return AkruPdf.toBlob(AkruPdf.build([pg]));
  }

  // Initial state: URL params (from master plan / home chips) override defaults.
  var q = new URLSearchParams(location.search);
  var qa = q.get("area"), qc = q.get("cat"), qp = q.get("plot");
  els.area.value = qa !== null ? qa : pricing.defaultArea;
  if (qc === "preferential") {
    state.category = "preferential";
    root.querySelector('input[name="calc-category"][value="preferential"]').checked = true;
  }
  if (qp) setPlot(qp.slice(0, 40));
  render();
  window.AkruCalc = { state: state, render: render };
})();
