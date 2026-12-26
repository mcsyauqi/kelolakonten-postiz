import { C, t, balon, hp, panah, nomor, ik, vis, bidang, svg, jam, silang, cek, sektor } from "../kit.mjs";
import { st, lb, ava, org, papan, baris, jalur, gambar, tombol, ki, pita, besar, kisi, sel, kepala } from "../adegan.mjs";
import * as B from "../benda-aea.mjs";
const G = B.garis;
const label = (s, x, y, w, bg = C.layar) => `<div data-atas style="position:absolute;left:${x}px;top:${y}px;width:${w}px">${tombol(s, { bg })}</div>`;
export default [
  { nama: "username-uji-lewat-telepon", h: 1040, bg: C.latar, alt: "Ilustrasi menguji nama akun lewat telepon: nama sarikitchen_99 membuat lawan bicara bertanya garisnya di mana, sedangkan dapursari.jogja langsung dimengerti",
    html: kepala(`Uji namanya ${st("lewat telepon")}`, C.toska, { y: 54 }) + bidang({ x: 0, y: 160, w: 800, h: 400, bg: C.merahmuda, rad: 0 }) + bidang({ x: 0, y: 557, w: 800, h: 483, bg: C.mint, rad: 0, css: `border-top:3px solid ${C.ink};` }) +
      ava(1, 60, 290, 190, { bg: C.latar }) + ava(3, 550, 290, 190, { bg: C.latar, mimik: "sedih" }) + balon("<b>sarikitchen_99</b>", { x: 60, y: 210, w: 250, s: 30, bg: C.latar }) + balon("Garisnya di mana? Angkanya berapa?", { x: 480, y: 190, w: 270, di: "ka", bg: C.aksen }) +
      gambar(262, 340, 276, 110, `<path d="M4 60c20-60 40-60 56 0s30 50 44-6 26-60 44 4 34 50 50-10 30-40 74 12" fill="none" ${G(6)}/>`) + t("Pelanggan ikut bingung", { x: 250, y: 494, w: 300, al: "center" }) +
      ava(1, 60, 730, 190, { bg: C.latar }) + ava(3, 550, 730, 190, { bg: C.latar }) + balon("<b>dapursari.jogja</b>", { x: 60, y: 640, w: 250, s: 30, bg: C.latar }) + balon("Oke, ketemu!", { x: 540, y: 640, w: 210, di: "ka", bg: C.aksen }) +
      gambar(262, 790, 276, 60, `<path d="M4 30H272" fill="none" ${G(6)}/>`) + vis({ x: 350, y: 770, w: 100, h: 100 }, ik("ponsel", 100)) + t("Sekali dengar, langsung ketik", { x: 48, y: 958, w: 420 }) },
  { nama: "username-lama-masih-menempel", h: 1120, bg: C.latar, alt: "Ilustrasi empat tempat yang masih memuat nama akun lama: situs dan bio, kanal penjualan, kemasan serta spanduk cetak, dan mitra seperti reseller serta media",
    html: kepala(`Nama lama masih ${st("menempel")} di mana-mana`, C.persik) + sel(0, 157, 400, 420, C.muda) + sel(397, 157, 403, 420, C.aksen) + sel(0, 574, 400, 546, C.merahmuda) + sel(397, 574, 403, 546, C.mint) +
      vis({ x: 90, y: 190, w: 220, h: 220 }, ik("laptop", 220)) + label("nama lama", 190, 372, 180) + lb("1. Situs dan bio", "Tombol sosial, halaman tautan", 32, 452, 350) +
      vis({ x: 490, y: 190, w: 220, h: 220 }, ik("toko", 220)) + label("nama lama", 590, 372, 180) + lb("2. Tempat berjualan", "WhatsApp, Google, marketplace", 430, 452, 350) +
      B.kotak(40, 640, 190, C.persik) + gambar(236, 640, 130, 170, `<path d="M4 4h122v162H4Z" fill="${C.layar}" ${G(4)}/><g fill="${C.ink}"><path d="M20 22h30v30H20zM80 22h30v30H80zM20 82h30v30H20zM60 60h14v14H60zM78 84h14v14H78zM96 98h14v14H96zM60 98h12v12H60z"/></g><g fill="${C.layar}"><path d="M29 31h12v12H29zM89 31h12v12H89zM29 91h12v12H29z"/></g><path d="M20 138h90" stroke="${C.tengah}" stroke-width="9" stroke-linecap="round"/>`) + label("nama lama", 60, 826, 180) + lb("3. Barang cetak", "Kemasan, kartu, kode QR", 32, 912, 350) +
      ava(2, 440, 640, 150, { bg: C.latar }) + ava(5, 606, 640, 150, { bg: C.latar }) + label("nama lama", 510, 826, 180) + lb("4. Orang lain", "Reseller, kreator, media", 430, 912, 350) },
  { nama: "username-ganti-di-hari-tenang", h: 1050, bg: C.latar, alt: "Contoh rekaan kalender 14 hari mengganti username: hari 1 sampai 7 mendata 14 tempat, hari 8 mengumumkan, hari 9 mengganti nama pada pagi hari, hari 10 sampai 14 memperbarui sisanya sampai 11 tempat selesai dan 3 menunggu",
    html: kepala(`Ganti nama di ${st("hari yang tenang")}`, C.aksen, { h: 130 }) +
      [...Array(14)].map((_, i) => sel(48 + (i % 7) * 100.5, 172 + Math.floor(i / 7) * 180, 103, i < 7 ? 130 : 130, i < 7 ? C.muda : i === 7 ? C.merahmuda : i === 8 ? C.aksen : C.mint, i + 1, { s: 38 })).join("") +
      [0, 2, 4, 6].map((i) => vis({ x: 58 + i * 100.5, y: 216, w: 84, h: 84 }, ik(["laptop", 0, "toko", 0, "tas", 0, "stiker"][i], 84))).join("") + vis({ x: 63, y: 406, w: 72, h: 72 }, ik("toa", 72)) + vis({ x: 164, y: 406, w: 72, h: 72 }, ik("kopi", 72)) + [2, 4, 6].map((i) => vis({ x: 58 + i * 100.5, y: 398, w: 84, h: 84 }, ik([0, 0, "tautan", 0, "pensil", 0, "kaos"][i], 84))).join("") +
      t("<b>Data dulu 14 tempat</b>", { x: 48, y: 308, w: 500, s: 28 }) + t("<b>Kabari</b>", { x: 52, y: 494, w: 100 }) + t("<b>Ganti</b>", { x: 164, y: 494, w: 90 }) + t("<b>Perbarui sisanya</b>", { x: 270, y: 494, w: 480 }) +
      bidang({ x: 0, y: 566, w: 800, h: 484, bg: C.mudaSekali, rad: 0, css: `border-top:3px solid ${C.ink};` }) + t("Hari ke-14: 11 beres, 3 menunggu", { x: 48, y: 594, w: 700, s: 36, f: "judul" }) +
      [...Array(11)].map((_, i) => vis({ x: 44 + (i % 6) * 72, y: 664 + Math.floor(i / 6) * 96, w: 80, h: 80 }, ik("centang", 80))).join("") +
      B.pouch(500, 660, 120, C.persik) + gambar(608, 680, 144, 84, `<path d="M4 10q68 16 136 0v60q-68 16-136 0Z" fill="${C.merahmuda}" ${G(4)}/>`) + vis({ x: 560, y: 782, w: 110, h: 110 }, ik("dokumen", 110)) + t("Stiker kemasan, spanduk, artikel media", { x: 480, y: 896, w: 290 }) + t("Contoh rekaan", { x: 48, y: 880, w: 300 }) },
];
