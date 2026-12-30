// Menu utama di kepala semua halaman (idempoten, jalan juga di Dockerfile untuk artikel baru).
//   node scripts/halaman/kepala.mjs          pasang
//   node scripts/halaman/kepala.mjs --check  exit 1 kalau ada halaman yang belum sinkron
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const MENU = [
  ['Fitur', '/fitur'],
  ['Solusi', [['/solusi/umkm', 'UMKM'], ['/solusi/agensi', 'Agensi'], ['/solusi/kreator', 'Kreator'], ['/solusi/', 'Semua solusi']]],
  ['Harga', '/harga'],
  ['Tools gratis', '/alat/cek-engagement-rate'],
  ['Panduan', [['/panduan', 'Panduan video'], ['/artikel/', 'Artikel']]],
];
const a = (u, n) => `<a href="${u}">${n}</a>`;
const NAV = `<nav class="nav-links" data-nav aria-label="Menu utama">${MENU.map(([n, t]) => typeof t === 'string' ? a(t, n)
  : `<details class="nav-drop"><summary>${n}</summary><div class="nav-panel">${t.map(([u, x]) => a(u, x)).join('')}</div></details>`).join('')}<a class="nav-masuk" href="https://app.kelolakonten.com/auth/login">Masuk</a></nav>`;

const akar = resolve(fileURLToPath(new URL('.', import.meta.url)), '..', '..', 'public');
const cek = process.argv.includes('--check');
let n = 0;
for (const f of readdirSync(akar, { recursive: true })) {
  if (!String(f).endsWith('.html')) continue;
  const p = join(akar, String(f)), lama = readFileSync(p, 'utf8');
  const baru = lama.replace(/(<header class="site-nav"[^>]*>[\s\S]*?)<nav class="nav-links"[\s\S]*?<\/nav>/, (_, awal) => awal + NAV)
    // Pendaftaran sudah dibuka (30 Des 2026): tombol lama di draf artikel ikut diganti.
    .replace(/(href="https:\/\/app\.kelolakonten\.com\/auth"[^>]*>)Gabung daftar tunggu/g, '$1Daftar gratis');
  if (!baru.includes(NAV)) { console.error(`kepala: menu tidak terpasang di ${f}`); process.exitCode = 1; }
  if (lama !== baru) { if (!cek) writeFileSync(p, baru); n++; }
}
console.log(`kepala: ${n} halaman ${cek ? 'belum sinkron' : 'diperbarui'}`);
if (cek && n) process.exitCode = 1;
