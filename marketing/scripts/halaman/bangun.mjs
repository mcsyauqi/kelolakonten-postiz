// Pembuat halaman alternatif, solusi, dan panduan (HTML statis, tanpa dependensi).
//   node scripts/halaman/bangun.mjs          tulis semua halaman + entri sitemap.xml
//   node scripts/halaman/bangun.mjs --check  exit 1 kalau ada halaman yang belum sinkron dengan isinya
// Isi tiap halaman: scripts/halaman/isi/*.mjs. Kepala dan kaki diambil dari public/harga.html supaya selalu sama dengan situs.
// Menambah halaman: tambah satu objek di berkas isi, tautkan dari halaman daftarnya, jalankan skrip ini lalu commit.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pasangKaki } from './kaki.mjs';
import { prefillHtml } from '../wa-prefill.mjs';
import alternatif from './isi/alternatif.mjs';
import solusi from './isi/solusi.mjs';
import panduan from './isi/panduan.mjs';

const akar = resolve(fileURLToPath(new URL('.', import.meta.url)), '..', '..', 'public');
const cek = process.argv.includes('--check');
const O = 'https://kelolakonten.com';
const baca = (f) => readFileSync(join(akar, f), 'utf8').replace(/\r\n/g, '\n');
const harga = baca('harga.html');
const header = harga.match(/<header class="site-nav">.*?<\/header>/s)[0];
const footer = harga.match(/<footer class="site-footer">.*?<\/footer>/s)[0];
const at = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const polos = (s) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;

const GAYA = `<style>.article-toc{max-height:none}.hal-aksi{display:flex;flex-wrap:wrap;gap:10px;margin:22px 0 0}.hal-batas{background:var(--mint);padding:20px 24px;margin:0 0 44px}.hal-batas p:last-child{margin:0}.kk-fig{margin:28px 0}.kk-fig img,.kk-fig video{display:block;width:100%;height:auto;border:1px solid var(--line);background:#fff}.kk-fig figcaption{margin-top:10px}.kk-table-wrap{overflow-x:auto;margin:22px 0 26px}.kk-table{width:100%;border-collapse:collapse;font-size:16px;min-width:620px}.kk-table caption,.kk-table th,.kk-table td{text-align:left;vertical-align:top;line-height:1.5}.hal-langkah{counter-reset:l;list-style:none;padding:0!important}.kk-cta p{margin-bottom:0}@media(max-width:700px){.hal-aksi .btn{width:100%;text-align:center;justify-content:center}}</style>`;

