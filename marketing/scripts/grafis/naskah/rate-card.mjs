import { C, t, balon, hp, panah, nomor, ik, vis, bidang, svg, jam, silang, cek, sektor } from "../kit.mjs";
import { st, lb, ava, org, papan, baris, jalur, gambar, tombol, ki, pita, besar, kisi, sel, kepala } from "../adegan.mjs";
import * as B from "../benda-aea.mjs";
const G = B.garis;
export default [
  { nama: "tarif-reel-sepuluh-jam-plus-bahan", h: 1030, bg: C.latar, alt: "Contoh rekaan tarif reel resep: sepuluh jam kerja dikali Rp90.000 ditambah bahan masakan Rp150.000, sehingga batas bawahnya Rp1.050.000",
    html: kepala(`Hitung ${st("jam dan bahannya")} dulu, baru pasang harga`, C.mint) +
      [...Array(10)].map((_, i) => jam(118, (8 + i) % 12, 0, { x: 48 + (i % 5) * 146, y: 196 + Math.floor(i / 5) * 134, muka: i % 2 ? C.latar : C.aksenMuda })).join("") + lb("10 jam kerja x Rp90.000", "Dari riset sampai satu kali revisi", 48, 470, 700, { sa: 36 }) +
      bidang({ x: 0, y: 570, w: 800, h: 220, bg: C.persik, rad: 0, css: `border-top:3px solid ${C.ink};border-bottom:3px solid ${C.ink};` }) + B.wortel(48, 600, 130) + B.tomat(170, 624, 110) + B.selada(284, 612, 124) + lb("Bahan Rp150.000", "Belanja untuk satu resep", 440, 640, 320, { sa: 36 }) +
      besar("Rp1.050.000", 48, 826, { w: 470, s: 72, c: C.utama }) + t("Batas bawah untuk satu reel", { x: 48, y: 910, w: 460 }) + vis({ x: 580, y: 810, w: 150, h: 130 }, ik("koin", 130)) + t("Contoh rekaan", { x: 48, y: 962, w: 300 }) },
  { nama: "tarif-bikin-dan-pinjam-terpisah", h: 900, bg: C.latar, alt: "Perumpamaan tarif kreator: membuat konten dibayar satu kali untuk naskah, rekaman, dan penayangan di akun kreator, sedangkan hak pakai seperti meminjamkan kunci yang diberi batas 30 hari",
    html: kepala(`Membuat dan ${st("meminjamkan")} dibayar terpisah`, C.aksen) + bidang({ x: 0, y: 160, w: 400, h: 740, bg: C.toska, rad: 0 }) + bidang({ x: 397, y: 160, w: 403, h: 740, bg: C.merahmuda, rad: 0, css: `border-left:3px solid ${C.ink};` }) +
      ava(4, 48, 220, 150, { bg: C.latar }) + vis({ x: 200, y: 210, w: 170, h: 170 }, ik("kamera", 170)) + B.klip(70, 420, 260, 170, C.aksen) + lb("1. Bikin kontennya", "Naskah, rekaman, sunting, lalu tayang di akun kreator", 32, 640, 340, { sa: 34 }) +
      gambar(440, 230, 320, 150, `<circle cx="66" cy="76" r="56" fill="${C.aksen}" ${G(6)}/><circle cx="66" cy="76" r="20" fill="${C.merahmuda}" ${G(5)}/><path d="M120 62h190v28h-22v34h-28V90h-22v26h-26V90h-92Z" fill="${C.aksen}" ${G(6)}/>`) + sel(500, 416, 200, 176, C.latar, "30", { s: 72 }) + t("hari", { x: 516, y: 526, w: 120, s: 32 }) + lb("2. Pinjam kontennya", "Dipasang jadi iklan atau diunggah ulang merek, sampai batas waktu", 432, 640, 340, { sa: 34 }) },
  { nama: "tarif-nota-bisa-dipotong", h: 1080, bg: C.muda, alt: "Contoh rekaan nota proyek Rp1.860.000: paket reel dan story Rp1.350.000, izin iklan 30 hari Rp360.000 yang bisa digunting, revisi tambahan Rp150.000, dengan uang muka Rp930.000",
    html: kepala(`Kemahalan? ${st("Gunting barisnya")}, bukan harganya`, C.latar) +
      gambar(48, 190, 560, 800, `<path d="M4 4h552v780${[...Array(16)].map((_, i) => `l-34.5 ${i % 2 ? 24 : -24}`).join("")}Z" fill="${C.latar}" ${G(5)}/><path d="M4 250h552M4 430h552" stroke="${C.ink}" stroke-width="5" stroke-dasharray="16 13"/><path d="M4 254h552v172H4Z" fill="${C.aksen}"/><path d="M40 600h480" ${G(4)}/>`) +
      B.klip(84, 226, 150, 110, C.toska) + lb("Paket reel dan story", "Rp1.350.000", 84, 350, 480, { sa: 32, atas: 1 }) + vis({ x: 270, y: 230, w: 100, h: 100 }, ik("ponsel", 100)) +
      vis({ x: 84, y: 470, w: 120, h: 120 }, ik("toa", 120)) + lb("Izin iklan 30 hari", "Rp360.000", 226, 490, 340, { sa: 32, atas: 1 }) +
      vis({ x: 84, y: 646, w: 110, h: 110 }, ik("pensil", 110)) + lb("Satu revisi lagi", "Rp150.000", 226, 662, 340, { sa: 32, atas: 1 }) +
      t("Rp1.860.000", { x: 84, y: 806, w: 460, s: 60, f: "judul", atas: 1 }) + t("Uang muka separuh, Rp930.000", { x: 84, y: 884, w: 460, atas: 1 }) +
      gambar(600, 370, 180, 150, `<path d="M8 60L150 100M8 96L150 50" ${G(12)}/><path d="M8 60L150 100M8 96L150 50" stroke="${C.tengah}" stroke-width="5" stroke-linecap="round"/><circle cx="152" cy="36" r="22" fill="none" stroke="${C.ink}" stroke-width="18"/><circle cx="152" cy="36" r="22" fill="none" stroke="${C.karang}" stroke-width="9"/><circle cx="152" cy="114" r="22" fill="none" stroke="${C.ink}" stroke-width="18"/><circle cx="152" cy="114" r="22" fill="none" stroke="${C.karang}" stroke-width="9"/>`) + t("Contoh rekaan", { x: 48, y: 1022, w: 300 }) },
];
