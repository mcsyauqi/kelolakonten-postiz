// Template ilustrasi artikel Kelola Konten. Dipanggil oleh render.mjs.
// Prinsip (standar Syauqi 2026-12-16): adegan/objek, komposisi kuat, bukan kotak teks polos;
// teks minimal 30px di kanvas 1080 supaya terbaca di layar 390px; font situs (Be Vietnam Pro + Figtree).
import { C, obj, AKSEN } from './ikon.mjs';

const esc = (t = '') => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const T = (t, cls = '', st = '') => `<div data-teks class="${cls}" style="${st}">${esc(t)}</div>`;
const aksenKe = (i, mulai = 0) => ['blue', 'teal', 'violet', 'orange', 'yellow', 'soft'][(i + mulai) % 4];
const warna = { blue: C.blue, teal: C.teal, violet: C.violet, orange: C.orange, yellow: C.yellow, soft: C.soft };
const muda = { blue: C.pale, teal: C.mint, violet: C.lilac, orange: C.peach, yellow: C.cream, soft: C.pale };

export const baseCss = `
*{box-sizing:border-box;margin:0;padding:0}
body{background:#fff;font-family:Figtree,sans-serif;color:${C.ink};-webkit-font-smoothing:antialiased}
#kanvas{position:relative;overflow:hidden}
.h{font-family:'Be Vietnam Pro',Figtree,sans-serif;font-weight:400;letter-spacing:-.02em;line-height:1.08}
.lat-grid{background-color:${C.canvas};background-image:linear-gradient(${C.line} 1.5px,transparent 1.5px),linear-gradient(90deg,${C.line} 1.5px,transparent 1.5px);background-size:54px 54px}
.lat-pucat{background-color:${C.pale};background-image:radial-gradient(${C.soft} 2px,transparent 2.5px);background-size:36px 36px}
.lat-biru{background-color:${C.blue};background-image:linear-gradient(rgba(255,255,255,.09) 1.5px,transparent 1.5px),linear-gradient(90deg,rgba(255,255,255,.09) 1.5px,transparent 1.5px);background-size:54px 54px;color:#fff}
.lat-gelap{background-color:${C.dark};background-image:radial-gradient(circle at 85% 10%,rgba(30,91,216,.55),transparent 45%),radial-gradient(circle at 5% 100%,rgba(106,79,209,.35),transparent 40%);color:#fff}
.kepala{position:absolute;left:64px;right:64px;top:58px}
.kepala .h{font-size:60px}
.kepala .sub{font-size:33px;margin-top:16px;color:${C.muted};line-height:1.3}
.lat-biru .kepala .sub,.lat-gelap .kepala .sub{color:#DCE6FB}
.kaki{position:absolute;left:64px;right:64px;bottom:34px;display:flex;justify-content:space-between;align-items:center;font-size:25px;font-weight:700;color:${C.blue}}
.lat-biru .kaki,.lat-gelap .kaki{color:#fff}
.kaki .kredit{font-weight:500;color:${C.muted};max-width:76%}
.lat-biru .kaki .kredit,.lat-gelap .kaki .kredit{color:#DCE6FB}
.merek{display:flex;align-items:center;gap:12px;white-space:nowrap}
.merek i{display:grid;grid-template-columns:1fr 1fr;gap:4px;width:30px;height:30px}
.merek i b{border-radius:4px;background:currentColor}.merek i b:nth-child(2){opacity:.55}.merek i b:nth-child(3){opacity:.75}
.lencana{display:inline-flex;align-items:center;justify-content:center;width:62px;height:62px;border-radius:50%;background:${C.ink};color:#fff;font-weight:800;font-size:32px;border:4px solid #fff;box-shadow:0 6px 14px rgba(23,35,56,.25)}
.kartu{background:#fff;border:3px solid ${C.ink};border-radius:26px;box-shadow:8px 9px 0 rgba(23,35,56,.14)}
`;
const merek = '<span class="merek"><i><b></b><b></b><b></b><b></b></i>kelolakonten.com</span>';
const kaki = (kredit) => `<div class="kaki">${kredit ? `<span class="kredit" data-teks>${esc(kredit)}</span>` : '<span></span>'}${merek}</div>`;
const kepala = (sp) => `<div class="kepala">${T(sp.judul, 'h')}${sp.sub ? T(sp.sub, 'sub') : ''}</div>`;
const tinggiKepala = (sp) => (sp.sub ? 210 : 150) + (String(sp.judul).length > 30 ? 64 : 0);

