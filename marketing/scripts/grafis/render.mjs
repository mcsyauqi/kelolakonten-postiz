#!/usr/bin/env node
/**
 * render.mjs - render naskah grafis ke WebP 1600 px dengan merek dari tema.mjs.
 *   node render.mjs <naskah.mjs> --pratinjau <folder>            PNG 800 px untuk dilihat dulu
 *   node render.mjs <naskah.mjs> --ke <folder gambar> --manifes <berkas.json>
 *   node render.mjs --cek-tema                                   cek font, logo, dan kontras tema
 * Mengukur huruf terkecil, font yang BENAR-BENAR dipakai Chrome, porsi gambar, teks terpotong/bertumpuk/tertindih.
 * Hasil ukur dikunci sha256 di manifes dan dibaca periksa.mjs. Perlu Playwright + Chrome
 * (PLAYWRIGHT_DIR, default node_modules workspace Creativism App); exiftool dipakai bila ada (tag IPTC).
 */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import tema from "./tema.mjs";
import { C, logo } from "./kit.mjs";
import { nilaiUkuran, lebarWebp } from "./periksa.mjs";

const DIR = path.dirname(fileURLToPath(import.meta.url)), argv = process.argv.slice(2);
const ambil = (n) => { const i = argv.indexOf(n); return i < 0 ? null : argv.splice(i, 2)[1]; };
const pratinjau = ambil("--pratinjau"), ke = ambil("--ke"), manifesFile = ambil("--manifes"), cekTema = argv.includes("--cek-tema");
const berkas = (f) => { const p = path.resolve(DIR, f); if (!fs.existsSync(p)) { console.error(`tema.mjs: berkas tidak ada: ${p}`); process.exit(1); } return p; };
const mime = { ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp" };
const data = (f) => `data:${mime[path.extname(f).toLowerCase()]};base64,${fs.readFileSync(berkas(f)).toString("base64")}`;
const gambarLogo = (v) => (v.trim().startsWith("<svg") ? `data:image/svg+xml;base64,${Buffer.from(v).toString("base64")}` : data(v));

// kontras tema: pasangan yang dipakai kit untuk teks
const lum = (h) => { const v = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
const kontras = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const wajib = ["latar", "latar2", "layar", "ink", "soft", "utama", "utamaTua", "gelap", "muda", "mudaSekali", "tengah", "aksen", "aksenMuda", "aksenTua"];
const temaSalah = wajib.filter((k) => !/^#[0-9a-f]{6}$/i.test(C[k] || "")).map((k) => `warna.${k} wajib hex 6 digit`);
if (!temaSalah.length) for (const [a, b, min] of [["ink", "latar", 7], ["ink", "layar", 7], ["ink", "muda", 4.5], ["ink", "mudaSekali", 4.5], ["ink", "aksen", 4.5], ["ink", "aksenMuda", 4.5], ["ink", "tengah", 4.5], ["soft", "layar", 4.5], ["soft", "latar2", 4.5], ["latar", "gelap", 7], ["latar", "utamaTua", 4.5], ["aksenMuda", "gelap", 4.5]])
  if (kontras(C[a], C[b]) < min) temaSalah.push(`kontras ${a} di atas ${b} ${kontras(C[a], C[b]).toFixed(1)} (minimal ${min})`);
if (temaSalah.length) { console.error("TEMA GAGAL:\n - " + temaSalah.join("\n - ")); process.exit(1); }

const FONT = [tema.huruf.judul, tema.huruf.teks].flatMap((h) => h.berkas.map(([tebal, f]) => `@font-face{font-family:'${h.keluarga}';font-weight:${tebal};src:url(${data(f)})}`)).join("");
const LOGO = { LOGO_GELAP: gambarLogo(tema.logo.untukLatarTerang), LOGO_TERANG: gambarLogo(tema.logo.untukLatarGelap || tema.logo.untukLatarTerang) };
if (cekTema) { console.log(`tema ${tema.nama} LOLOS: font, logo, dan kontras`); process.exit(0); }
if (!argv.length || (!pratinjau && !(ke && manifesFile))) { console.error("pakai: node render.mjs <naskah.mjs> --pratinjau DIR | --ke DIR --manifes FILE"); process.exit(2); }
const halaman = (g) => `<!doctype html><meta charset="utf-8"><style>${FONT}*{margin:0}i.tt{display:inline-block;width:14px;height:14px;border-radius:50%}#k{position:relative;width:800px;height:${g.h}px;overflow:hidden;background:${g.bg || C.latar2};font-family:'${tema.huruf.teks.keluarga}';font-weight:500;font-size:26px;line-height:1.25;color:${C.ink}}b{font-weight:700}</style><div id="k">${g.html}${g.logo === null ? "" : logo(g.logo || {}).replace(/LOGO_(GELAP|TERANG)/, (m) => LOGO[m])}</div>`;

const ukur = () => {
  const k = document.getElementById("k").getBoundingClientRect(), teks = [], masalah = [];
  const w = document.createTreeWalker(document.getElementById("k"), NodeFilter.SHOW_TEXT);
  while (w.nextNode()) {
    const n = w.currentNode; if (!n.textContent.trim() || n.parentElement.closest("style")) continue;
    const r = document.createRange(); r.selectNodeContents(n);
    if (n.parentElement.closest("[data-logo]")) continue;
    const s = parseFloat(getComputedStyle(n.parentElement).fontSize);
    const sk = n.parentElement.closest("svg") ? n.parentElement.getScreenCTM().a : 1;
    const italic = getComputedStyle(n.parentElement).fontStyle !== "normal";
    if (italic) masalah.push("huruf miring: " + n.textContent.trim().slice(0, 40));
    const kot = [...r.getClientRects()].map((q) => ({ l: q.left, t: q.top + q.height * .16, r: q.right, b: q.bottom - q.height * .16 }));
    let e = n.parentElement;
    while (e && e.id !== "k") { const st = getComputedStyle(e); if (st.overflow === "hidden") { const q = e.getBoundingClientRect(); if (kot.some((a) => a.b > q.bottom + 1 || a.r > q.right + 1 || a.l < q.left - 1 || a.t < q.top - 1)) { masalah.push("teks terpotong wadah: " + n.textContent.trim().slice(0, 40)); break; } } e = e.parentElement; }
    if (kot.some((q) => q.l < k.left + 8 || q.r > k.right - 8 || q.t < k.top + 6 || q.b > k.bottom - 6)) masalah.push("teks keluar kanvas: " + n.textContent.trim().slice(0, 40));
    teks.push({ s: s * sk, kot, isi: n.textContent.trim(), el: n.parentElement });
  }
  const lg = document.querySelector("[data-logo]"), semua = lg ? [...teks.filter((q) => !lg.contains(q.el)), { kot: [(({ left, top, right, bottom }) => ({ l: left, t: top, r: right, b: bottom }))(lg.getBoundingClientRect())], isi: "LOGO", el: lg }] : teks;
  // teks tertindih gambar yang bukan wadahnya (kecuali elemen data-atas: sengaja di atas gambar)
  for (const v of document.querySelectorAll("[data-vis]")) { if (v.closest("[data-atas]")) continue; const q = v.getBoundingClientRect(); for (const a of semua) if (a.el && !v.contains(a.el) && !a.el.closest("[data-atas]") && !a.el.contains(v) && a.kot.some((b) => Math.min(b.r, q.right) - Math.max(b.l, q.left) > 7 && Math.min(b.b, q.bottom) - Math.max(b.t, q.top) > 7)) masalah.push(`teks tertindih gambar: "${a.isi.slice(0, 40)}"`); }
  for (const g of document.querySelectorAll("[data-garis] path")) { const m = g.getScreenCTM(), L = g.getTotalLength(); const kena = new Set(); for (let d = 0; d <= L; d += 6) { const p = g.getPointAtLength(d).matrixTransform(m); for (const a of semua) if (a.kot.some((b) => p.x > b.l - 3 && p.x < b.r + 3 && p.y > b.t && p.y < b.b)) kena.add(a.isi.slice(0, 40)); } kena.forEach((s) => masalah.push(`garis menabrak teks: "${s}"`)); }
  for (let i = 0; i < semua.length; i++) for (let j = i + 1; j < semua.length; j++)
    if (semua[i].kot.some((a) => semua[j].kot.some((b) => Math.min(a.r, b.r) - Math.max(a.l, b.l) > 3 && Math.min(a.b, b.b) - Math.max(a.t, b.t) > 3)))
      masalah.push(`teks bertumpuk: "${semua[i].isi.slice(0, 30)}" x "${semua[j].isi.slice(0, 30)}"`);
  for (const e of document.querySelectorAll("div[data-vis]")) if (e.style.height && (e.scrollHeight > e.clientHeight + 3 || e.scrollWidth > e.clientWidth + 3) && e.textContent.trim()) masalah.push(`isi meluap dari wadah: "${e.textContent.trim().slice(0, 40)}"`);
  // porsi gambar: petak 10 px yang tertutup elemen data-vis; porsi terisi = tertutup elemen apa pun selain kanvas
  const kotak = [...document.querySelectorAll("[data-vis]")].filter((e) => !e.closest("[data-logo]")).map((e) => e.getBoundingClientRect());
  let v = 0, n = 0; for (let y = 5; y < k.height; y += 10) for (let x = 5; x < k.width; x += 10) { n++; if (kotak.some((q) => x > q.left && x < q.right && y > q.top && y < q.bottom)) v++; }
  const bawah = Math.max(...[...document.querySelectorAll("#k *")].filter((e) => !e.closest("[data-logo]") && !e.closest("[data-garis]")).map((e) => Math.min(e.getBoundingClientRect().bottom, k.bottom)));
  return { teksMin: Math.min(...teks.map((q) => q.s)), kata: teks.map((q) => q.isi).join(" ").split(/\s+/).length, porsiGambar: +(v / n).toFixed(3), jumlahGambar: new Set([...document.querySelectorAll("[data-vis], [data-vis] svg")].filter((e) => !e.closest("[data-logo]"))).size, terisi: +(bawah / k.height).toFixed(3), masalah };
};

const { chromium } = createRequire(import.meta.url)(path.join(process.env.PLAYWRIGHT_DIR || "D:/Projects/Creativism App/node_modules", "playwright"));
const b = await chromium.launch({ channel: "chrome" });
let gagal = 0;
for (const naskah of argv) {
  const { default: daftar } = await import(pathToFileURL(path.resolve(naskah)));
  const slug = path.basename(naskah, ".mjs"), manifes = manifesFile && fs.existsSync(manifesFile) ? JSON.parse(fs.readFileSync(manifesFile, "utf8")) : {};
  for (const g of daftar) {
    const p = await b.newPage({ viewport: { width: 800, height: g.h }, deviceScaleFactor: pratinjau ? 1 : 2 });
    await p.setContent(halaman(g)); await p.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode())]));
    const u = await p.evaluate(ukur);
    const cdp = await p.context().newCDPSession(p); await cdp.send("DOM.enable"); await cdp.send("CSS.enable");
    const { root } = await cdp.send("DOM.getDocument", { depth: -1 }), fonts = new Map(), antre = [root];
    while (antre.length) { const n = antre.pop(); if (n.nodeName === "STYLE") continue; if (n.nodeType === 1 && (n.children || []).some((c) => c.nodeType === 3)) (await cdp.send("CSS.getPlatformFontsForNode", { nodeId: n.nodeId })).fonts.forEach((f) => fonts.set(f.familyName, f.isCustomFont && (fonts.get(f.familyName) ?? true))); antre.push(...(n.children || [])); }
    // font komputer (bukan berkas tema) ditandai supaya periksa.mjs menolaknya
    u.font = [...fonts].map(([n, milikTema]) => (milikTema ? n : `${n} (font komputer)`)).sort();
    const salah = [...nilaiUkuran(u), ...u.masalah]; if (!g.alt || g.alt.length < 40) salah.push("alt kosong/terlalu pendek"); if (/\u2014/.test(g.html + g.alt)) salah.push("ada em dash"); if (salah.length) gagal++;
    if (pratinjau) { fs.mkdirSync(pratinjau, { recursive: true }); await p.screenshot({ path: path.join(pratinjau, `${slug}--${g.nama}.png`) }); }
    else if (!salah.length) {
      const nm = `grafis-${g.nama}-v${g.v || 1}.webp`, out = path.join(ke, nm); fs.mkdirSync(ke, { recursive: true });
      fs.writeFileSync(out, Buffer.from((await cdp.send("Page.captureScreenshot", { format: "webp", quality: 86, clip: { x: 0, y: 0, width: 800, height: g.h, scale: 2 } })).data, "base64"));
      if (lebarWebp(fs.readFileSync(out)) !== 1600) { console.error(`lebar ${nm} bukan 1600 px`); process.exit(1); }
      try { execFileSync("exiftool", ["-q", "-api", "Compact=NoPadding", "-XMP-iptcExt:DigitalSourceType=http://cv.iptc.org/newscodes/digitalsourcetype/algorithmicMedia", "-overwrite_original", out]); } catch { console.warn("      (exiftool tidak ada, tag IPTC dilewati)"); }
      delete u.masalah;
      manifes[nm] = { w: 1600, h: g.h * 2, alt: g.alt, ...u, sha256: crypto.createHash("sha256").update(fs.readFileSync(out)).digest("hex") };
    }
    console.log(`${salah.length ? "GAGAL" : "ok   "} ${slug}/${g.nama}  huruf ${u.teksMin}px gambar ${u.porsiGambar} kata ${u.kata} font ${u.font}`); salah.forEach((s) => console.log("      - " + s));
    await p.close();
  }
  if (!pratinjau) { fs.mkdirSync(path.dirname(path.resolve(manifesFile)), { recursive: true }); fs.writeFileSync(manifesFile, JSON.stringify(manifes, null, 1) + "\n"); }
}
await b.close(); process.exit(gagal ? 1 : 0);
