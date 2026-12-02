const W = 595.28;
const H = 841.89;

function esc(s: string) {
  return String(s)
    .replace(/\u20B9/g, "Rs. ")
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2022/g, "-")
    .replace(/[^\x20-\x7E]/g, "?")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function width(str: string, size: number, bold = false) {
  let w = 0;
  for (const c of str) {
    if (c >= "0" && c <= "9") w += 0.556;
    else if (" ,.':|iltjf".includes(c)) w += 0.278;
    else if ("mWM".includes(c)) w += 0.83;
    else if (c >= "A" && c <= "Z") w += 0.68;
    else w += 0.54;
    if (bold) w += 0.02;
  }
  return w * size;
}

export function wrap(text: string, size: number, maxW: number) {
  const words = String(text).split(/\s+/);
  const lines: string[] = [];
  let cur = "";
  words.forEach((word) => {
    const next = cur ? cur + " " + word : word;
    if (width(next, size) > maxW && cur) {
      lines.push(cur);
      cur = word;
    } else cur = next;
  });
  if (cur) lines.push(cur);
  return lines;
}

function hex(c: string) {
  return [1, 3, 5].map((i) => (parseInt(c.slice(i, i + 2), 16) / 255).toFixed(3)).join(" ");
}

export class PdfPage {
  ops: string[] = [];
  rect(x: number, y: number, w: number, h: number, color: string) {
    this.ops.push(hex(color) + " rg " + x.toFixed(2) + " " + (H - y - h).toFixed(2) + " " + w.toFixed(2) + " " + h.toFixed(2) + " re f");
  }
  line(x1: number, y: number, x2: number, color: string) {
    this.ops.push(hex(color) + " RG 0.6 w " + x1.toFixed(2) + " " + (H - y).toFixed(2) + " m " + x2.toFixed(2) + " " + (H - y).toFixed(2) + " l S");
  }
  text(str: string, x: number, y: number, o: { font?: string; size?: number; color?: string; align?: "right" } = {}) {
    const font = o.font || "F1";
    const size = o.size || 11;
    const color = o.color || "#202824";
    const clean = esc(str);
    let left = x;
    if (o.align === "right") left = x - width(clean.replace(/\\/g, ""), size, font === "F2");
    this.ops.push("BT " + hex(color) + " rg /" + font + " " + size + " Tf " + left.toFixed(2) + " " + (H - y).toFixed(2) + " Td (" + clean + ") Tj ET");
  }
}

export function buildPdf(pages: PdfPage[]) {
  const objs: string[] = [];
  const add = (s: string) => {
    objs.push(s);
    return objs.length;
  };
  add("<< /Type /Catalog /Pages 2 0 R >>");
  add("");
  add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
  add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
  add("<< /Type /Font /Subtype /Type1 /BaseFont /Times-Bold /Encoding /WinAnsiEncoding >>");
  const kids: string[] = [];
  pages.forEach((p) => {
    const content = p.ops.join("\n");
    const cid = add("<< /Length " + content.length + " >>\nstream\n" + content + "\nendstream");
    const pid = add("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + W + " " + H + "] /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R >> >> /Contents " + cid + " 0 R >>");
    kids.push(pid + " 0 R");
  });
  objs[1] = "<< /Type /Pages /Kids [" + kids.join(" ") + "] /Count " + kids.length + " >>";
  let out = "%PDF-1.4\n";
  const offsets: number[] = [];
  objs.forEach((o, i) => {
    offsets.push(out.length);
    out += i + 1 + " 0 obj\n" + o + "\nendobj\n";
  });
  const xref = out.length;
  out += "xref\n0 " + (objs.length + 1) + "\n0000000000 65535 f \n";
  offsets.forEach((o) => {
    out += ("0000000000" + o).slice(-10) + " 00000 n \n";
  });
  out += "trailer\n<< /Size " + (objs.length + 1) + " /Root 1 0 R >>\nstartxref\n" + xref + "\n%%EOF";
  const bytes = new Uint8Array(out.length);
  for (let i = 0; i < out.length; i++) bytes[i] = out.charCodeAt(i) & 255;
  return new Blob([bytes], { type: "application/pdf" });
}