// ---------- langkah: jalur langkah bergambar ----------
function langkah(sp) {
  const L = sp.langkah; const dua = L.length > 4 && sp.kolom !== 1; const W = 1080;
  const top = tinggiKepala(sp) + 40; const adaTeks = L.some((x) => x.teks); const rowH = sp.rowH || (dua ? (adaTeks ? 300 : 225) : 230);
  const perKol = dua ? Math.ceil(L.length / 2) : L.length;
  const colW = dua ? 476 : 952;
  let html = kepala(sp);
  L.forEach((s, i) => {
    const col = dua ? Math.floor(i / perKol) : 0; const row = dua ? i % perKol : i;
    const x = 64 + col * (colW + 0); const y = top + row * rowH; const ak = s.aksen || aksenKe(i, sp.mulai || 0);
    if (row < perKol - 1 && i < L.length - 1) html += `<div style="position:absolute;left:${x + 84}px;top:${y + 170}px;height:${rowH - 170}px;border-left:6px dashed ${sp.latar === 'biru' || sp.latar === 'gelap' ? 'rgba(255,255,255,.55)' : C.soft}"></div>`;
    html += `<div style="position:absolute;left:${x}px;top:${y}px;width:174px;height:174px;border-radius:50%;background:${muda[ak]};border:3px solid ${C.ink};display:grid;place-items:center">${obj(s.ikon, 128, ak)}</div>`;
    html += `<div style="position:absolute;left:${x + 118}px;top:${y - 8}px"><span class="lencana" style="background:${warna[ak] === C.yellow ? C.ink : warna[ak]}">${i + 1}</span></div>`;
    const tx = x + 200; const tw = colW - 200 - (dua ? 18 : 0);
    html += `<div style="position:absolute;left:${tx}px;top:${y + 14}px;width:${tw}px">${T(s.judul, '', `font-weight:800;font-size:${dua ? 36 : 40}px;line-height:1.15`)}${s.teks ? T(s.teks, '', `font-size:${dua ? 32 : 34}px;line-height:1.3;margin-top:10px;opacity:.86`) : ''}</div>`;
  });
  const H = top + perKol * rowH + 70;
  return { width: W, height: H, autoH: true, html: `<div id="isi" class="lat-${sp.latar || 'grid'}" style="position:absolute;inset:0">${html}${kaki(sp.kredit)}</div>` };
}

// ---------- banding: dua panel berhadapan dengan objek besar ----------
function banding(sp) {
  const W = 1080; const top = tinggiKepala(sp) + 34;
  const panel = (p, x, i) => {
    const ak = p.aksen || (i ? 'orange' : 'blue');
    const rows = (p.poin || []).map((t, k) => {
      const tanda = Array.isArray(t) ? t[0] : (p.tanda || 'centang'); const isi = Array.isArray(t) ? t[1] : t;
      return `<div style="display:flex;gap:16px;align-items:flex-start;margin-top:${k ? 22 : 0}px">${obj(tanda, 46, tanda === 'silang' ? 'orange' : 'teal')}${T(isi, '', 'font-size:33px;line-height:1.28;flex:1')}</div>`;
    }).join('');
    return `<div class="kartu" style="position:absolute;left:${x}px;top:${top}px;width:462px;overflow:hidden">
      <div style="height:250px;background:${muda[ak]};border-bottom:3px solid ${C.ink};display:grid;place-items:center;position:relative">
        <div style="position:absolute;width:210px;height:210px;border-radius:50%;background:${warna[ak]};opacity:.22"></div>${obj(p.ikon, 180, ak, i ? 5 : -5)}
        ${p.ikon2 ? `<div style="position:absolute;right:28px;top:22px">${obj(p.ikon2, 82, i ? 'blue' : 'yellow', 10)}</div>` : ''}
      </div>
      <div style="padding:26px 30px 34px">${T(p.label, 'h', `font-size:42px;color:${warna[ak] === C.yellow ? C.ink : warna[ak]};margin-bottom:22px`)}${rows}</div></div>`;
  };
  const vs = sp.tengah ? `<div style="position:absolute;left:${W / 2 - 52}px;top:${top + 200}px;width:104px;height:104px;border-radius:50%;background:${C.yellow};border:3px solid ${C.ink};display:grid;place-items:center;font-weight:800;font-size:32px;z-index:3">${esc(sp.tengah)}</div>` : '';
  return { width: W, height: 1200, autoH: true, html: `<div class="lat-${sp.latar || 'pucat'}" style="position:absolute;inset:0">${kepala(sp)}${panel(sp.kiri, 64, 0)}${panel(sp.kanan, 554, 1)}${vs}${kaki(sp.kredit)}</div>` };
}

