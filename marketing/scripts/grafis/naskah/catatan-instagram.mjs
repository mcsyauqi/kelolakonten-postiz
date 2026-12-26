import { C, t, balon, hp, panah, nomor, ik, vis, bidang, svg, jam, silang, cek, sektor } from "../kit.mjs";
import { st, lb, ava, org, papan, baris, jalur, gambar, tombol, ki, pita, besar, kisi, sel, kepala } from "../adegan.mjs";
import * as B from "../benda-aea.mjs";
const G = B.garis;
const orangKecil = (x, y, nyala) => `<g transform="translate(${x} ${y})"><path d="M4 50a20 20 0 0 1 40 0Z" fill="${nyala ? C.utama : C.layar}" stroke="${nyala ? C.ink : C.tengah}" stroke-width="3"/><circle cx="24" cy="18" r="12" fill="${nyala ? C.kulit : C.layar}" stroke="${nyala ? C.ink : C.tengah}" stroke-width="3"/></g>`;
const catatan = (s, x, y, w, bg, rot = -2) => balon(`<b>${s}</b>`, { x, y, w, bg, s: 28, pad: "16px 18px", rot, css: `border:3px solid ${C.ink};box-sizing:border-box;` });
export default [
  { nama: "catatan-sampai-ke-tiga-dari-seratus", h: 1080, bg: C.latar, alt: "Contoh rekaan akun kedai kopi: dari setiap 100 pengikut hanya 3 yang bisa melihat catatannya, karena catatan hanya tampil bagi pengikut yang diikuti balik, yaitu 90 dari 3.000 pengikut",
    html: kepala(`Dari 100 pengikut, catatan sampai ke ${st("tiga orang")}`, C.persik) +
      gambar(58, 190, 700, 590, [...Array(100)].map((_, i) => orangKecil((i % 10) * 70.5, Math.floor(i / 10) * 59, [23, 47, 75].includes(i))).join("")) +
      bidang({ x: 0, y: 800, w: 800, h: 280, bg: C.aksen, rad: 0, css: `border-top:3px solid ${C.ink};` }) + B.cangkir(48, 812, 130, "#8A4B22") + ava(1, 48, 950, 110, { bg: C.latar }) + lb("Kedai mengikuti balik 90 orang", "Pengikutnya 3.000. Kabar untuk semua orang taruh di Story.", 224, 834, 530, { sa: 32 }) + t("Contoh rekaan", { x: 224, y: 990, w: 220 }) },
  { nama: "satu-catatan-satu-kabar", h: 1120, bg: C.latar, alt: "Ilustrasi empat catatan pendek yang ditempel di benda usahanya: PO kue kering tutup Jumat di toples, slot foto Sabtu tinggal 2 di kamera, pilihan matcha atau ube di dua cangkir, dan cari tukang jahit di kaos",
    html: kepala(`Satu catatan cukup membawa ${st("satu kabar")}`, C.mint) + sel(0, 157, 403, 460, C.aksenMuda) + sel(400, 157, 400, 460, C.ungu) + sel(0, 614, 403, 506, C.merahmuda) + sel(400, 614, 400, 506, C.muda) +
      B.toples(50, 200, 200, 6, { bg: C.latar }) + catatan("PO kue kering tutup Jumat jam 5 sore", 150, 320, 226, C.aksen) + t("Batas waktu", { x: 32, y: 556, w: 330 }) +
      vis({ x: 440, y: 186, w: 220, h: 220 }, ik("kamera", 220)) + catatan("Slot foto Sabtu tinggal 2", 570, 350, 206, C.latar, 2) + t("Slot kosong", { x: 432, y: 556, w: 330 }) +
      B.cangkir(36, 640, 180, "#9CC98B") + B.cangkir(210, 640, 180, "#A98BE0") + catatan("Matcha atau ube?", 80, 850, 250, C.latar, 1) + t("Minta pendapat", { x: 32, y: 960, w: 330 }) +
      vis({ x: 440, y: 650, w: 210, h: 210 }, ik("kaos", 210)) + catatan("Cari tukang jahit di Sleman", 560, 800, 214, C.aksen, -2) + t("Minta bantuan", { x: 432, y: 960, w: 330 }) },
  { nama: "catatan-bertanya-lebih-banyak-dibalas", h: 1000, bg: C.mudaSekali, alt: "Contoh rekaan hasil sepuluh catatan kedai kopi: lima catatan berisi kabar mendapat 4 balasan dan 1 pesanan, lima catatan berisi pertanyaan mendapat 15 balasan dan 5 pesanan",
    html: kepala(`Catatan yang ${st("bertanya")} lebih banyak dibalas`, C.latar) +
      bidang({ x: 0, y: 760, w: 800, h: 240, bg: C.persik, rad: 0, css: `border-top:4px solid ${C.ink};` }) +
      balon("Restock biji kopi", { x: 60, y: 190, w: 270, bg: C.latar, s: 28 }) + balon("Matcha atau ube?", { x: 460, y: 190, w: 280, bg: C.aksen, s: 28 }) +
      [...Array(4)].map((_, i) => B.amplop(120, 664 - i * 44, 140, C.layar)).join("") + [...Array(15)].map((_, i) => B.amplop(450 + (i % 3) * 104, 692 - Math.floor(i / 3) * 62, 100, C.aksen)).join("") +
      besar("4", 280, 610, { w: 90 }) + t("<b>5 kabar</b>", { x: 60, y: 266, w: 260 }) + t("<b>5 pertanyaan</b>", { x: 460, y: 266, w: 280 }) + besar("15", 640, 330, { w: 120 }) +
      B.cangkir(60, 792, 80, "#8A4B22") + t("1 pesanan", { x: 154, y: 814, w: 200 }) + [0, 1, 2, 3, 4].map((i) => B.cangkir(450 + i * 62, 792, 66, "#8A4B22")).join("") + t("5 pesanan", { x: 450, y: 868, w: 200 }) + t("Contoh rekaan, dua pekan", { x: 48, y: 934, w: 400 }) },
];
