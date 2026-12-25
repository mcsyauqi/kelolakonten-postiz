#!/usr/bin/env node
/** Render naskah lalu pasang di artikel: node scripts/grafis/pasang.mjs <slug> [...]. Urutan naskah = urutan gambar isi
 *  selain tangkapan layar/foto asli. Berkas lama tidak dihapus. LIHAT dulu dengan render.mjs --pratinjau. */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
const DIR = import.meta.dirname, PUB = path.resolve(DIR, '../../public');
for (const slug of process.argv.slice(2)) {
  const naskah = path.join(DIR, 'naskah', `${slug}.mjs`), file = path.join(PUB, 'artikel', `${slug}.html`);
  execFileSync(process.execPath, [path.join(DIR, 'render.mjs'), naskah, '--ke', path.join(PUB, 'artikel/gambar'), '--manifes', path.join(DIR, 'manifes.json')], { stdio: 'inherit' });
  const daftar = (await import(pathToFileURL(naskah))).default, html = fs.readFileSync(file, 'utf8');
  const a = html.search(/<article class="article-body"/), e = html.lastIndexOf('</article>'); let i = 0;
  const baru = html.slice(a, e).replace(/(<figure class="kk-fig kk-hero-fig">)?<img\b[^>]*>/g, (s, hero) => {
    if (hero || /alt="(Tangkapan layar|Foto)/i.test(s)) return s;
    const g = daftar[i++]; if (!g) return s;
    return s.replace(/src="[^"]*"/, `src="/artikel/gambar/grafis-${g.nama}-v${g.v || 1}.webp"`).replace(/alt="[^"]*"/, `alt="${g.alt.replace(/"/g, '&quot;')}"`).replace(/width="\d+"/, 'width="1600"').replace(/height="\d+"/, `height="${g.h * 2}"`);
  });
  if (i !== daftar.length) throw new Error(`${slug}: ${i} gambar di artikel, ${daftar.length} di naskah`);
  fs.writeFileSync(file, html.slice(0, a) + baru + html.slice(e)); console.log(`dipasang: ${slug} (${i})`);
}