// ---------- papan: kartu bergambar seperti papan rencana ----------
function papan(sp) {
  const W = 1080; const k = sp.kolom || 2; const gap = 30; const cw = (W - 128 - gap * (k - 1)) / k;
  const top = tinggiKepala(sp) + 30;
  const cards = sp.kartu.map((c, i) => {
    const ak = c.aksen || aksenKe(i, sp.mulai || 0); const rot = sp.miring === false ? 0 : (i % 2 ? 1 : -1) * 0.8;
    if (k === 1) return `<div class="kartu" style="transform:rotate(${rot / 2}deg);overflow:hidden;display:flex;align-items:stretch">
      <div style="flex:0 0 190px;background:${muda[ak]};border-right:3px solid ${C.ink};display:grid;place-items:center;padding:18px 0;position:relative"><div style="position:absolute;width:130px;height:130px;border-radius:50%;background:${warna[ak]};opacity:.25"></div>${obj(c.ikon, 136, ak, i % 2 ? 6 : -6)}</div>
      <div style="padding:24px 30px;display:flex;flex-direction:column;justify-content:center;flex:1">${T(c.judul, 'h', `font-size:44px;color:${ak === 'yellow' || ak === 'soft' ? C.ink : warna[ak]}`)}${c.teks ? T(c.teks, '', 'font-size:33px;line-height:1.28;margin-top:10px') : ''}</div></div>`;
    return `<div class="kartu" style="width:${cw}px;transform:rotate(${rot}deg);overflow:hidden;display:flex;flex-direction:column">
      <div style="background:${muda[ak]};${c.teks ? `border-bottom:3px solid ${C.ink};` : 'flex:1;'}padding:20px 24px;display:flex;align-items:center;gap:18px">${obj(c.ikon, k === 3 ? 92 : 104, ak)}${T(c.judul, '', `font-weight:800;font-size:${k === 3 ? 32 : 36}px;line-height:1.12;flex:1`)}</div>
      ${c.teks ? `<div style="padding:20px 24px 24px">${T(c.teks, '', `font-size:${k === 3 ? 32 : 33}px;line-height:1.3`)}</div>` : ''}</div>`;
  }).join('');
  return { width: W, height: 1200, autoH: true, html: `<div class="lat-${sp.latar || 'grid'}" style="position:absolute;inset:0">${kepala(sp)}<div style="position:absolute;left:64px;right:64px;top:${top}px;display:grid;grid-template-columns:repeat(${k},1fr);gap:${gap}px;align-items:stretch">${cards}</div>${kaki(sp.kredit)}</div>` };
}

// ---------- kalender: lembar perencana mingguan / fase ----------
function kalender(sp) {
  const W = 1080; const top = tinggiKepala(sp) + 30;
  const rows = sp.baris.map((r, i) => {
    const ak = r.aksen || aksenKe(i, sp.mulai || 0);
    return `<div style="display:flex;align-items:center;gap:22px;padding:18px 26px;border-top:${i ? `2px dashed ${C.line}` : '0'}">
      <div style="flex:0 0 ${sp.lebarHari || 150}px;min-height:${sp.tinggiHari || 92}px;padding:8px 8px;border-radius:18px;background:${warna[ak]};color:${ak === 'yellow' || ak === 'soft' ? C.ink : '#fff'};border:3px solid ${C.ink};display:grid;place-items:center;text-align:center;font-weight:800;font-size:32px;line-height:1.05;padding:0 8px">${T(r.hari, '', '')}</div>
      ${obj(r.ikon, 84, ak)}
      <div style="flex:1">${T(r.judul, '', 'font-weight:800;font-size:34px;line-height:1.15')}${r.teks ? T(r.teks, '', 'font-size:32px;line-height:1.28;margin-top:6px;opacity:.85') : ''}</div></div>`;
  }).join('');
  const rings = Array.from({ length: 9 }, (_, i) => `<span style="width:22px;height:42px;border-radius:12px;border:4px solid ${C.ink};background:${C.canvas}"></span>`).join('');
  return { width: W, height: 1200, autoH: true, html: `<div class="lat-${sp.latar || 'biru'}" style="position:absolute;inset:0">${kepala(sp)}
    <div class="kartu" style="position:absolute;left:64px;right:64px;top:${top + 18}px;color:${C.ink}">
      <div style="height:64px;background:${C.ink};border-radius:22px 22px 0 0;display:flex;align-items:center;justify-content:space-between;padding:0 36px">${T(sp.label || 'Rencana', '', 'color:#fff;font-weight:700;font-size:32px')}<span style="width:18px;height:18px;border-radius:50%;background:${C.yellow}"></span></div>
      <div style="position:absolute;top:-26px;left:60px;right:60px;display:flex;justify-content:space-between">${rings}</div>
      <div style="padding:8px 0 14px">${rows}</div></div>${kaki(sp.kredit)}</div>` };
}

