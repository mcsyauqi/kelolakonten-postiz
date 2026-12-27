import { C, t, ik, vis } from "../kit.mjs";
import { st, ava, gambar, kepala } from "../adegan.mjs";
import { kolom, batang, id } from "../data.mjs";

// Logo resmi: Simple Icons (CC0), bentuk dan warna asli.
const P = {
  fb: ["#0866FF", "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"],
  ig: ["#FF0069", "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"],
  tt: ["#000000", "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"],
  yt: ["#FF0000", "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"],
};
const lg = (k, x, y, d) => vis({ x, y, w: d, h: d }, `<svg width="${d}" height="${d}" viewBox="0 0 24 24" fill="${P[k][0]}"><path d="${P[k][1]}"/></svg>`);
const src = (s, h) => t(s, { x: 48, y: h - 96, w: 450, s: 26, c: C.soft });
const atas = (judul, bg) => kepala(judul, bg, { h: 170 });
const TH = ["Awal 2022", "Awal 2023", "Awal 2024", "Awal 2025", "Akhir 2025", "Akhir 2026"];

export default [
  { nama: "facebook-jangkauan-iklan-2022-2026", h: 1060, bg: C.latar,
    alt: "Jangkauan iklan Facebook di Indonesia menurut DataReportal: 129,9 juta awal 2022, 119,9 juta awal 2023, 117,6 juta awal 2024, 122 juta awal 2025, 121 juta akhir 2025, dan 126 juta akhir 2026",
    html: atas(`Jangkauan iklan Facebook Indonesia ${st("126 juta")}`, C.muda) + lg("fb", 48, 196, 76) + t("juta akun, awal 2022 sampai akhir 2026", { x: 140, y: 218, w: 600, s: 28 })
      + kolom([129.9, 119.9, 117.6, 122, 121, 126].map((v, k) => [TH[k], v, k === 5 ? C.utama : C.muda]), { y: 330, h: 470, sela: 14, s: 30 })
      + vis({ x: 660, y: 196, w: 90, h: 90 }, ik("grafik", 90)) + src("DataReportal Digital 2022 sampai 2027. Definisi antaredisi bisa berubah", 1060) },
  { nama: "facebook-penduduk-13-tahun", h: 1060, bg: C.latar,
    alt: "Jangkauan iklan Facebook sebagai persen penduduk Indonesia usia 13 tahun ke atas: 60,0 persen awal 2022, 55,4 awal 2023, 53,6 awal 2024, 54,3 awal 2025, 53,3 akhir 2025, dan 54,8 persen akhir 2026",
    html: atas(`Jangkauan iklan setara ${st("54,8% penduduk 13+")}`, C.toska) + lg("fb", 48, 196, 76) + vis({ x: 660, y: 190, w: 90, h: 90 }, ik("orang", 90)) + t("persen penduduk usia 13 tahun ke atas", { x: 140, y: 218, w: 510, s: 28 })
      + kolom([60, 55.4, 53.6, 54.3, 53.3, 54.8].map((v, k) => [TH[k], v, k === 5 ? C.utama : C.toska, v === 60 ? "60,0" : id(v)]), { y: 330, h: 470, max: 100, sela: 14, s: 30 })
      + src("DataReportal Digital 2022 sampai 2027. Sumbu 0 sampai 100", 1060) },
  { nama: "facebook-sepuluh-negara-2026", h: 1160, bg: C.latar,
    alt: "Sepuluh negara dengan jangkauan iklan Facebook terbesar Oktober 2026: India 400 juta, Amerika Serikat 198, Indonesia 126, Brasil 106, Filipina 94,7, Meksiko 92,4, Vietnam 77,6, Bangladesh 64,1, Mesir 51,0, Thailand 50,7 juta",
    html: atas(`Indonesia ${st("peringkat tiga dunia")} di Facebook`, C.ungu) + lg("fb", 48, 192, 70) + vis({ x: 670, y: 188, w: 80, h: 80 }, ik("globe", 80)) + t("juta akun dijangkau iklan, Oktober 2026", { x: 134, y: 212, w: 520, s: 28 })
      + batang([["India", 400], ["AS", 198], ["Indonesia", 126], ["Brasil", 106], ["Filipina", 94.7], ["Meksiko", 92.4], ["Vietnam", 77.6], ["Bangladesh", 64.1], ["Mesir", 51, null, "51,0"], ["Thailand", 50.7]].map((d) => [d[0], d[1], d[0] === "Indonesia" ? C.utama : C.muda, d[3]]), { y: 300, b: 71, lab: 180, nw: 100, s: 30 })
      + src("DataReportal, data alat iklan Meta, Oktober 2026", 1160) },
  { nama: "facebook-gender-audiens-iklan", v: 2, h: 1060, bg: C.latar,
    alt: "Porsi perempuan di audiens iklan Facebook Indonesia: 44,0 persen awal 2022, 43,8 awal 2023, 41,9 awal 2024, 42,1 awal 2025, 41,9 akhir 2025, 42,8 persen akhir 2026; laki-laki selalu mayoritas",
    html: atas(`Perempuan ${st("di bawah separuh")} audiens iklan Facebook Indonesia`, C.merahmuda) + lg("fb", 48, 196, 76) + vis({ x: 660, y: 190, w: 90, h: 90 }, ava(1, 0, 0, 90)) + t("persen perempuan, Facebook Indonesia", { x: 140, y: 218, w: 500, s: 28 })
      + kolom([44, 43.8, 41.9, 42.1, 41.9, 42.8].map((v, k) => [TH[k], v, k === 5 ? C.utama : C.merahmuda, v === 44 ? "44,0" : id(v)]), { y: 330, h: 470, max: 100, sela: 14, s: 30 })
      + src("DataReportal Digital 2022 sampai 2027. Dua edisi terakhir: usia 18+", 1060) },
  { nama: "facebook-dan-instagram-jarak", h: 1060, bg: C.latar,
    alt: "Jarak jangkauan iklan Facebook dan Instagram di Indonesia menyempit: awal 2022 Facebook 129,9 juta dan Instagram 99,15 juta, akhir 2026 Facebook 126 juta dan Instagram 116 juta",
    html: atas(`Jarak Facebook dan Instagram tinggal ${st("10 juta")}`, C.aksen) + lg("fb", 48, 206, 80) + lg("ig", 148, 206, 80) + t("juta akun dijangkau iklan", { x: 250, y: 232, w: 420, s: 28 }) + vis({ x: 660, y: 200, w: 90, h: 90 }, ik("ponsel", 90))
      + t("<b>Awal 2022</b>", { x: 48, y: 330, w: 400, s: 34 }) + batang([["Facebook", 129.9, C.utama], ["Instagram", 99.15, C.merahmuda]], { y: 390, b: 90, lab: 190, max: 130, s: 30 })
      + t("<b>Akhir 2026</b>", { x: 48, y: 610, w: 400, s: 34 }) + batang([["Facebook", 126, C.utama], ["Instagram", 116, C.merahmuda]], { y: 670, b: 90, lab: 190, max: 130, s: 30 })
      + src("DataReportal Digital 2022 dan 2027", 1060) },
  { nama: "facebook-paling-sering-diakses-apjii", v: 2, h: 1060, bg: C.latar,
    alt: "Persen responden APJII 2024 sampai 2026 yang menyebut Facebook media sosial paling sering diakses: 34,85 persen pada 2024, 21,58 persen pada 2025, dan 29,4 persen pada 2026",
    html: atas(`Pilihan utama ${st("29,4% responden")}: Facebook`, C.persik) + lg("fb", 48, 196, 76) + vis({ x: 660, y: 190, w: 90, h: 90 }, ik("jam", 90)) + t("persen responden yang menyebut Facebook media sosial paling sering diakses, APJII 2024-2026", { x: 140, y: 206, w: 500, s: 28 })
      + kolom([["2024", 34.85, C.persik], ["2025", 21.58, C.persik], ["2026", 29.4, C.utama, "29,4"]], { x: 80, y: 330, w: 640, h: 470, max: 40, sela: 50, s: 40 })
      + src("APJII 2025 dan 2026. Daftar pilihan jawaban berbeda antartahun", 1060) },
  { nama: "facebook-generasi-apjii-2025", v: 2, h: 1120, bg: C.latar,
    alt: "Facebook sebagai media sosial paling sering diakses menurut APJII 2025: Gen Z 13,22 persen, Milenial 27,03, Gen X 27,19, Baby Boomers 22,00, Pre Boomer 9,09, laki-laki 21,85, perempuan 21,28 persen",
    html: atas(`Facebook paling kuat di ${st("Milenial dan Gen X")}`, C.mint) + lg("fb", 48, 192, 70) + vis({ x: 670, y: 188, w: 80, h: 80 }, ava(2, 0, 0, 80)) + t("persen tiap kelompok yang paling sering mengakses Facebook, APJII 2025", { x: 134, y: 212, w: 520, s: 28 })
      + batang([["Gen Z", 13.22], ["Milenial", 27.03], ["Gen X", 27.19], ["Boomers", 22, "22,00"], ["Pre Boomer", 9.09], ["Laki-laki", 21.85], ["Perempuan", 21.28]].map((d) => [d[0], d[1], d[1] > 27 ? C.utama : C.mint, typeof d[2] === "string" ? d[2] : undefined]), { y: 310, b: 90, lab: 200, max: 30, s: 30, nw: 110 })
      + src("APJII, survei 2025, 8.700 responden. Pre Boomer: kelompok kecil", 1120) },
  { nama: "facebook-berita-asia-tenggara", h: 1060, bg: C.latar,
    alt: "Persen responden yang memakai Facebook untuk berita pada 2026: Filipina 72, Thailand 69, Malaysia 49, Indonesia 44, Singapura 38 persen, menurut Reuters Institute Digital News Report 2026",
    html: atas(`Facebook untuk berita: Indonesia ${st("44%")}`, C.karang) + lg("fb", 48, 196, 76) + vis({ x: 660, y: 190, w: 90, h: 90 }, ik("toa", 90)) + t("persen responden daring, 7 hari terakhir", { x: 140, y: 218, w: 500, s: 28 })
      + batang([["Filipina", 72], ["Thailand", 69], ["Malaysia", 49], ["Indonesia", 44], ["Singapura", 38]].map((d) => [d[0], d[1], d[0] === "Indonesia" ? C.utama : C.karang, d[1] + "%"]), { y: 330, b: 100, lab: 200, max: 100, s: 32, nw: 100 })
      + src("Reuters Institute 2026. Lima negara ASEAN yang disurvei", 1060) },
];
