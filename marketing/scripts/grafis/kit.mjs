/**
 * kit.mjs - perkakas gambar artikel, netral merek. Warna, huruf, logo, dan bentuk tokoh dibaca dari tema.mjs
 * di folder yang sama. Panduan: README.md. Semua fungsi mengembalikan string HTML; kanvas 800 px lebar.
 */
import tema from "./tema.mjs";

const w0 = tema.warna;
/** Peran warna (bukan nama warna), supaya naskah grafis bisa pindah merek. */
export const C = {
  putih: "#FFFFFF", kulit: "#D9A27C", kulit2: "#B97F5B", sorot: w0.aksenMuda, garis: w0.muda, ...w0,
};
const F = tema.huruf, S = { balon: 16, lancip: 2, kartu: 14, hp: 40, ...tema.sudut };
const JF = `font-family:'${F.judul.keluarga}';letter-spacing:${F.judul.spasi ?? "-.02em"};`;
export const MIN = 26; // huruf terkecil di kanvas 800 px (sekitar 11,4 px di layar 390 px)

const px = (o = {}) =>
  ["x:left", "y:top", "w:width", "h:height", "r:right", "b:bottom"]
    .map((p) => p.split(":")).filter(([k]) => o[k] !== undefined)
    .map(([k, css]) => `${css}:${typeof o[k] === "number" ? o[k] + "px" : o[k]}`).join(";");
const pos = (o) => (o && (o.x !== undefined || o.r !== undefined) ? `position:absolute;${px(o)};` : px(o) + ";");
const rot = (o) => (o && o.rot ? `transform:rotate(${o.rot}deg);` : "");

/** Teks bebas. s=ukuran, c=warna, b=tebal 400-700, f="judul" untuk judul, al=rata. */
export const t = (teks, o = {}) =>
  `<div ${o.atas ? "data-atas" : ""} style="${pos(o)}${rot(o)}font-size:${o.s || MIN}px;line-height:${o.lh || 1.25};color:${o.c || C.ink};font-weight:${o.b || 500};text-align:${o.al || "left"};${(o.f === "judul" || o.f === "sora") ? JF : ""}${o.css || ""}">${teks}</div>`;
export const judul = (teks, o = {}) => t(teks, { x: 48, y: 42, w: 704, s: 46, b: F.judul.tebal || 700, f: "judul", lh: 1.14, ...o });
/** Bidang warna rata. */
export const bidang = (o, isi = "") =>
  `<div ${o.atas ? "data-atas" : ""} style="${pos(o)}${rot(o)}background:${o.bg || C.muda};border-radius:${o.rad ?? S.kartu}px;${o.css || ""}">${isi}</div>`;
/** Kelompok visual: apa pun di dalamnya dihitung sebagai gambar oleh gerbang. */
export const vis = (o, isi) => `<div data-vis style="${pos(o)}${rot(o)}${o.css || ""}">${isi}</div>`;

/** Balon chat. di="ki" (masuk) atau "ka" (keluar). Tanpa x = mengalir dalam kolom hp(). */
export const balon = (teks, o = {}) => {
  const ka = o.di === "ka";
  const bg = o.bg || (ka ? C.muda : "#FFFFFF");
  const rad = ka ? `${S.balon}px ${S.balon}px ${S.lancip}px ${S.balon}px` : `${S.balon}px ${S.balon}px ${S.balon}px ${S.lancip}px`;
  const p = o.x !== undefined ? pos(o) : `align-self:${ka ? "flex-end" : "flex-start"};max-width:${o.max || "88%"};${o.w ? `width:${o.w}px;` : ""}`;
  return `<div ${o.x !== undefined ? "data-atas" : ""} style="${p}${rot(o)}background:${bg};color:${o.c || C.ink};border-radius:${rad};padding:${o.pad || "10px 16px 11px"};font-size:${o.s || MIN}px;line-height:1.22;font-weight:${o.b || 500};box-sizing:border-box;${o.css || ""}">${teks}${o.jam ? `<div style="font-size:${MIN}px;color:${o.cj || C.soft};text-align:right;margin-top:2px;line-height:1.1">${o.jam}${ka ? centang(o.baca) : ""}</div>` : ""}</div>`;
};
const centang = (baca) => `<svg width="30" height="18" viewBox="0 0 30 18" style="margin-left:6px" fill="none" stroke="${baca ? C.utama : C.soft}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 10l5 5L17 3M12 13l2 2L25 3"/></svg>`;

