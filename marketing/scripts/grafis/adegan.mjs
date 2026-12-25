/** adegan.mjs - potongan adegan khas situs ini di atas kit.mjs (kertas, avatar, label, stabilo, jalur). */
import { C, t, vis, svg, orang, ik, bidang } from "./kit.mjs";
import tema from "./tema.mjs";
export const TEPI = `border:3px solid ${C.ink};`;
export const bayang = (c = C.aksen, d = 8) => `${TEPI}box-sizing:border-box;`;
/** Kata biru merek di judul (kuning pastel di latar gelap: st(s, 1)). */
export const st = (s, gelap) => `<span style="color:${gelap ? C.aksen : C.utama}">${s}</span>`;
/** Judul kecil tebal + keterangan. */
export const lb = (a, b, x, y, w, o = {}) => t(`<b style="font-size:${o.sa || 29}px;line-height:1.15">${a}</b>${b ? `<br>${b}` : ""}`, { x, y, w, ...o });
/** Kepala orang dalam lingkaran bergaris. */
export const ava = (v, x, y, d, o = {}) => vis({ x, y, w: d, h: d }, `<div style="width:${d}px;height:${d}px;box-sizing:border-box;border-radius:50%;overflow:hidden;${TEPI}background:${o.bg || C.muda}">${orang({ v, ...o })}</div>`);
/** Orang setengah badan tanpa lingkaran. */
export const org = (v, x, y, d, o = {}) => orang({ v, x, y, d, ...o });
/** Kartu/benda datar: kertas, papan, layar. */
export const papan = (x, y, w, h, isi, o = {}) => vis({ x, y, w, h, rot: o.rot, css: `box-sizing:border-box;background:${o.bg || C.layar};${o.polos ? TEPI : bayang(o.by, o.d)}border-radius:${o.rad ?? 0}px;padding:${o.pad || "16px 18px"};${o.css || ""}` }, isi);
/** Baris tulisan samar (isi dokumen yang tidak perlu dibaca). */
export const baris = (n, o = {}) => [...Array(n)].map((_, i) => `<i style="display:block;height:${o.h || 9}px;border-radius:5px;background:${o.c || C.muda};margin:${o.m || 10}px 0;width:${[100, 88, 94, 62][i % 4]}%"></i>`).join("");
/** Jalur putus-putus. */
export const jalur = (d, o = {}) => svg({ w: 800, h: o.h || 1000, garis: 1 }, `<path d="${d}" fill="none" stroke="${o.c || C.ink}" stroke-width="${o.w || 6}" stroke-dasharray="${o.putus ?? "2 16"}" stroke-linecap="round" stroke-linejoin="round"/>`);
export const gambar = (x, y, w, h, isi, vw, vh) => svg({ x, y, w, h, vw, vh }, isi);
export const tombol = (s, o = {}) => `<div style="background:${o.bg || C.aksen};color:${o.c || C.gelap};${TEPI}border-radius:${o.rad ?? 8}px;padding:8px 14px;font-weight:700;text-align:center;font-size:26px;line-height:1.15;${o.css || ""}">${s}</div>`;
export { ik, bidang, tema };
/** Ikon di kotak bergaris. ki("tag", x, y, d, warna latar). */
export const ki = (i, x, y, d = 120, bg = C.layar, o = {}) => vis({ x, y, w: d, h: d, rot: o.rot }, `<div style="width:${d}px;height:${d}px;box-sizing:border-box;${TEPI}border-radius:${o.rad ?? 0}px;background:${bg};display:flex;align-items:center;justify-content:center">${i.startsWith("<") ? i : ik(i, d * .74)}</div>`);
/** Pita latar selebar kanvas. */
export const pita = (y, h, bg) => bidang({ x: 0, y, w: 800, h, bg, rad: 0 });
/** Angka besar. */
export const besar = (s, x, y, o = {}) => t(s, { x, y, s: 72, f: "judul", lh: 1, w: 300, ...o, css: "font-weight:500;" });
/** Garis kalender di latar (kisi 100 px). */
export const kisi = (h, c = C.garisKal) => `<svg style="position:absolute;left:0;top:0" width="800" height="${h}"><path d="${[...Array(7)].map((_, i) => `M${100 + i * 100} 0V${h}`).join("")}${[...Array(Math.floor(h / 100))].map((_, i) => `M0 ${100 + i * 100}H800`).join("")}" stroke="${c}" stroke-width="2"/></svg>`;
/** Sel kalender berwarna dengan nama hari atau angka tanggal di sudut. */
export const sel = (x, y, w, h, bg, tgl = "", o = {}) => bidang({ x, y, w, h, bg, rad: 0, css: `box-sizing:border-box;border:3px solid ${C.ink};` }) + (tgl !== "" ? t(tgl, { x: x + 16, y: y + 10, w: w - 30, s: o.s || (String(tgl).length > 2 ? 28 : 46), f: "judul", lh: 1.1, c: o.c || C.ink, css: "font-weight:500;" }) : "");
/** Kepala judul: pita pastel dengan garis navy di bawah, seperti kepala artikel situs. */
export const kepala = (s, bg, o = {}) => bidang({ x: 0, y: 0, w: 800, h: o.h || 160, bg, rad: 0, css: `border-bottom:3px solid ${C.ink};box-sizing:border-box;` }) + t(s, { x: 48, y: o.y || 30, w: 704, s: o.s || 46, f: "judul", lh: 1.1, c: o.c || C.ink, css: "font-weight:500;" });
