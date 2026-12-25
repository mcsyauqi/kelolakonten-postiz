/**
 * Gerbang grafis badan artikel (Syauqi 2026-12-25). Semua gambar isi selain tangkapan layar/foto asli (alt diawali
 * "Tangkapan layar" atau "Foto") wajib keluaran scripts/grafis/render.mjs: tercatat di manifes, 1600 px, huruf situs.
 * Dipakai scripts/gerbang-terbit.mjs (server, hub, IndexNow): artikel yang gagal tidak tayang. Tanpa dependensi.
 *   node scripts/grafis/gerbang.mjs [slug ...]     exit 1 bila slug yang disebut gagal; tanpa slug = hitung tunggakan
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { cekHtml } from './periksa.mjs';
const DIR = path.dirname(fileURLToPath(import.meta.url)), PUBLIK = path.resolve(DIR, '../../public');
const manifes = JSON.parse(fs.readFileSync(path.join(DIR, 'manifes.json'), 'utf8'));
export const badan = (html) => (html.match(/<article class="article-body"[\s\S]*<\/article>/i) || [''])[0].replace(/<figure class="kk-fig kk-hero-fig">[\s\S]*?<\/figure>/g, '').replace(/<img\b[^>]*alt="(Tangkapan layar|Foto)[^>]*>/gi, '');
export const grafisGagal = (html) => cekHtml(badan(html), manifes, (s) => path.join(PUBLIK, s));
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const mau = process.argv.slice(2), art = path.join(PUBLIK, 'artikel'); let gagal = 0, n = 0, baik = 0;
  for (const f of fs.readdirSync(art)) {
    if (!f.endsWith('.html') || f === 'index.html' || (mau.length && !mau.includes(f.slice(0, -5)))) continue;
    const h = fs.readFileSync(path.join(art, f), 'utf8'), g = grafisGagal(h); gagal += g.length; if (g.length) n++;
    baik += (badan(h).match(/<img\b/g) || []).length - g.length;
    if (mau.length) g.forEach((x) => console.log(`GAGAL ${f}: ${x.src}: ${x.alasan.join('; ')}`));
  }
  console.log(`grafis: ${baik} lolos, ${gagal} belum di ${n} artikel`); process.exit(mau.length && gagal ? 1 : 0);
}
