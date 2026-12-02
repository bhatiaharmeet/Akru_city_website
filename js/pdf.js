/* Minimal dependency-free PDF writer (A4, built-in Helvetica / Times fonts). */
(function (root) {
  "use strict";
  var W = 595.28, H = 841.89;

  function esc(s) {
    return String(s)
      .replace(/\u20B9/g, "Rs. ")
      .replace(/[\u2013\u2014]/g, "-")
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u201C\u201D]/g, '"')
      .replace(/\u2022/g, "-")
      .replace(/[^\x20-\x7E]/g, "?")
      .replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
  }

  function width(str, size, bold) {
    var w = 0;
    for (var i = 0; i < str.length; i++) {
      var c = str[i];
      if (c >= "0" && c <= "9") w += 0.556;
      else if (c === "," || c === "." || c === " " || c === ":" || c === "'" || c === "|" || c === "i" || c === "l" || c === "j" || c === "t" || c === "f") w += 0.278;
      else if (c === "m" || c === "W" || c === "M") w += 0.83;
      else if (c >= "A" && c <= "Z") w += 0.68;
      else w += 0.54;
      if (bold) w += 0.02;
    }
    return w * size;
  }

  function wrap(text, size, maxW) {
    var words = String(text).split(/\s+/), lines = [], cur = "";
    words.forEach(function (w) {
      var t = cur ? cur + " " + w : w;
      if (width(t, size) > maxW && cur) { lines.push(cur); cur = w; } else cur = t;
    });
    if (cur) lines.push(cur);
    return lines;
  }

  function hex(c) {
    return [1, 3, 5].map(function (i) { return (parseInt(c.slice(i, i + 2), 16) / 255).toFixed(3); }).join(" ");
  }

  function Page() { this.ops = []; }
  Page.prototype.rect = function (x, y, w, h, color) {
    this.ops.push(hex(color) + " rg " + x.toFixed(2) + " " + (H - y - h).toFixed(2) + " " + w.toFixed(2) + " " + h.toFixed(2) + " re f");
  };
  Page.prototype.line = function (x1, y1, x2, color, wd) {
    this.ops.push(hex(color) + " RG " + (wd || 0.6) + " w " + x1.toFixed(2) + " " + (H - y1).toFixed(2) + " m " + x2.toFixed(2) + " " + (H - y1).toFixed(2) + " l S");
  };
  Page.prototype.text = function (str, x, y, o) {
    o = o || {};
    var font = o.font || "F1", size = o.size || 11, color = o.color || "#202824";
    if (o.align === "right") x = x - width(esc(str).replace(/\\/g, ""), size, font === "F2") - (o.spacing || 0) * str.length;
    this.ops.push("BT " + hex(color) + " rg /" + font + " " + size + " Tf " + ((o.spacing || 0) + " Tc ") + x.toFixed(2) + " " + (H - y).toFixed(2) + " Td (" + esc(str) + ") Tj ET");
  };

  function build(pages) {
    var objs = [];
    function add(s) { objs.push(s); return objs.length; }
    add("<< /Type /Catalog /Pages 2 0 R >>");
    add(""); // pages placeholder
    add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
    add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
    add("<< /Type /Font /Subtype /Type1 /BaseFont /Times-Bold /Encoding /WinAnsiEncoding >>");
    var kids = [];
    pages.forEach(function (p) {
      var content = p.ops.join("\n");
      var cid = add("<< /Length " + content.length + " >>\nstream\n" + content + "\nendstream");
      var pid = add("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + W + " " + H + "] /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R >> >> /Contents " + cid + " 0 R >>");
      kids.push(pid + " 0 R");
    });
    objs[1] = "<< /Type /Pages /Kids [" + kids.join(" ") + "] /Count " + kids.length + " >>";
    var out = "%PDF-1.4\n", offsets = [];
    objs.forEach(function (o, i) {
      offsets.push(out.length);
      out += (i + 1) + " 0 obj\n" + o + "\nendobj\n";
    });
    var xref = out.length;
    out += "xref\n0 " + (objs.length + 1) + "\n0000000000 65535 f \n";
    offsets.forEach(function (o) { out += ("0000000000" + o).slice(-10) + " 00000 n \n"; });
    out += "trailer\n<< /Size " + (objs.length + 1) + " /Root 1 0 R >>\nstartxref\n" + xref + "\n%%EOF";
    return out;
  }

  function toBlob(str) {
    var bytes = new Uint8Array(str.length);
    for (var i = 0; i < str.length; i++) bytes[i] = str.charCodeAt(i) & 255;
    return new Blob([bytes], { type: "application/pdf" });
  }

  root.AkruPdf = { Page: Page, build: build, toBlob: toBlob, wrap: wrap, width: width, W: W, H: H };
})(typeof self !== "undefined" ? self : this);
