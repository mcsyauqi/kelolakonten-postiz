// Gerbang tanggal terbit runtime untuk artikel Kelola Konten (tanpa dependensi).
//
// Artikel boleh di-deploy lebih awal dengan datePublished di masa depan. Sampai saat itu tiba:
//   - /artikel/<slug> membalas 404 (server.mjs),
//   - kartunya tidak muncul di hub /artikel/ (build-artikel-hub.mjs menyaring),
//   - entrinya disaring dari sitemap.xml, rss.xml, dan llms.txt saat disajikan,
//   - IndexNow tidak mengirim URL-nya.
// Begitu waktunya lewat, server.mjs menyusun ulang hub dan mengirim IndexNow (cek tiap 5 menit),
// jadi artikel terjadwal tayang sendiri tanpa deploy baru.
//
// Waktu terbit = datePublished pertama di berkas. Tanggal tanpa jam ("2026-12-15") dianggap 00:00 WIB.
import fs from 'node:fs';
import path from 'node:path';
import { grafisGagal } from './grafis/gerbang.mjs';

export function waktuTerbit(iso) {
  if (!iso) return NaN;
  const s = /^\d{4}-\d{2}-\d{2}$/.test(iso) ? `${iso}T00:00:00+07:00` : iso;
  return Date.parse(s);
}

// Artikel baru yang grafisnya masih kotak teks / huruf kecil DITAHAN (Infinity) walau tanggalnya lewat (Syauqi 2026-12-25).
export function waktuTayang(slug, html, iso) {
  const t = waktuTerbit(iso);
  if (Number.isNaN(t) || t < GRAFIS_SEJAK) return t;
  const g = grafisGagal(html);
  if (g.length && t < Date.now() + 2 * 864e5) console.warn(`DITAHAN ${slug}: ${g.length} grafis belum lolos (${g[0].src})`);
  return g.length ? Infinity : t;
}
export const GRAFIS_SEJAK = Date.parse('2026-12-27T00:00:00+07:00');

// Map slug -> epoch ms terbit, untuk semua public/artikel/<slug>.html.
export function jadwalArtikel(dirArtikel) {
  const map = new Map();
  for (const f of fs.readdirSync(dirArtikel)) {
    if (!f.endsWith('.html') || f === 'index.html') continue;
    const html = fs.readFileSync(path.join(dirArtikel, f), 'utf8');
    const iso = (html.match(/"datePublished"\s*:\s*"([^"]+)"/) || [])[1];
    const t = waktuTayang(f.slice(0, -5), html, iso);
    if (!Number.isNaN(t)) map.set(f.slice(0, -5), t);
  }
  return map;
}

export function slugBelumTerbit(jadwal, now = Date.now()) {
  return [...jadwal].filter(([, t]) => t > now).map(([s]) => s);
}

const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Buang <url>/<item>/baris yang menunjuk artikel belum terbit.
export function saringTeks(teks, slugs, jenis) {
  if (!slugs.length) return teks;
  const pola = new RegExp(`/artikel/(?:${slugs.map(escRe).join('|')})(?=[<\\s"?#)]|$)`);
  if (jenis === 'sitemap') return teks.replace(/[ \t]*<url>[\s\S]*?<\/url>\r?\n?/g, (b) => (pola.test(b) ? '' : b));
  if (jenis === 'rss') return teks.replace(/[ \t]*<item>[\s\S]*?<\/item>\r?\n?/g, (b) => (pola.test(b) ? '' : b));
  return teks.split(/\r?\n/).filter((l) => !pola.test(l)).join('\n');
}
