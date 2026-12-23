// Tes gerbang tanggal terbit. Jalankan dari folder marketing/: node --test scripts/gerbang-terbit.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { jadwalArtikel, slugBelumTerbit, saringTeks, waktuTerbit } from './gerbang-terbit.mjs';

const wib = (s) => Date.parse(`${s}+07:00`);

function jadwalUji() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'kk-gerbang-'));
  const tulis = (slug, iso) => fs.writeFileSync(path.join(dir, `${slug}.html`), `<script type="application/ld+json">{"datePublished":"${iso}"}</script>`);
  tulis('kemarin', '2026-12-28T06:00:00+07:00');
  tulis('hari-ini', '2026-12-29T06:00:00+07:00');
  tulis('besok', '2026-12-30T06:00:00+07:00');
  const j = jadwalArtikel(dir);
  fs.rmSync(dir, { recursive: true });
  return j;
}

test('kemarin tampil, besok tidak', () => {
  assert.deepEqual(slugBelumTerbit(jadwalUji(), wib('2026-12-29T12:00:00')), ['besok']);
});

test('batas 05.59 tertahan, 06.00 WIB tayang', () => {
  const j = jadwalUji();
  assert.ok(slugBelumTerbit(j, wib('2026-12-29T05:59:59')).includes('hari-ini'));
  assert.ok(!slugBelumTerbit(j, wib('2026-12-29T06:00:00')).includes('hari-ini'));
});

test('tanggal tanpa jam dihitung 00.00 WIB, bukan UTC', () => {
  assert.equal(waktuTerbit('2026-12-29'), wib('2026-12-29T00:00:00'));
});

test('sitemap, rss, dan llms hanya membuang slug yang tertahan', () => {
  const u = (s) => `https://kelolakonten.com/artikel/${s}`;
  const sm = saringTeks(`<url><loc>${u('besok')}</loc></url>\n<url><loc>${u('besok-lusa')}</loc></url>\n`, ['besok'], 'sitemap');
  assert.ok(!sm.includes(`${u('besok')}<`) && sm.includes(u('besok-lusa')));
  const rss = saringTeks(`<item><link>${u('besok')}</link></item>\n<item><link>${u('kemarin')}</link></item>\n`, ['besok'], 'rss');
  assert.ok(!rss.includes(u('besok')) && rss.includes(u('kemarin')));
  assert.equal(saringTeks(`- [A](${u('besok')})\n- [B](${u('kemarin')})`, ['besok'], 'llms'), `- [B](${u('kemarin')})`);
});
