#!/usr/bin/env node
// Memasang hasil render.mjs ke artikel: ganti src gambar lama dengan nama baru (nama baru wajib, cache Cloudflare 7 hari),
// perbarui width/height sesuai berkas, alt, dan figcaption. Untuk hero juga og:image + JSON-LD image.
// Pakai (dari website/marketing): node scripts/ilustrasi/pasang.mjs scripts/ilustrasi/spec/<slug>.json
// Field spec yang dipakai: out, ganti (nama berkas lama), alt, keterangan (HTML figcaption, opsional), og (path png og baru, hero saja), ogLama.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const specPath = process.argv[2];
const slug = path.basename(specPath, '.json');
const fArt = path.join(root, 'public/artikel', `${slug}.html`);
let html = fs.readFileSync(fArt, 'utf8');
const ukuran = (p) => execFileSync('python', ['-c', 'import sys;from PIL import Image;print(*Image.open(sys.argv[1]).size)', p]).toString().trim().split(' ').map(Number);
const escAttr = (t) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

for (const sp of JSON.parse(fs.readFileSync(specPath, 'utf8'))) {
  if (sp.og && sp.ogLama && html.includes(`/artikel/gambar/${sp.ogLama}`)) { html = html.split(`/artikel/gambar/${sp.ogLama}`).join('/' + sp.og.replace(/^public\//, '')); console.log('og', sp.ogLama, '->', sp.og); }
  if (!sp.ganti) continue;
  const baru = '/' + sp.out.replace(/^public\//, '');
  const lama = `/artikel/gambar/${sp.ganti}`;
  if (!html.includes(lama) && html.includes(baru)) { console.log('sudah terpasang', baru); continue; }
  if (!html.includes(lama)) { console.error('TIDAK DITEMUKAN di artikel:', lama); process.exitCode = 1; continue; }
  const [w, h] = ukuran(path.join(root, sp.out));
  // tag img yang memuat gambar lama
  html = html.replace(new RegExp(`<img([^>]*?)src="${lama.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"([^>]*)>`, 'g'), (m, a, b) => {
    let tag = `<img${a}src="${baru}"${b}>`;
    tag = tag.replace(/width="\d+"/, `width="${w}"`).replace(/height="\d+"/, `height="${h}"`);
    if (sp.alt) tag = tag.replace(/alt="[^"]*"/, `alt="${escAttr(sp.alt)}"`);
    return tag;
  });
  if (sp.keterangan) {
    html = html.replace(new RegExp(`(<img[^>]*src="${baru.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[^>]*>\\s*<figcaption>)[\\s\\S]*?(</figcaption>)`), (m, a, b) => a + sp.keterangan + b);
  }
  // sisa rujukan (JSON-LD image, dll.) ke berkas lama
  html = html.split(`https://kelolakonten.com${lama}`).join(`https://kelolakonten.com${baru}`).split(lama).join(baru);
  console.log('pasang', sp.ganti, '->', baru, `${w}x${h}`);
}
fs.writeFileSync(fArt, html);
