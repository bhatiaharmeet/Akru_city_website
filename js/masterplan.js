(function () {
  "use strict";
  var host = document.querySelector("[data-masterplan]");
  if (!host) return;
  var cfg = window.AKRU_CONFIG, P = window.AkruPricing, pricing = cfg.pricing;
  var demo = new URLSearchParams(location.search).get("demo") === "1";
  var plots = demo ? cfg.demoInventory : cfg.inventory.plots;

  var grid = document.getElementById("plot-grid");
  var empty = document.getElementById("plot-empty");
  var panel = document.getElementById("plot-panel");
  var banner = document.getElementById("demo-banner");
  var selected = null;

  if (!plots.length) { empty.hidden = false; grid.hidden = true; return; }
  if (demo) banner.hidden = false;
  empty.hidden = true;

  plots.forEach(function (p) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "plot" + (p.category === "preferential" ? " plot--pref" : "");
    b.setAttribute("aria-pressed", "false"); b.dataset.id = p.id;
    b.innerHTML = '<span class="plot__id"></span><span class="plot__meta"></span>';
    b.querySelector(".plot__id").textContent = p.id;
    b.querySelector(".plot__meta").textContent = P.formatArea(p.area) + " sq. yd. | " + (p.category === "preferential" ? "Preferential" : "Standard");
    b.addEventListener("click", function () { select(p, b); });
    grid.appendChild(b);
  });

  function select(p, btn) {
    grid.querySelectorAll(".plot").forEach(function (n) { n.setAttribute("aria-pressed", "false"); });
    btn.setAttribute("aria-pressed", "true");
    selected = p;
    var c = P.compute(pricing, p.area, p.category);
    panel.hidden = false;
    document.getElementById("plot-hint").hidden = true;
    document.getElementById("pp-id").textContent = p.id;
    document.getElementById("pp-area").textContent = P.formatArea(p.area) + " sq. yd.";
    document.getElementById("pp-cat").textContent = c.plcApplies ? "Preferential location" : "Standard";
    document.getElementById("pp-bsp").textContent = P.formatINR(c.bsp);
    document.getElementById("pp-plc").textContent = c.plcApplies ? P.formatINR(c.plc) : "Nil";
    document.getElementById("pp-dev").textContent = c.devConfigured ? P.formatINR(c.dev) : "Additional";
    document.getElementById("pp-total").textContent = c.devConfigured ? P.formatINR(c.total) : P.formatINR(c.subtotal) + " + charges";
    var q = new URLSearchParams({ plot: p.id, area: p.area, cat: p.category });
    document.getElementById("pp-link").href = "pricing.html?" + q.toString() + "#calculator";
  }
})();
