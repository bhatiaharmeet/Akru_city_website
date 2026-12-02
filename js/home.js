(function () {
  var host = document.getElementById("home-chips");
  if (!host) return;
  window.AKRU_CONFIG.pricing.quickSizes.forEach(function (n) {
    var a = document.createElement("a");
    a.className = "chip num"; a.href = "pricing.html?area=" + n + "#calculator";
    a.textContent = window.AkruPricing.formatArea(n);
    a.setAttribute("aria-label", window.AkruPricing.formatArea(n) + " square yards, open calculator");
    host.appendChild(a);
  });
})();