// ---------- tangkapan: tangkapan layar ASLI beranotasi (UI aplikasi nyata) ----------
// panel: [{src, crop:[x,y,w,h], skala, penanda:[{x,y,r}], judul, teks}] ; koordinat penanda dalam piksel sumber (sebelum crop)
function tangkapan(sp, { asset }) {
  const W = 1080; const top = tinggiKepala(sp) + 26; const n = sp.panel.length; const gap = 26;
  const pw = (W - 128 - gap * (n - 1)) / n;
  const cols = sp.panel.map((p, i) => {
    const [cx, cy, cw, ch] = p.crop; const sk = pw / cw; const ph = ch * sk; const ak = p.aksen || aksenKe(i, 0);
    const marks = (p.penanda || []).map((m) => `<div style="position:absolute;left:${(m.x - cx) * sk - (m.r || 40) * sk}px;top:${(m.y - cy) * sk - (m.r || 40) * sk}px;width:${2 * (m.r || 40) * sk}px;height:${2 * (m.r || 40) * sk}px;border-radius:50%;border:7px solid ${C.yellow};box-shadow:0 0 0 4px ${C.ink},inset 0 0 0 3px ${C.ink}"></div>`).join('');
    return `<div style="width:${pw}px">
      <div data-klip style="position:relative;width:${pw}px;height:${ph}px;border-radius:24px;overflow:hidden;border:4px solid ${C.ink};box-shadow:9px 10px 0 rgba(23,35,56,.18);background:#000">
        <img src="${asset(p.src)}" style="position:absolute;left:${-cx * sk}px;top:${-cy * sk}px;width:${p.lebarSumber * sk}px">${marks}</div>
      <div style="display:flex;gap:14px;align-items:flex-start;margin-top:24px"><span class="lencana" style="flex:0 0 62px;background:${warna[ak]}">${p.no || i + 1}</span>
      <div>${T(p.judul, '', 'font-weight:800;font-size:33px;line-height:1.12')}${p.teks ? T(p.teks, '', 'font-size:32px;line-height:1.25;margin-top:6px;opacity:.86') : ''}</div></div></div>`;
  }).join('');
  return { width: W, height: 1400, autoH: true, html: `<div class="lat-${sp.latar || 'pucat'}" style="position:absolute;inset:0">${kepala(sp)}<div style="position:absolute;left:64px;right:64px;top:${top}px;display:flex;gap:${gap}px;align-items:flex-start">${cols}</div>${kaki(sp.kredit)}</div>` };
}

