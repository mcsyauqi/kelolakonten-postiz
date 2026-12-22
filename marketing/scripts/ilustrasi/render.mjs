#!/usr/bin/env node
// Generator ilustrasi artikel Kelola Konten (standar Syauqi 2026-12-16).
// Pakai (dari folder website/marketing):
//   node scripts/ilustrasi/render.mjs scripts/ilustrasi/spec/<slug>.json [--preview <folder>]
// Spec = array objek { "template": "...", "out": "public/artikel/gambar/<slug>-<nama>-v2.webp", ...data }.
// Template: hero (5 gaya bergiliran) | langkah | banding | papan | kalender | tangkapan | tautan | storyboard.
// Font = berkas font situs (public/fonts), bukan font sistem. Gagal (exit 1) kalau font tidak termuat,
// teks bertumpuk, teks meluber, atau ada teks isi di bawah 32px (kredit di kaki 25px) pada kanvas 1080 (tidak terbaca di layar 390px).
// Playwright tidak dipasang di repo (jangan tambah paket): dicari dari env PLAYWRIGHT_FROM, default workspace Creativism.
// WebP dibuat lewat Python Pillow (python -c ...), karena sharp juga tidak dipasang.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { TEMPLATES, baseCss } from './templates.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..'); // website/marketing
const from = process.env.PLAYWRIGHT_FROM || 'D:/Projects/Creativism App/creativism-app';
const { chromium } = createRequire(path.join(from, 'package.json'))('playwright');

const args = process.argv.slice(2);
const pi = args.indexOf('--preview'); const preview = pi >= 0 ? args.splice(pi, 2)[1] : null;
const hanya = (() => { const i = args.indexOf('--hanya'); return i >= 0 ? args.splice(i, 2)[1].split(',') : null; })();
if (!args.length) { console.error('pakai: node scripts/ilustrasi/render.mjs <spec.json> [--preview dir] [--hanya nama1,nama2]'); process.exit(2); }

const fontUrl = (f) => pathToFileURL(path.join(root, 'public/fonts', f)).href;
const asset = (p) => (/^(https?:|data:|file:)/.test(p) ? p : pathToFileURL(path.resolve(root, p.replace(/^\//, ''))).href);
const browser = await chromium.launch();
let gagal = 0;
for (const sp of args) {
  const list = JSON.parse(fs.readFileSync(path.resolve(sp), 'utf8'));
  for (const spec of (Array.isArray(list) ? list : [list])) {
    if (hanya && !hanya.some((h) => spec.out.includes(h))) continue;
    const tpl = TEMPLATES[spec.template];
    if (!tpl) { console.error('template tidak dikenal:', spec.template); gagal++; continue; }
    const r = tpl(spec, { asset });
    const width = Math.round(r.width); const h0 = Math.round(r.height);
    const doc = `<!doctype html><html lang="id"><head><meta charset="utf-8"><style>
@font-face{font-family:Figtree;src:url('${fontUrl('figtree-var-latin.woff2')}') format('woff2');font-weight:300 900}
@font-face{font-family:'Be Vietnam Pro';src:url('${fontUrl('bvp-500-latin.woff2')}') format('woff2');font-weight:400 600}
${baseCss}</style></head><body><div id="kanvas" style="width:${width}px;height:${h0}px">${r.html}</div></body></html>`;
    const page = await browser.newPage({ viewport: { width, height: h0 }, deviceScaleFactor: 1 });
    const tmp = path.join(os.tmpdir(), `kk-ilustrasi-${process.pid}.html`);
    fs.writeFileSync(tmp, doc);
    await page.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const fonts = await page.evaluate(() => [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family.replace(/"/g, '')));
    const butuhBvp = await page.evaluate(() => !!document.querySelector('.h'));
    if (!fonts.includes('Figtree') || (butuhBvp && !fonts.includes('Be Vietnam Pro'))) { console.error('FONT SITUS GAGAL DIMUAT', spec.out, fonts); gagal++; await page.close(); continue; }
    let height = h0;
    if (r.autoH) {
      const b = await page.evaluate(() => Math.max(...[...document.querySelectorAll('#kanvas [data-teks], #kanvas .kartu, #kanvas .obj, #kanvas [data-klip]')].filter((e) => !e.closest('.kaki') && !(e.parentElement && e.parentElement.closest('[data-klip]'))).map((e) => e.getBoundingClientRect().bottom)));
      height = Math.ceil(b + 120);
      await page.setViewportSize({ width, height });
      await page.evaluate((h) => { document.getElementById('kanvas').style.height = h + 'px'; }, height);
    }
    const cek = await page.evaluate(() => {
      const k = document.getElementById('kanvas').getBoundingClientRect();
      const els = [...document.querySelectorAll('[data-teks]')].map((e) => [e, e.getBoundingClientRect()]);
      const tindih = [];
      for (let i = 0; i < els.length; i++) for (let j = i + 1; j < els.length; j++) {
        const a = els[i][1], b = els[j][1];
        if (els[i][0].contains(els[j][0]) || els[j][0].contains(els[i][0])) continue;
        if (a.left < b.right - 2 && b.left < a.right - 2 && a.top < b.bottom - 2 && b.top < a.bottom - 2) tindih.push(els[i][0].textContent.slice(0, 24) + ' / ' + els[j][0].textContent.slice(0, 24));
      }
      const luber = els.filter(([e, r]) => r.right > k.right + 1 || r.left < k.left - 1 || r.bottom > k.bottom + 1 || e.scrollWidth > e.clientWidth + 2).map(([e]) => e.textContent.trim().slice(0, 40));
      const kecil = els.filter(([e]) => parseFloat(getComputedStyle(e).fontSize) < (e.closest('.kaki') ? 25 : 32)).map(([e]) => e.textContent.trim().slice(0, 30));
      return { tindih, luber, kecil };
    });
    for (const [k, v] of Object.entries(cek)) if (v.length) { console.error(`TEKS ${k.toUpperCase()}:`, spec.out, v); gagal++; }
    const png = await page.screenshot({ clip: { x: 0, y: 0, width, height } });
    await page.close();
    const out = path.resolve(root, spec.out);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    const tmpPng = path.join(os.tmpdir(), `kk-ilustrasi-${process.pid}.png`);
    fs.writeFileSync(tmpPng, png);
    execFileSync('python', ['-c', 'import sys;from PIL import Image;Image.open(sys.argv[1]).convert("RGB").save(sys.argv[2],quality=86,method=6)', tmpPng, out]);
    if (spec.og) fs.copyFileSync(tmpPng, path.resolve(root, spec.og));
    if (preview) { fs.mkdirSync(preview, { recursive: true }); fs.copyFileSync(tmpPng, path.join(preview, path.basename(out).replace(/\.webp$/, '.png'))); }
    console.log('OK', spec.out, `${width}x${height}`);
  }
}
await browser.close();
process.exit(gagal ? 1 : 0);
