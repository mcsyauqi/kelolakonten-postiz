// Tautan Solusi, Alternatif, dan Panduan di kaki semua halaman (idempoten, jalan juga di Dockerfile untuk artikel baru).
//   node scripts/halaman/kaki.mjs
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const T = [['/solusi/', 'Solusi'], ['/alternatif/', 'Bandingkan alternatif'], ['/panduan', 'Panduan mulai']];
export function pasangKaki(t) {
  const i = t.lastIndexOf('<footer');
  if (i < 0 || t.indexOf('href="/solusi/"', i) > 0) return t;
  const kaki = t.slice(i)
    .replace('<a href="/harga">Status harga</a><a href="https://app', `<a href="/harga">Status harga</a>${T.map(([u, n]) => `<a href="${u}">${n}</a>`).join('')}<a href="https://app`)
    .replace('<li><a href="/harga">Status harga</a></li>', `<li><a href="/harga">Status harga</a></li>${T.map(([u, n]) => `<li><a href="${u}">${n}</a></li>`).join('')}`);
  return t.slice(0, i) + kaki;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const akar = resolve(fileURLToPath(new URL('.', import.meta.url)), '..', '..', 'public');
  let n = 0;
  for (const f of readdirSync(akar, { recursive: true })) {
    if (!String(f).endsWith('.html')) continue;
    const p = join(akar, String(f)), a = readFileSync(p, 'utf8'), b = pasangKaki(a);
    if (a !== b) { writeFileSync(p, b); n++; }
  }
  console.log(`kaki: ${n} halaman diperbarui`);
}