// ---------- tautan: anatomi URL di bilah alamat peramban ----------
function tautan(sp) {
  const W = 1080; const top = tinggiKepala(sp) + 34;
  const seg = sp.segmen.map((g, i) => `<span style="display:inline-block;background:${g.aksen ? muda[g.aksen] : 'transparent'};border-bottom:${g.aksen ? `6px solid ${warna[g.aksen]}` : '0'};padding:4px 2px;border-radius:6px">${esc(g.teks)}</span>`).join('');
  const ket = sp.segmen.filter((g) => g.label).map((g, i) => `<div class="kartu" style="display:flex;gap:20px;align-items:center;padding:20px 26px;margin-top:${i ? 22 : 0}px;border-left:16px solid ${warna[g.aksen]}">${obj(g.ikon || 'tagar', 80, g.aksen)}<div style="flex:1">${T(g.label, '', `font-weight:800;font-size:34px;color:${g.aksen === 'yellow' ? C.ink : warna[g.aksen]};font-family:Figtree`)}${T(g.ket, '', 'font-size:32px;line-height:1.28;margin-top:4px')}</div></div>`).join('');
  return { width: W, height: 1200, autoH: true, html: `<div class="lat-${sp.latar || 'grid'}" style="position:absolute;inset:0">${kepala(sp)}
    <div style="position:absolute;left:64px;right:64px;top:${top}px"><div class="kartu" style="overflow:hidden;margin-bottom:34px">
      <div style="height:58px;background:${C.pale};border-bottom:3px solid ${C.ink};display:flex;align-items:center;gap:14px;padding:0 24px"><span style="width:18px;height:18px;border-radius:50%;background:${C.orange};border:2.5px solid ${C.ink}"></span><span style="width:18px;height:18px;border-radius:50%;background:${C.yellow};border:2.5px solid ${C.ink}"></span><span style="width:18px;height:18px;border-radius:50%;background:${C.teal};border:2.5px solid ${C.ink}"></span></div>
      <div data-teks style="padding:26px 30px;font-size:35px;font-weight:700;line-height:1.55">${seg}</div></div>
    ${ket}</div>${kaki(sp.kredit)}</div>` };
}

// ---------- storyboard: rangkaian frame di bingkai ponsel (draf konten, bukan UI aplikasi) ----------
function storyboard(sp) {
  const W = 1080; const top = tinggiKepala(sp) + 30; const n = sp.frame.length; const gap = 22; const fw = (W - 128 - gap * (n - 1)) / n; const fh = fw * 1.78;
  const fr = sp.frame.map((f, i) => {
    const ak = f.aksen || aksenKe(i, 0);
    return `<div style="width:${fw}px"><div style="position:relative;width:${fw}px;height:${fh}px;border-radius:30px;border:4px solid ${C.ink};background:${C.ink};padding:10px;box-shadow:8px 10px 0 rgba(23,35,56,.16)">
      <div style="position:relative;width:100%;height:100%;border-radius:22px;overflow:hidden;background:${muda[ak]};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:0 12px">
        <div style="position:absolute;top:12px;left:12px;right:12px;display:flex;gap:5px">${Array.from({ length: n }, (_, k) => `<span style="flex:1;height:5px;border-radius:3px;background:${k <= i ? C.ink : 'rgba(23,35,56,.2)'}"></span>`).join('')}</div>
        ${obj(f.ikon, fw * 0.62, ak, i % 2 ? 6 : -6)}
        ${f.layar ? `<div data-teks style="background:#fff;border:3px solid ${C.ink};border-radius:14px;padding:8px 10px;font-weight:800;font-size:32px;line-height:1.15;text-align:center;transform:rotate(${i % 2 ? 2 : -2}deg)">${esc(f.layar)}</div>` : ''}
      </div></div>
      <div style="margin-top:22px">${T(f.label, '', `font-weight:800;font-size:34px;color:${warna[ak] === C.yellow || warna[ak] === C.soft ? C.ink : warna[ak]}`)}${f.teks ? T(f.teks, '', 'font-size:32px;line-height:1.25;margin-top:6px') : ''}</div></div>`;
  }).join('');
  return { width: W, height: 1400, autoH: true, html: `<div class="lat-${sp.latar || 'grid'}" style="position:absolute;inset:0">${kepala(sp)}<div style="position:absolute;left:64px;right:64px;top:${top}px;display:flex;gap:${gap}px;align-items:flex-start">${fr}</div>${kaki(sp.kredit)}</div>` };
}


