// Pembantu grafis data: tinggi dan panjang selalu sebanding dengan angkanya, mulai dari nol.
import { C, t, ik, vis } from "./kit.mjs";
import { gambar } from "./adegan.mjs";
export const id = (v) => String(v).replace(".", ",");
// kolom tegak: L = [[label, nilai, warna, teks]]
export const kolom = (L, { x = 48, y, w = 704, h, max, sela = 18, s = 34, isi = () => "" }) => {
  const m = max || Math.max(...L.map((d) => d[1])), lw = (w - sela * (L.length - 1)) / L.length;
  return gambar(x, y, w, h, L.map((d, k) => { const tt = (d[1] / m) * (h - 6); return `<rect x="${k * (lw + sela) + 3}" y="${h - tt - 3}" width="${lw - 6}" height="${tt}" fill="${d[2]}" stroke="${C.ink}" stroke-width="5"/>${isi(k * (lw + sela), h - tt, lw, tt, k)}`; }).join(""))
    + L.map((d, k) => { const tt = (d[1] / m) * (h - 6), xx = x + k * (lw + sela); return t(d[3] || id(d[1]), { x: xx - 10, y: y + h - tt - s * 1.45, w: lw + 20, s, f: "judul", al: "center", atas: 1 }) + t(d[0], { x: xx - 8, y: y + h + 10, w: lw + 16, s: 27, al: "center", lh: 1.2 }); }).join("");
};
// batang mendatar: L = [[label, nilai, warna, teks, ikon/ava html]]
export const batang = (L, { x = 48, y, w = 704, lab = 190, b = 58, max, s = 30, nw = 130 }) => {
  const m = max || Math.max(...L.map((d) => d[1])), pw = w - lab - nw;
  return gambar(x + lab, y, pw + 6, L.length * b, L.map((d, k) => `<rect x="3" y="${k * b + 5}" width="${(d[1] / m) * pw}" height="${b - 12}" fill="${d[2]}" stroke="${C.ink}" stroke-width="4"/>`).join(""))
    + L.map((d, k) => t(d[0], { x, y: y + k * b + (b - s * 1.3) / 2 - 1, w: lab - 10, s: Math.min(s, 30) }) + t(`<b>${d[3] || id(d[1])}</b>`, { x: x + lab + (d[1] / m) * pw + 16, y: y + k * b + (b - s * 1.3) / 2 - 1, w: nw + 40, s, atas: 1 })).join("");
};
