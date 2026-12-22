#!/usr/bin/env node
/**
 * Hiasan tanggal artikel (desain "Kalender Sebulan", 2026-12-22). Tidak mengubah kata apa pun:
 * - <header class="article-hero"> mendapat data-hari="0-6" (hari terbit, 0 = Minggu) untuk warna sel,
 * - angka tanggal terbit dibungkus <b> supaya tampil besar.
 * Dipakai Dockerfile saat build, jadi artikel baru yang ditulis dengan pola lama ikut otomatis. Boleh diulang.
 *   node scripts/hiasan-tanggal.mjs           tulis
 *   node scripts/hiasan-tanggal.mjs --check   exit 1 kalau ada yang belum sinkron
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const hariDari = (iso) => new Date(`${iso.slice(0, 10)}T00:00:00Z`).getUTCDay();

export function hiasTanggal(html) {
  const terbit = (html.match(/"datePublished"\s*:\s*"(\d{4}-\d{2}-\d{2})/) || html.match(/<p class="article-meta">[^<]*<time datetime="(\d{4}-\d{2}-\d{2})/) || [])[1];
  if (!terbit) return html;
  return html
    .replace(/<header class="article-hero"(?: data-hari="\d")?>/, `<header class="article-hero" data-hari="${hariDari(terbit)}">`)
    .replace(/(<p class="article-meta">[^<]*<time datetime="[^"]*">)(\d{1,2})( )/, '$1<b>$2</b>$3');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const pub = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
  const berkas = [...fs.readdirSync(path.join(pub, 'artikel')).filter((f) => f.endsWith('.html') && f !== 'index.html').map((f) => path.join(pub, 'artikel', f)), ...['privacy.html', 'terms.html', 'en/privacy.html', 'en/terms.html'].map((f) => path.join(pub, f))];
  const beda = berkas.map((f) => [f, fs.readFileSync(f, 'utf8')]).map(([f, a]) => [f, a, hiasTanggal(a)]).filter(([, a, b]) => a !== b);
  if (process.argv.includes('--check')) {
    if (beda.length) { console.error(`[tanggal] belum sinkron: ${beda.map(([f]) => path.relative(pub, f)).join(', ')}`); process.exit(1); }
  } else for (const [f, , b] of beda) fs.writeFileSync(f, b);
  console.log(`[tanggal] ${berkas.length} berkas, ${beda.length} diperbarui`);
}