// ---------- ukuran: bingkai sesuai rasio, berisi adegan foto, dengan label ukuran ----------
// item: [{nama, rasio, px, w, h, ikon?, aksen?}] ; kolom (default = jumlah item, maks 4) ; tinggiMaks
function ukuran(sp) {
  const W = 1080; const top = tinggiKepala(sp) + 40; const it = sp.item; const k = sp.kolom || Math.min(it.length, 4);
  const gap = 34; const cw = (W - 128 - gap * (k - 1)) / k; const boxH = sp.tinggiMaks || (k >= 3 ? 330 : 400);
  const maxH = Math.max(...it.map((x) => x.h)); const maxRW = Math.max(...it.map((x) => x.w / x.h));
  const cells = it.map((x, i) => {
    const ak = x.aksen || aksenKe(i, sp.mulai || 0);
    let fw, fh;
    if (sp.relatif) { const s = Math.min(boxH / maxH, cw / Math.max(...it.map((y) => y.w))); fw = x.w * s; fh = x.h * s; }
    else { fh = Math.min(boxH, cw / (x.w / x.h)); fw = fh * (x.w / x.h); }
    const ik = Math.max(44, Math.min(fw, fh) * 0.5);
    return `<div style="width:${cw}px;display:flex;flex-direction:column;align-items:center">
      <div style="height:${boxH}px;display:flex;align-items:flex-end;justify-content:center;width:100%">
        <div style="position:relative;width:${fw}px;height:${fh}px;border:4px solid ${C.ink};border-radius:${Math.min(18, fh / 5)}px;background:linear-gradient(160deg,${muda[ak]} 0%,${muda[ak]} 55%,${warna[ak]} 55.2%);box-shadow:8px 9px 0 rgba(23,35,56,.16);display:grid;place-items:center;overflow:hidden">${obj(x.ikon || 'foto', ik, ak)}</div></div>
      <div style="margin-top:24px;text-align:center">${x.rasio ? T(x.rasio, '', `font-weight:800;font-size:42px;color:${ak === 'yellow' || ak === 'soft' ? C.ink : warna[ak]}`) : ''}${T(x.px, '', 'font-weight:700;font-size:33px;margin-top:4px')}${x.nama ? T(x.nama, '', 'font-size:32px;line-height:1.22;margin-top:6px;opacity:.85') : ''}</div></div>`;
  }).join('');
  return { width: W, height: 1400, autoH: true, html: `<div class="lat-${sp.latar || 'grid'}" style="position:absolute;inset:0">${kepala(sp)}<div style="position:absolute;left:64px;right:64px;top:${top}px;display:grid;grid-template-columns:repeat(${k},${cw}px);gap:44px ${gap}px">${cells}</div>${kaki(sp.kredit)}</div>` };
}