/** HP dengan kepala percakapan. isi = deretan balon()/barisChat(). */
export const hp = (o, isi) => {
  const kepala = o.nama === undefined ? "" : `<div style="background:${o.bgKepala || C.gelap};color:${C.latar};padding:${o.padKepala || "18px 18px 14px"};display:flex;gap:12px;align-items:center;flex:none">${o.avatar === null ? "" : `<div style="width:50px;height:50px;border-radius:50%;background:${C.aksenMuda};overflow:hidden;flex:none">${o.avatar || ik("toko", 50)}</div>`}<div style="min-width:0"><div style="font:600 ${o.sNama || 27}px/1.15 '${F.judul.keluarga}';letter-spacing:${F.judul.spasi ?? "-.02em"}">${o.nama}</div>${o.sub ? `<div style="font-size:${MIN}px;line-height:1.15;color:${C.muda}">${o.sub}</div>` : ""}</div></div>`;
  return `<div data-vis style="${pos(o)}${rot(o)}box-sizing:border-box;background:${o.rangka || C.ink};border-radius:${o.potong ? `${S.hp}px ${S.hp}px 0 0` : `${S.hp}px`};padding:${o.potong ? "12px 12px 0" : "12px"};"><div style="background:${o.layar || C.latar2};border-radius:${o.potong ? `${Math.max(4, S.hp - 11)}px ${Math.max(4, S.hp - 11)}px 0 0` : `${Math.max(4, S.hp - 11)}px`};height:100%;overflow:hidden;display:flex;flex-direction:column">${kepala}<div style="flex:1;display:flex;flex-direction:column;gap:${o.gap || 10}px;padding:${o.pad || "16px 14px"};min-height:0;justify-content:${o.just || "flex-start"}">${isi}</div></div></div>`;
};

/** Baris kotak masuk: avatar, nama, cuplikan, jam, jumlah belum dibaca, label warna. */
export const barisChat = (o) =>
  `<div style="display:flex;gap:12px;align-items:center;padding:${o.pad || "11px 14px"};background:${o.bg || C.layar};border-radius:${o.rad ?? 0}px;${o.label ? `border-left:12px solid ${o.label};` : ""}"><div style="width:52px;height:52px;border-radius:50%;overflow:hidden;flex:none;background:${o.bgAva || C.muda}">${o.ava || orang({ v: o.v || 0 })}</div><div style="flex:1;min-width:0"><div style="font-weight:700;font-size:27px;line-height:1.15">${o.nama}</div><div style="font-size:${MIN}px;line-height:1.15;color:${C.soft}">${o.isi}</div></div>${o.jam || o.n ? `<div style="text-align:right;flex:none">${o.jam ? `<div style="font-size:${MIN}px;line-height:1.1;color:${C.soft}">${o.jam}</div>` : ""}${o.n ? `<span style="display:inline-block;min-width:38px;box-sizing:border-box;padding:3px 8px;border-radius:19px;background:${o.bgN || C.utama};color:${o.bgN === C.aksen ? C.ink : "#fff"};font-weight:700;font-size:${MIN}px;line-height:1.2;text-align:center">${o.n}</span>` : ""}</div>` : ""}</div>`;

/** Jendela peramban/aplikasi. judulBar = tulisan di bilah atas. */
export const jendela = (o, isi) =>
  `<div data-vis style="${pos(o)}${rot(o)}box-sizing:border-box;background:${o.bg || C.layar};border-radius:${S.kartu}px;overflow:hidden;border:3px solid ${C.ink}"><div style="height:${o.bar || 50}px;background:${o.bgBar || C.ink};display:flex;align-items:center;gap:9px;padding:0 18px;color:${C.latar};font-size:${MIN}px;font-weight:600">${o.titik === false ? "" : `<i class="tt" style="background:${C.aksen}"></i><i class="tt" style="background:${C.muda}"></i><i class="tt" style="background:${C.utama}"></i>`}<span style="margin-left:${o.titik === false ? 0 : 10}px">${o.judulBar || ""}</span></div><div style="padding:${o.pad || "18px 22px"}">${isi}</div></div>`;