function halaman(h) {
  const url = O + h.url, naik = h.induk ? [h.induk] : [];
  const remah = [{ nama: 'Beranda', url: '/' }, ...naik, { nama: h.remah, url: h.url }];
  const gambar = h.gambar || '/og-default.png';
  const graf = [
    { '@type': 'WebPage', name: h.title, description: h.desc, url, inLanguage: 'id-ID', datePublished: h.terbit, dateModified: h.ubah || h.terbit, publisher: { '@type': 'Organization', name: 'Kelola Konten', url: O + '/', logo: { '@type': 'ImageObject', url: O + '/brand/icon-512.png' } } },
    { '@type': 'BreadcrumbList', itemListElement: remah.map((r, i) => ({ '@type': 'ListItem', position: i + 1, name: r.nama, item: O + r.url })) },
    { '@type': 'FAQPage', mainEntity: h.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: polos(a) } })) },
    ...(h.schema || []),
  ];
  const bagian = [...h.bagian, { id: 'faq', toc: 'Tanya jawab', faq: true }, ...(h.sumber ? [{ id: 'sumber', toc: 'Sumber', sumber: true }] : [])];
  const isi = bagian.map((b) => b.faq
    ? `<section id="faq" class="article-faq"><h2>Tanya jawab</h2>${h.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</section>\n<div class="kk-cta"><h2 style="border:0;padding:0">${h.ajakan[0]}</h2><p>${h.ajakan[1]}</p><div class="hal-aksi"><a class="btn btn-primary" href="https://app.kelolakonten.com/auth">Gabung daftar tunggu</a><a class="btn btn-ghost" href="https://wa.me/6285136212005">Tanya lewat WhatsApp</a></div></div>`
    : b.sumber
      ? `<section id="sumber" class="article-sources" style="margin-top:50px"><h2>Sumber</h2><p>${h.sumber[0]}</p><ul>${h.sumber.slice(1).map(([n, u]) => `<li><a href="${u}" rel="nofollow noopener" target="_blank">${n}</a></li>`).join('')}</ul></section>`
      : `<section id="${b.id}"><h2>${b.h2}</h2>${b.isi.trim()}</section>`).join('\n');
  let out = `<!doctype html><html lang="id"><head><script defer src="/analytics.js"></script><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${at(h.title)}</title><meta name="description" content="${at(h.desc)}"><link rel="canonical" href="${url}"><meta property="og:title" content="${at(h.title)}"><meta property="og:description" content="${at(h.desc)}"><meta property="og:type" content="website"><meta property="og:url" content="${url}"><meta property="og:image" content="${O}${gambar}">${h.gambar ? '' : '<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">'}<meta name="twitter:card" content="summary_large_image"><link rel="preload" href="/fonts/figtree-var-latin.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/fonts/bvp-500-latin.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/styles.css"><link rel="stylesheet" href="/articles.css">${GAYA}<link rel="alternate" type="application/rss+xml" title="Kelola Konten" href="/rss.xml">${ld({ '@context': 'https://schema.org', '@graph': graf })}<link rel="icon" href="/favicon.ico" sizes="32x32"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="manifest" href="/site.webmanifest"></head><body>${header}<main class="article-shell"><nav class="breadcrumbs" aria-label="Breadcrumb">${remah.map((r, i) => i === remah.length - 1 ? `<span>${r.nama}</span>` : `<a href="${r.url}">${r.nama}</a><span>/</span>`).join('')}</nav><header class="article-hero" style="--h:var(--${h.warna})"><p class="eyebrow">${h.label}</p><h1>${h.h1}</h1><p class="article-meta">${h.meta}</p><p class="article-lead">${h.lead}</p></header><div class="article-layout"><aside class="article-toc"><strong>Daftar isi</strong><ol>${bagian.map((b) => `<li><a href="#${b.id}">${b.toc}</a></li>`).join('')}</ol></aside><article class="article-body">
${isi}
</article></div></main>${footer}<script src="/app.js" defer></script></body></html>
`;
  out = pasangKaki(out);
  return prefillHtml ? prefillHtml(out) : out;
}

const semua = [...alternatif, ...solusi, ...panduan];
let beda = 0;
const tulis = (f, teks) => { const p = join(akar, f); if (existsSync(p) && readFileSync(p, 'utf8').replace(/\r\n/g, '\n') === teks) return; beda++; if (cek) return console.log('belum sinkron:', f); mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, teks); console.log('tulis', f); };
for (const h of semua) {
  const kurang = [h.title.length > 62 && `title ${h.title.length}`, (h.desc.length > 160 || h.desc.length < 110) && `desc ${h.desc.length}`, h.faq.length < 4 && 'faq < 4'].filter(Boolean);
  const html = halaman(h);
  if (html.includes('\u2014')) kurang.push('em dash');
  const kata = polos(html.replace(/<(script|style)[\s\S]*?<\/\1>|<header class="site-nav">[\s\S]*?<\/header>|<footer[\s\S]*?<\/footer>/g, ' ').replace(/</g, ' <')).split(' ').length;
  if (kata < 450) kurang.push(`kata ${kata}`);
  if (kurang.length) { console.error(`GAGAL ${h.url}: ${kurang.join(', ')}`); process.exitCode = 1; }
  if (process.argv.includes('--hitung')) console.log(h.url, kata, 'kata');
  tulis(h.url.endsWith('/') ? h.url.slice(1) + 'index.html' : h.url.slice(1) + '.html', html);
}
let peta = baca('sitemap.xml');
for (const h of semua) {
  const baris = `  <url><loc>${O}${h.url}</loc><lastmod>${(h.ubah || h.terbit).slice(0, 10)}</lastmod></url>\n`;
  const ada = new RegExp(`[ \\t]*<url><loc>${(O + h.url).replace(/[.?]/g, '\\$&')}</loc>.*?</url>\\n`);
  peta = ada.test(peta) ? peta.replace(ada, baris) : peta.replace('</urlset>', baris + '</urlset>');
}
tulis('sitemap.xml', peta);
if (cek && beda) process.exitCode = 1;