// ---------- hero: gambar unggulan 1200x630, 5 gaya bergiliran ----------
// gaya: panggung | meja | gelap | belah | asli ; objek: [nama...] (objek pertama = tokoh utama)
function hero(sp, { asset }) {
  const W = 1200, H = 630; const o = sp.objek; const ak = sp.aksen || 'blue';
  const a2 = sp.aksen2 || 'yellow';
  const g = sp.gaya || 'panggung';
  const titik = (x, y, sz, nm, a, r, piring) => `<div style="position:absolute;left:${x}px;top:${y}px">${piring ? `<div style="position:absolute;inset:4%;border-radius:50%;background:${C.pale};border:4px solid ${C.ink};box-shadow:0 0 0 10px rgba(220,230,251,.18)"></div>` : ''}<div style="position:relative">${obj(nm, sz, a, r)}</div></div>`;
  let isi = '';
  if (g === 'panggung') {
    isi = `<div class="lat-pucat" style="position:absolute;inset:0"></div>
      <div style="position:absolute;left:330px;top:40px;width:540px;height:540px;border-radius:50%;background:${warna[ak]};border:4px solid ${C.ink}"></div>
      <div style="position:absolute;left:390px;top:100px;width:420px;height:420px;border-radius:50%;border:4px dashed rgba(255,255,255,.6)"></div>
      ${titik(420, 110, 360, o[0], a2, -4)}${o[1] ? titik(150, 120, 190, o[1], 'teal', -10) : ''}${o[2] ? titik(860, 300, 200, o[2], 'orange', 8) : ''}${o[3] ? titik(880, 60, 120, o[3], 'violet', 12) : ''}${titik(190, 400, 90, 'kilau', 'yellow', 0)}`;
  } else if (g === 'meja') {
    isi = `<div class="lat-biru" style="position:absolute;inset:0"></div>
      <div style="position:absolute;left:-40px;right:-40px;top:470px;bottom:-40px;background:${C.footer};border-top:4px solid ${C.ink}"></div>
      <div style="position:absolute;left:250px;top:430px;width:700px;height:90px;background:#fff;border:4px solid ${C.ink};border-radius:14px;transform:perspective(600px) rotateX(55deg);box-shadow:0 10px 0 rgba(0,0,0,.25)"></div>
      <div style="position:absolute;left:330px;top:445px;width:540px;height:50px;border-radius:50%;background:rgba(23,35,56,.22)"></div>
      ${titik(380, 20, 440, o[0], 'soft', 0)}${o[1] ? titik(90, 220, 270, o[1], 'yellow', -8) : ''}${o[2] ? titik(850, 210, 280, o[2], 'teal', 6) : ''}${o[3] ? titik(930, 30, 150, o[3], 'orange', 10) : ''}${titik(170, 60, 90, 'kilau', 'yellow', 0)}`;
  } else if (g === 'gelap') {
    isi = `<div class="lat-gelap" style="position:absolute;inset:0"></div>
      <div style="position:absolute;left:380px;top:60px;width:500px;height:500px;border-radius:50%;background:radial-gradient(circle,rgba(30,91,216,.9),rgba(30,91,216,0) 70%)"></div>
      <div style="position:absolute;left:420px;top:95px;width:420px;height:420px;border-radius:50%;background:${C.pale};border:5px solid ${C.ink};box-shadow:0 0 0 18px rgba(220,230,251,.14),0 0 0 40px rgba(220,230,251,.07)"></div>${titik(445, 115, 380, o[0], ak, 4)}${o[1] ? titik(120, 80, 220, o[1], 'violet', -12, 1) : ''}${o[2] ? titik(880, 300, 210, o[2], 'yellow', 10, 1) : ''}${o[3] ? titik(170, 380, 160, o[3], 'teal', 6, 1) : ''}${titik(930, 70, 90, 'kilau', 'yellow', 0)}`;
  } else if (g === 'belah') {
    isi = `<div class="lat-grid" style="position:absolute;inset:0"></div><div style="position:absolute;left:600px;top:0;right:0;bottom:0;background:${warna[ak]};border-left:4px solid ${C.ink}"></div>
      <svg style="position:absolute;left:470px;top:250px" width="260" height="120" viewBox="0 0 260 120"><path d="M10 80 Q130 -10 230 60" fill="none" stroke="${C.ink}" stroke-width="8" stroke-dasharray="18 14" stroke-linecap="round"/><path d="M200 36 L236 62 L196 82" fill="none" stroke="${C.ink}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>
      ${titik(130, 120, 340, o[0], 'blue', -5)}${o[1] ? titik(730, 120, 340, o[1], a2, 5) : ''}${o[2] ? titik(60, 440, 130, o[2], 'teal', -8) : ''}${o[3] ? titik(1020, 450, 120, o[3], 'soft', 8) : ''}`;
  } else if (g === 'asli') { // tangkapan layar asli di bingkai ponsel miring + objek merek
    const [cx, cy, cw, ch] = sp.crop; const sk = 470 / ch;
    isi = `<div class="lat-biru" style="position:absolute;inset:0"></div>
      <div style="position:absolute;left:560px;top:-60px;width:700px;height:700px;border-radius:50%;background:${C.soft};opacity:.35"></div>
      <div style="position:absolute;left:${600 - cw * sk / 2}px;top:70px;width:${cw * sk + 28}px;height:${470 + 28}px;border-radius:44px;background:${C.ink};padding:14px;transform:rotate(-6deg);box-shadow:16px 18px 0 rgba(0,0,0,.22)">
        <div data-klip style="position:relative;width:100%;height:100%;border-radius:32px;overflow:hidden"><img src="${asset(sp.src)}" style="position:absolute;left:${-cx * sk}px;top:${-cy * sk}px;width:${sp.lebarSumber * sk}px"></div></div>
      ${o[0] ? titik(130, 110, 230, o[0], 'yellow', -10) : ''}${o[1] ? titik(830, 280, 240, o[1], 'teal', 8) : ''}${o[2] ? titik(160, 390, 130, o[2], 'orange', 6) : ''}${titik(900, 70, 100, 'kilau', 'yellow', 0)}`;
  }
  return { width: W, height: H, html: `<div style="position:absolute;inset:0">${isi}</div>` };
}

export const TEMPLATES = { ukuran, langkah, banding, papan, kalender, tangkapan, tautan, storyboard, hero };
export const GAYA_HERO = ['panggung', 'meja', 'gelap', 'belah', 'asli'];
export { AKSEN };