/** Jam dinding menunjuk pukul h:m. */
export const jam = (d, h, m, o = {}) => {
  const a = ((h % 12) + m / 60) * 30, b = m * 6;
  const tik = [...Array(12)].map((_, i) => `<rect x="98" y="${i % 3 ? 16 : 14}" width="4" height="${i % 3 ? 9 : 15}" rx="1.5" fill="${o.garis || C.ink}" transform="rotate(${i * 30} 100 100)"/>`).join("");
  return `<svg data-vis style="${pos(o)}${rot(o)}" width="${d}" height="${d}" viewBox="0 0 200 200"><circle cx="100" cy="100" r="98" fill="${o.bingkai || C.ink}"/><circle cx="100" cy="100" r="88" fill="${o.muka || C.layar}"/>${o.busur ? sektor(100, 100, 84, o.busur[0] * 30, o.busur[1] * 30, o.warnaBusur || C.aksenMuda) : ""}${tik}<rect x="95" y="52" width="10" height="56" rx="5" fill="${o.garis || C.ink}" transform="rotate(${a} 100 100)"/><rect x="97" y="30" width="6" height="78" rx="3" fill="${o.jarum || C.utama}" transform="rotate(${b} 100 100)"/><circle cx="100" cy="100" r="8" fill="${C.aksen}"/></svg>`;
};
/** Juring lingkaran untuk isi svg (derajat dari atas, searah jarum jam). */
export const sektor = (cx, cy, r, a0, a1, fill) => {
  const p = (a) => [cx + r * Math.sin((a * Math.PI) / 180), cy - r * Math.cos((a * Math.PI) / 180)].map((n) => n.toFixed(2));
  return `<path d="M${cx} ${cy}L${p(a0)}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${p(a1)}Z" fill="${fill}"/>`;
};
/** Meteran setengah lingkaran, v 0..1. */
export const meter = (w, v, o = {}) => {
  const seg = o.seg || [C.muda, C.tengah, C.utama, C.utamaTua];
  const n = seg.length, arc = seg.map((c, i) => {
    const p = (f) => [100 - 84 * Math.cos(Math.PI * f), 104 - 84 * Math.sin(Math.PI * f)].map((q) => q.toFixed(2));
    return `<path d="M${p(i / n + (i ? 0.008 : 0))}A84 84 0 0 1 ${p((i + 1) / n - 0.008)}" stroke="${c}" stroke-width="27" fill="none"/>`;
  }).join("");
  return `<svg data-vis style="${pos(o)}" width="${w}" height="${w * 0.6}" viewBox="0 0 200 120">${arc}<g transform="rotate(${-90 + v * 180} 100 104)"><path d="M95 104L100 36L105 104Z" fill="${o.jarum || C.ink}"/></g><circle cx="100" cy="104" r="11" fill="${o.jarum || C.ink}"/></svg>`;
};
/** Panah lengkung. bend = seberapa melengkung (px, tanda menentukan sisi). */
export const panah = (x1, y1, x2, y2, o = {}) => {
  const b = o.bend || 0, mx = (x1 + x2) / 2, my = (y1 + y2) / 2, L = Math.hypot(x2 - x1, y2 - y1) || 1;
  const cx = mx - ((y2 - y1) / L) * b, cy = my + ((x2 - x1) / L) * b;
  const a = Math.atan2(y2 - cy, x2 - cx), k = o.kepala ?? 18, c = o.c || C.ink, w = o.w || 5;
  const s = (d) => `${(x2 - k * Math.cos(a + d)).toFixed(1)} ${(y2 - k * Math.sin(a + d)).toFixed(1)}`;
  return `<svg data-garis style="position:absolute;left:0;top:0;overflow:visible;pointer-events:none" width="800" height="10"><path d="M${x1} ${y1}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2} ${y2}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${o.putus ? `stroke-dasharray="${o.putus === true ? "3 14" : o.putus}"` : ""}/>${k ? `<path d="M${s(0.5)}L${x2} ${y2}L${s(-0.5)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>` : ""}</svg>`;
};
/** SVG bebas menutupi kanvas/area. */
export const svg = (o, isi) => `<svg ${o.garis ? "data-garis" : "data-vis"} style="position:absolute;left:${o.x || 0}px;top:${o.y || 0}px;overflow:visible" width="${o.w}" height="${o.h}" viewBox="0 0 ${o.vw || o.w} ${o.vh || o.h}">${isi}</svg>`;
/** Angka langkah: cakram berisi angka (dipakai hanya bila urutan memang penting). */
export const nomor = (n, o = {}) => `<div data-atas style="${pos(o)}width:46px;height:46px;border-radius:50%;background:${o.bg || C.aksen};color:${o.c || C.ink};font:700 27px/46px '${F.judul.keluarga}';text-align:center">${n}</div>`;
export const cek = (d = 34, c = C.utama, o = {}) => `<svg style="${o.x !== undefined ? pos(o) : "flex:none;"}" width="${d}" height="${d}" viewBox="0 0 34 34"><circle cx="17" cy="17" r="17" fill="${c}"/><path d="M9.5 17.5l5 5 10-11" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
export const silang = (d = 34, c = C.aksen, o = {}) => `<svg style="${o.x !== undefined ? pos(o) : "flex:none;"}" width="${d}" height="${d}" viewBox="0 0 34 34"><circle cx="17" cy="17" r="17" fill="${c}"/><path d="M11 11l12 12M23 11L11 23" fill="none" stroke="${C.ink}" stroke-width="3.6" stroke-linecap="round"/></svg>`;

/** Orang setengah badan (100x100). v memilih rupa; mimik: senyum | datar | sedih | lelah | marah. */
const RUPA = tema.tokoh?.rupa || [
  { k: C.kulit, r: "#2B2A25", b: C.utama, g: "pendek" }, { k: C.kulit, r: C.utamaTua, b: C.utamaTua, g: "hijab" },
  { k: C.kulit2, r: "#2B2A25", b: C.aksen, g: "panjang" }, { k: C.kulit2, r: "#3A322A", b: C.gelap, g: "pendek" },
  { k: C.kulit, r: C.aksen, b: C.aksen, g: "hijab" }, { k: C.kulit, r: "#2B2A25", b: C.tengah, g: "panjang" },
];
const T = { rx: 19, ry: 22, bahu: "bulat", mata: 2.6, ...tema.tokoh };
/** Garis tepi ilustrasi (tema.garisTepi), mis. untuk merek bergaya sketsa. */
const G = tema.garisTepi ? `stroke="${tema.garisTepi.warna}" stroke-width="${tema.garisTepi.tebal || 2}" stroke-linejoin="round"` : "";
export const orang = (o = {}) => {
  if (tema.orang) return tema.orang(o, C, pos);
  const u = RUPA[(o.v || 0) % RUPA.length], kl = o.kulit || u.k, bj = o.baju || u.b;
  const m = {
    senyum: `<path d="M42 51q8 8 16 0" class="m"/>`, datar: `<path d="M43 54h14" class="m"/>`, sedih: `<path d="M42 56q8-7 16 0" class="m"/>`,
    lelah: `<path d="M44 56h12" class="m"/>`, marah: `<path d="M42 57q8-6 16 0" class="m"/><path d="M37 34l9 4M63 34l-9 4" class="m"/>`,
  }[o.mimik || "senyum"];
  const mata = o.mimik === "lelah" ? `<path d="M38 43h8M54 43h8" class="m"/>` : `<circle cx="42" cy="42" r="${T.mata}" fill="${C.ink}"/><circle cx="58" cy="42" r="${T.mata}" fill="${C.ink}"/>`;
  const rb = u.g === "hijab" ? `<path d="M50 14C30 14 25 30 26 46c1 14 -5 22 -8 30h64c-3-8-9-16-8-30C75 30 70 14 50 14Z" fill="${u.r}"/>`
    : u.g === "panjang" ? `<path d="M50 14C31 14 26 28 27 44c0 12-3 20-4 28h54c-1-8-4-16-4-28C74 28 69 14 50 14Z" fill="${u.r}"/>` : "";
  const dpn = u.g === "hijab" ? `<path d="M50 20c-14 0-19 10-19 22s8 22 19 22 19-10 19-22-5-22-19-22Z" fill="${kl}"/>`
    : `<rect x="42" y="56" width="16" height="18" rx="7" fill="${kl}"/><ellipse cx="50" cy="42" rx="${T.rx}" ry="${T.ry}" fill="${kl}"/>${u.g === "pendek" ? `<path d="M30 40C28 22 38 15 51 15s22 8 19 25c-3-8-7-11-12-13-9 4-20 3-28 13Z" fill="${u.r}"/>` : `<path d="M31 40c0-14 8-20 19-20s19 6 19 20c-6-4-10-9-12-13-6 7-16 10-26 13Z" fill="${u.r}"/>`}`;
  const badan = `<path d="${T.bahu === "kotak" ? "M16 100V82a10 10 0 0 1 10-10h48a10 10 0 0 1 10 10v18Z" : "M14 100c0-20 14-30 36-30s36 10 36 30Z"}" fill="${bj}"/>`;
  return `<svg ${o.d ? "data-vis" : ""} style="${o.x !== undefined ? pos(o) : "display:block;"}" width="${o.d || "100%"}" height="${o.d || "100%"}" viewBox="0 0 100 100"><style>.m{fill:none;stroke:${C.ink};stroke-width:2.6;stroke-linecap:round}</style><g ${G}>${rb}${badan}${dpn}</g>${mata}${m}${o.headset ? `<path d="M29 42a21 21 0 0 1 42 0" fill="none" stroke="${C.ink}" stroke-width="5"/><rect x="24" y="38" width="10" height="16" rx="5" fill="${C.ink}"/><rect x="66" y="38" width="10" height="16" rx="5" fill="${C.ink}"/><path d="M29 53q2 11 14 10" fill="none" stroke="${C.ink}" stroke-width="3.4"/>` : ""}</svg>`;
};

/** Ikon ilustratif 100x100, warna rata. */
const I = {
  toko: `<path d="M16 46h68v42H16z" fill="${C.layar}"/><path d="M12 24h76l6 20H6z" fill="${C.utama}"/><path d="M6 44h17.6a8.8 9 0 0 1-17.6 0ZM41.200 44h17.6a8.800 9 0 0 1-17.6 0ZM76.400 44H94a8.800 9 0 0 1-17.6 0Z" fill="${C.utamaTua}"/><path d="M23.600 44h17.6a8.800 9 0 0 1-17.6 0ZM58.800 44h17.6a8.800 9 0 0 1-17.6 0Z" fill="${C.aksen}"/><path d="M24 60h22v28H24z" fill="${C.gelap}"/><path d="M54 60h22v16H54z" fill="${C.muda}"/>`,
  paket: `<path d="M12 32l38-16 38 16v42L50 90 12 74Z" fill="${C.aksen}"/><path d="M50 48v42l38-16V32Z" fill="${C.aksenTua}"/><path d="M12 32l38 16 38-16-38-16Z" fill="${C.aksenMuda}"/><path d="M29 24.600l38 16v14l8-3.300V37.200L37 21.200Z" fill="${C.layar}"/>`,
  tas: `<path d="M20 34h60l6 56H14Z" fill="${C.utama}"/><path d="M36 44V28a14 14 0 0 1 28 0v16" fill="none" stroke="${C.gelap}" stroke-width="6" stroke-linecap="round"/><path d="M36 62q14 14 28 0" fill="none" stroke="${C.layar}" stroke-width="5" stroke-linecap="round"/>`,
  truk: `<path d="M4 28h54v42H4z" fill="${C.utama}"/><path d="M58 42h20l16 16v12H58z" fill="${C.aksen}"/><path d="M65 48h11l9 10H65z" fill="${C.layar}"/><circle cx="24" cy="72" r="11" fill="${C.ink}"/><circle cx="24" cy="72" r="4.500" fill="${C.latar2}"/><circle cx="76" cy="72" r="11" fill="${C.ink}"/><circle cx="76" cy="72" r="4.500" fill="${C.latar2}"/>`,
  bulan: `<path d="M66 12a40 40 0 1 0 22 56A34 34 0 0 1 66 12Z" fill="${C.aksenMuda}"/>`,
  matahari: `<circle cx="50" cy="50" r="22" fill="${C.aksen}"/><g stroke="${C.aksen}" stroke-width="7" stroke-linecap="round"><path d="M50 8v10M50 82v10M8 50h10M82 50h10M20 20l7 7M73 73l7 7M80 20l-7 7M27 73l-7 7"/></g>`,
  tag: `<path d="M10 14h40l42 42-36 36L10 50Z" fill="${C.aksen}"/><circle cx="29" cy="32" r="7" fill="${C.latar}"/><path d="M46 52l18 18M56 42l18 18" stroke="${C.gelap}" stroke-width="5" stroke-linecap="round"/>`,
  bintang: `<path d="M50 8l13 27 29 4-21 21 5 30-26-14-26 14 5-30L8 39l29-4Z" fill="${C.aksen}"/>`,
  hati: `<path d="M50 88C20 66 8 50 8 34a21 21 0 0 1 42-6 21 21 0 0 1 42 6c0 16-12 32-42 54Z" fill="${C.utama}"/>`,
  uang: `<rect x="6" y="26" width="88" height="50" rx="6" fill="${C.utama}"/><rect x="13" y="33" width="74" height="36" rx="3" fill="none" stroke="${C.muda}" stroke-width="3"/><circle cx="50" cy="51" r="12" fill="${C.muda}"/><path d="M45 51h10M50 45v12" stroke="${C.utamaTua}" stroke-width="3.500" stroke-linecap="round"/>`,
  koin: `<ellipse cx="50" cy="74" rx="36" ry="14" fill="${C.aksenTua}"/><ellipse cx="50" cy="64" rx="36" ry="14" fill="${C.aksen}"/><ellipse cx="50" cy="52" rx="36" ry="14" fill="${C.aksenTua}"/><ellipse cx="50" cy="42" rx="36" ry="14" fill="${C.aksenMuda}"/><ellipse cx="50" cy="42" rx="23" ry="7.500" fill="${C.aksen}"/>`,
  perisai: `<path d="M50 8l36 12v26c0 24-16 38-36 46C30 84 14 70 14 46V20Z" fill="${C.utama}"/><path d="M50 8v84C30 84 14 70 14 46V20Z" fill="${C.utamaTua}"/><path d="M33 48l12 13 22-25" fill="none" stroke="${C.layar}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`,
  berkas: `<path d="M20 8h42l20 20v64H20Z" fill="${C.layar}"/><path d="M62 8v20h20Z" fill="${C.muda}"/><path d="M31 42h40M31 55h40M31 68h26" stroke="${C.utama}" stroke-width="5.500" stroke-linecap="round"/>`,
  surat: `<rect x="8" y="22" width="84" height="58" rx="7" fill="${C.aksenMuda}"/><path d="M8 29l42 30 42-30" fill="none" stroke="${C.aksenTua}" stroke-width="6" stroke-linejoin="round"/>`,
  buku: `<path d="M8 20c16-5 30-3 42 6v60C38 78 24 76 8 80Z" fill="${C.layar}"/><path d="M92 20c-16-5-30-3-42 6v60c12-8 26-10 42-6Z" fill="${C.muda}"/><path d="M17 36c9-2 17-1 24 3M17 50c9-2 17-1 24 3M83 36c-9-2-17-1-24 3M83 50c-9-2-17-1-24 3" fill="none" stroke="${C.utama}" stroke-width="4.500" stroke-linecap="round"/>`,
  lup: `<circle cx="42" cy="42" r="27" fill="${C.mudaSekali}" stroke="${C.ink}" stroke-width="8"/><path d="M63 63l25 25" stroke="${C.aksen}" stroke-width="13" stroke-linecap="round"/>`,
  lonceng: `<path d="M50 12c-18 0-27 13-27 30 0 20-8 26-11 32h76c-3-6-11-12-11-32 0-17-9-30-27-30Z" fill="${C.aksen}"/><path d="M39 79a11 11 0 0 0 22 0Z" fill="${C.gelap}"/><circle cx="50" cy="11" r="6" fill="${C.gelap}"/>`,
  toa: `<path d="M14 40h20l42-24v64L34 58H14Z" fill="${C.utama}"/><path d="M14 40h20v18H14z" fill="${C.utamaTua}"/><path d="M22 58h14l5 26H28Z" fill="${C.aksen}"/><path d="M84 36q8 12 0 24" fill="none" stroke="${C.aksen}" stroke-width="6" stroke-linecap="round"/>`,
  kalender: `<rect x="10" y="18" width="80" height="72" rx="8" fill="${C.layar}"/><path d="M10 26a8 8 0 0 1 8-8h64a8 8 0 0 1 8 8v14H10Z" fill="${C.utama}"/><path d="M30 10v16M70 10v16" stroke="${C.gelap}" stroke-width="7" stroke-linecap="round"/><g fill="${C.muda}"><path d="M20 49h12v11H20zM37 49h12v11H37zM54 49h12v11H54zM20 67h12v11H20zM54 67h12v11H54zM71 49h10v11H71z"/></g><path d="M37 67h12v11H37z" fill="${C.aksen}"/>`,
  robot: `<rect x="18" y="30" width="64" height="48" rx="14" fill="${C.utama}"/><rect x="27" y="40" width="46" height="24" rx="11" fill="${C.gelap}"/><circle cx="40" cy="52" r="5" fill="${C.aksenMuda}"/><circle cx="60" cy="52" r="5" fill="${C.aksenMuda}"/><path d="M50 30V17" stroke="${C.gelap}" stroke-width="5"/><circle cx="50" cy="13" r="7" fill="${C.aksen}"/><rect x="8" y="46" width="10" height="18" rx="5" fill="${C.utamaTua}"/><rect x="82" y="46" width="10" height="18" rx="5" fill="${C.utamaTua}"/><path d="M34 88q16 6 32 0" stroke="${C.utamaTua}" stroke-width="7" stroke-linecap="round" fill="none"/>`,
  gerigi: `<g fill="${C.utama}"><circle cx="50" cy="50" r="28"/>${[0, 45, 90, 135].map((a) => `<rect x="42" y="10" width="16" height="80" rx="5" transform="rotate(${a} 50 50)"/>`).join("")}</g><circle cx="50" cy="50" r="13" fill="${C.latar}"/>`,
  kopi: `<path d="M16 34h54v30a20 20 0 0 1-20 20H36a20 20 0 0 1-20-20Z" fill="${C.layar}"/><path d="M70 42h8a11 11 0 0 1 0 22h-9" fill="none" stroke="${C.layar}" stroke-width="7"/><path d="M34 8q-7 8 0 17M51 8q-7 8 0 17" fill="none" stroke="${C.tengah}" stroke-width="5" stroke-linecap="round"/><path d="M22 40h42v7H22z" fill="#6E4A2E"/>`,
  sepatu: `<path d="M8 66c0-14 3-26 6-34 8 6 16 6 24 2 8 14 20 20 38 22 12 2 17 8 17 18H8Z" fill="${C.utama}"/><path d="M6 72h88v7a6 6 0 0 1-6 6H12a6 6 0 0 1-6-6Z" fill="${C.aksenMuda}"/><path d="M42 40l-8 8M51 48l-7 8M61 54l-5 8" stroke="${C.layar}" stroke-width="5" stroke-linecap="round"/>`,
  baju: `<path d="M34 12L10 26l8 22 12-5v45h40V43l12 5 8-22-24-14c-4 9-28 9-32 0Z" fill="${C.utama}"/><path d="M34 12c4 12 28 12 32 0l-6-2c-4 6-16 6-20 0Z" fill="${C.utamaTua}"/>`,
  kunci: `<circle cx="32" cy="50" r="22" fill="none" stroke="${C.aksen}" stroke-width="12"/><path d="M54 50h38M78 50v16M90 50v12" stroke="${C.aksen}" stroke-width="11" stroke-linecap="round"/>`,
  gembok: `<path d="M30 46V32a20 20 0 0 1 40 0v14" fill="none" stroke="${C.ink}" stroke-width="9"/><rect x="18" y="44" width="64" height="46" rx="9" fill="${C.aksen}"/><circle cx="50" cy="63" r="7" fill="${C.ink}"/><path d="M50 65v12" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>`,
  grafik: `<path d="M12 88V54h16v34zM36 88V40h16v48zM60 88V24h16v64z" fill="${C.utama}"/><path d="M8 90h84" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/><path d="M14 40l24-16 16 6 30-22" fill="none" stroke="${C.aksen}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
  catatan: `<rect x="16" y="10" width="68" height="82" rx="7" fill="${C.aksenMuda}"/><path d="M30 34h40M30 50h40M30 66h24" stroke="${C.aksenTua}" stroke-width="5.500" stroke-linecap="round"/><g stroke="${C.ink}" stroke-width="5" stroke-linecap="round"><path d="M32 6v12M50 6v12M68 6v12"/></g>`,
  troli: `<path d="M6 16h13l12 48h46" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M23 28h68l-9 28H30Z" fill="${C.utama}"/><circle cx="38" cy="80" r="8" fill="${C.aksen}"/><circle cx="72" cy="80" r="8" fill="${C.aksen}"/>`,
  kado: `<rect x="14" y="44" width="72" height="46" rx="4" fill="${C.utama}"/><rect x="8" y="28" width="84" height="18" rx="4" fill="${C.utamaTua}"/><path d="M43 28h14v62H43z" fill="${C.aksenMuda}"/><path d="M50 28c-8-20-30-20-28-6 1 7 16 7 28 6 12 1 27 1 28-6 2-14-20-14-28 6Z" fill="none" stroke="${C.aksen}" stroke-width="7"/>`,
  kartu: `<rect x="6" y="20" width="88" height="60" rx="8" fill="${C.utamaTua}"/><path d="M6 34h88v13H6z" fill="${C.gelap}"/><rect x="16" y="58" width="26" height="11" rx="2" fill="${C.aksenMuda}"/>`,
  dokter: `<rect x="14" y="30" width="72" height="54" rx="9" fill="${C.layar}"/><path d="M36 30v-9a6 6 0 0 1 6-6h16a6 6 0 0 1 6 6v9" fill="none" stroke="${C.ink}" stroke-width="7"/><path d="M50 42v30M35 57h30" stroke="${C.utama}" stroke-width="11"/>`,
  kunciinggris: `<path d="M74 10a24 24 0 0 0-26 33L12 79a8 8 0 0 0 11 11l36-36a24 24 0 0 0 31-28L75 40l-13-3-3-13Z" fill="${C.utama}"/>`,
  payung: `<path d="M50 10C24 10 8 30 8 52c10-8 18-8 28 0 8-8 20-8 28 0 10-8 18-8 28 0 0-22-16-42-42-42Z" fill="${C.utama}"/><path d="M50 48v32a9 9 0 0 1-18 0" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>`,
  tanya: `<path d="M12 12h76a8 8 0 0 1 8 8v48a8 8 0 0 1-8 8H30L10 92l2-16a8 8 0 0 1-8-8V20a8 8 0 0 1 8-8Z" fill="${C.aksen}"/><path d="M39 35c1-8 7-11 12-11 7 0 12 4 12 11 0 8-12 9-12 17" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/><circle cx="51" cy="64" r="5" fill="${C.ink}"/>`,
  baterai: `<rect x="6" y="28" width="78" height="44" rx="9" fill="none" stroke="${C.ink}" stroke-width="7"/><path d="M89 42v16" stroke="${C.ink}" stroke-width="9" stroke-linecap="round"/><rect x="15" y="37" width="16" height="26" rx="3" fill="${C.aksen}"/>`,
  api: `<path d="M52 6c4 20 28 28 28 54a30 30 0 0 1-60 0c0-14 8-20 12-30 6 4 8 10 9 15 8-8 13-22 11-39Z" fill="${C.aksen}"/><path d="M50 52c3 9 13 13 13 25a13 13 0 0 1-26 0c0-9 10-14 13-25Z" fill="${C.layar}"/>`,
  kamera: `<rect x="8" y="28" width="84" height="56" rx="9" fill="${C.utamaTua}"/><path d="M34 28l6-12h20l6 12Z" fill="${C.gelap}"/><circle cx="50" cy="56" r="19" fill="${C.latar}"/><circle cx="50" cy="56" r="11" fill="${C.gelap}"/>`,
  pin: `<path d="M50 6c-18 0-31 13-31 31 0 22 31 57 31 57s31-35 31-57C81 19 68 6 50 6Z" fill="${C.utama}"/><circle cx="50" cy="37" r="12" fill="${C.layar}"/>`,
  tangan: `<path d="M30 54V26a7 7 0 0 1 14 0V16a7 7 0 0 1 14 0v8a7 7 0 0 1 14 0v10a6.500 6.500 0 0 1 13 0v26c0 20-12 32-30 32-14 0-22-6-28-17L13 56c-4-8 6-14 11-7Z" fill="${C.kulit}"/>`,
  tanaman: `<path d="M28 62h44l-6 30H34Z" fill="${C.aksen}"/><path d="M50 62C48 40 34 32 18 32c0 18 12 28 32 30ZM50 62c0-26 12-40 32-44 2 24-10 40-32 44Z" fill="${C.utama}"/>`,
  piala: `<path d="M28 10h44v26c0 16-8 26-22 26S28 52 28 36Z" fill="${C.aksen}"/><path d="M28 18H10c0 18 8 26 20 27M72 18h18c0 18-8 26-20 27" fill="none" stroke="${C.aksen}" stroke-width="7"/><path d="M44 60h12v16H44z" fill="${C.aksenTua}"/><rect x="28" y="76" width="44" height="14" rx="3" fill="${C.gelap}"/>`,
};
Object.assign(I, tema.ikon?.(C) || {});
export const daftarIkon = Object.keys(I);
/** ik("paket", 90, {x,y,rot}) */
export const ik = (n, d, o = {}) => {
  if (!I[n]) throw new Error(`ikon tidak ada: ${n} (ada: ${daftarIkon.join(", ")})`);
  return `<svg ${o.x !== undefined ? "data-vis" : ""} style="${o.x !== undefined ? pos(o) : "display:block;flex:none;"}${rot(o)}" width="${d}" height="${d}" viewBox="0 0 100 100"><g ${G}>${I[n]}</g></svg>`;
};
/** Lambang resmi merek lain (jalan resmi, jangan digambar ulang). */
export const wa = (d, o = {}) => `<svg data-vis style="${o.x !== undefined ? pos(o) : "flex:none;"}" width="${d}" height="${d}" viewBox="0 0 24 24"><path fill="${o.c || "#25D366"}" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>`;


/** Logo asli situs dari tema.logo (berkas SVG/PNG disisipkan perender). o.terang = versi untuk latar gelap;
 *  situs tanpa logo versi gelap memakai logo aslinya di atas pelat terang (jangan mewarnai ulang logo). */

export const logo = (o = {}) => `<div data-logo style="${pos({ r: 40, b: 26, ...o })}line-height:0;${o.terang && !tema.logo.untukLatarGelap ? `background:${C.layar};padding:8px 12px;border-radius:9px;` : ""}"><img alt="" src="${o.terang ? "LOGO_TERANG" : "LOGO_GELAP"}" style="height:${tema.logo.tinggi || 38}px;display:block"></div>`;
