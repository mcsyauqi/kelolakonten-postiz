#!/usr/bin/env node
/**
 * periksa.mjs - menolak grafis artikel berupa kotak teks polos, font di luar tema, atau huruf terlalu kecil di HP.
 * Tanpa Chrome, jadi bisa dipakai di CI dan skrip penerbit.
 *   node periksa.mjs --html artikel.html --publik <akar berkas gambar> --manifes <manifes.json> [--maaf <daftar.json>]
 * Exit 1 kalau ada gambar badan yang gagal. --maaf = array src tunggakan lama yang dibekukan (hanya boleh berkurang).
 * Sebagai modul: import { cekHtml } from "./periksa.mjs".
 */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import tema from "./tema.mjs";

/** Lebar kolom gambar di layar 390 px (390 dikurangi jarak tepi situs). */
export const LEBAR_HP = tema.lebarKolomHp || 350;
export const BATAS = { teksHp: 11, porsiGambar: 0.15, jumlahGambar: 3, kata: 95, terisi: 0.85, font: [tema.huruf.judul.keluarga, tema.huruf.teks.keluarga] };

/** Lebar piksel berkas WebP yang sebenarnya (bukan yang tertulis di manifes). */
export function lebarWebp(b) {
  const t = b.toString("latin1", 12, 16);
  return t === "VP8X" ? 1 + b.readUIntLE(24, 3) : t === "VP8L" ? 1 + (b.readUInt32LE(21) & 0x3fff) : t === "VP8 " ? b.readUInt16LE(26) & 0x3fff : 0;
}

/** Nilai hasil ukur render.mjs. @returns {string[]} */
export function nilaiUkuran(u) {
  const e = [], hp = (u.teksMin * LEBAR_HP) / 800;
  if (!(hp >= BATAS.teksHp)) e.push(`huruf terkecil ${hp.toFixed(1)} px di layar 390 (minimal ${BATAS.teksHp})`);
  const asing = (u.font || ["tidak diketahui"]).filter((f) => /\(font komputer\)/.test(f) || f === "tidak diketahui");
  if (asing.length) e.push(`font bukan font situs: ${asing.join(", ")}`);
  if (!(u.porsiGambar >= BATAS.porsiGambar) || !(u.jumlahGambar >= BATAS.jumlahGambar)) e.push(`kotak teks polos: bagian bergambar ${Math.round((u.porsiGambar || 0) * 100)}% dan ${u.jumlahGambar || 0} objek (minimal ${BATAS.porsiGambar * 100}% dan ${BATAS.jumlahGambar})`);
  if (!(u.kata <= BATAS.kata)) e.push(`terlalu banyak teks: ${u.kata} kata (maksimal ${BATAS.kata})`);
  if (!(u.terisi >= BATAS.terisi)) e.push(`kanvas kosong di bawah: terisi ${Math.round(u.terisi * 100)}%`);
  return e;
}

/** Ukur SVG gaya lama supaya pesan gagalnya jelas. */
function nilaiSvg(file) {
  const s = fs.readFileSync(file, "utf8"), lebar = Number((s.match(/viewBox="[\d.-]+ [\d.-]+ ([\d.]+)/) || [])[1] || 800);
  const uk = [...s.matchAll(/font-size="([\d.]+)/g)].map((m) => Number(m[1])), e = ["SVG lewat <img> tidak bisa memuat font situs, tampil Arial"];
  if (uk.length && (Math.min(...uk) * LEBAR_HP) / lebar < BATAS.teksHp) e.push(`huruf terkecil ${((Math.min(...uk) * LEBAR_HP) / lebar).toFixed(1)} px di layar 390 (minimal ${BATAS.teksHp})`);
  const bentuk = (s.match(/<(path|polygon|ellipse|image)\b/g) || []).length, teks = (s.match(/<text\b/g) || []).length;
  if (teks > bentuk) e.push(`kotak teks polos: ${teks} baris teks, ${bentuk} bentuk gambar`);
  return e;
}

/** @returns {{src:string, alasan:string[]}[]} gambar badan yang gagal. berkas(src) => jalur lokal. */
export function cekHtml(html, manifes, berkas) {
  const hasil = [];
  if (/<svg\b[^>]*>[\s\S]*?<text\b/i.test(html)) hasil.push({ src: "(svg di dalam badan)", alasan: ["diagram SVG bertulisan di badan artikel"] });
  for (const src of new Set([...html.matchAll(/<img\b[^>]*?\bsrc=["']([^"']+)/gi)].map((m) => m[1]))) {
    const nama = src.split("?")[0].split("/").pop(), file = berkas(src.split("?")[0]), m = manifes[nama];
    const e = !file || !fs.existsSync(file) ? ["berkas tidak ada"]
      : /\.svg$/i.test(nama) ? nilaiSvg(file)
      : !m ? ["tidak dibuat render.mjs (tidak tercatat di manifes)"]
      : m.sha256 !== crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex") ? ["isi berkas berbeda dari hasil render yang diukur"]
      : m.jenis === "foto" ? (/^https:\/\//.test(m.sumber || "") && m.kredit ? [] : ["foto tanpa sumber/kredit"])
      : [...(lebarWebp(fs.readFileSync(file)) < 1600 ? ["berkas kurang dari 1600 px, buram di HP: render ulang dan naikkan v"] : []), ...nilaiUkuran(m)];
    if (e.length) hasil.push({ src, alasan: e });
  }
  return hasil;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const val = (n) => { const i = process.argv.indexOf(n); return i < 0 ? null : process.argv[i + 1]; };
  const [html, publik, mf, maaf] = ["--html", "--publik", "--manifes", "--maaf"].map(val);
  if (!html || !publik) { console.error("pakai: node periksa.mjs --html FILE --publik DIR --manifes FILE [--maaf FILE]"); process.exit(2); }
  const baca = (f, d) => (f && fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : d), beku = new Set(baca(maaf, []));
  const h = cekHtml(fs.readFileSync(html, "utf8"), baca(mf, {}), (s) => path.join(publik, s)).filter((x) => !beku.has(x.src));
  for (const x of h) console.log(`GAGAL ${x.src}\n      - ${x.alasan.join("\n      - ")}`);
  console.log(h.length ? `${h.length} grafis gagal` : "grafis LOLOS"); process.exit(h.length ? 1 : 0);
}
