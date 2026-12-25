// Tema grafis artikel Kelola Konten. Sumber: marketing/DESIGN.md ("Kalender Sebulan").
// Ciri: sel siku berwarna pastel bergaris navy, garis kalender, angka tanggal, tanpa bayangan, ikon dari scripts/ilustrasi/ikon.mjs.
import { obj } from "../ilustrasi/ikon.mjs";
import { daftarNama } from "./ikon-situs.mjs";
export default {
  nama: "Kelola Konten",
  lebarKolomHp: 350,
  warna: {
    latar: "#FBFCFE", latar2: "#EEF2F9", layar: "#FFFFFF",
    ink: "#172338", soft: "#454C5C",
    utama: "#1E5BD8", utamaTua: "#1849AD", gelap: "#14213B",
    muda: "#C9DAFF", mudaSekali: "#E6EDFC", tengah: "#A9BEE8",
    aksen: "#FBE3A6", aksenMuda: "#FDF1CF", aksenTua: "#A87B12",
    persik: "#FFD8BC", ungu: "#DCD0FF", mint: "#BFE8DA", merahmuda: "#FFCFDF", toska: "#BDE7EF", karang: "#FFCDBF", garisKal: "#D7DEEA",
    kulit: "#F6D2B8", kulit2: "#C58F6B",
  },
  huruf: {
    judul: { keluarga: "Be Vietnam Pro", tebal: 500, spasi: "-.045em", berkas: [["400 700", "../../public/fonts/bvp-500-latin.woff2"]] },
    teks: { keluarga: "Figtree", berkas: [["300 900", "../../public/fonts/figtree-var-latin.woff2"]] },
  },
  logo: { untukLatarTerang: "../../public/brand/kelola-konten-navbar.png", untukLatarGelap: "../../public/brand/kelola-konten-navbar-dark.png", tinggi: 36 },
  sudut: { balon: 4, lancip: 4, kartu: 0, hp: 26 },
  garisTepi: { warna: "#172338", tebal: 3 },
  ikon: () => Object.fromEntries(daftarNama.map(([n, a]) => [n, `<g transform="scale(.8333)">${obj(n, 120, a).replace(/^<svg[^>]*>|<\/svg>$/g, "")}</g>`])),
  // tokoh: kepala bulat polos, rambut satu bidang, badan membulat seperti ikon situs
  orang: (o, C, pos) => {
    const u = [["#F6D2B8", "#172338", C.utama, 0], ["#F6D2B8", "#6A4FD1", "#DCD0FF", 1], ["#C58F6B", "#172338", "#FBE3A6", 2], ["#C58F6B", "#172338", "#BFE8DA", 0], ["#F6D2B8", "#1F8A7A", "#BFE8DA", 1], ["#F6D2B8", "#8A4B22", "#FFCFDF", 2]][(o.v || 0) % 6];
    const g = `stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"`, m = { senyum: "M43 50q7 7 14 0", datar: "M44 52h12", sedih: "M43 54q7-6 14 0", lelah: "M45 53h10", marah: "M43 54q7-5 14 0" }[o.mimik || "senyum"];
    const blk = u[3] === 1 ? `<path d="M50 14c-20 0-26 14-26 30 0 14-4 20-8 28h68c-4-8-8-14-8-28 0-16-6-30-26-30Z" fill="${u[1]}" ${g}/>` : u[3] === 2 ? `<path d="M26 66V38c0-16 10-24 24-24s24 8 24 24v28Z" fill="${u[1]}" ${g}/>` : "";
    const dpn = u[3] === 0 ? `<path d="M31 38c0-14 8-20 19-20s19 6 19 20c-8-2-14-4-18-9-5 5-12 8-20 9Z" fill="${u[1]}" ${g}/>` : u[3] === 2 ? `<path d="M32 38c0-10 8-16 18-16s18 6 18 16c-12 0-20-4-24-8-2 4-6 7-12 8Z" fill="${u[1]}"/>` : "";
    return `<svg ${o.d ? "data-vis" : ""} style="${o.x !== undefined ? pos(o) : "display:block;"}" width="${o.d || "100%"}" height="${o.d || "100%"}" viewBox="0 0 100 100">${blk}<path d="M14 101a36 34 0 0 1 72 0Z" fill="${o.baju || u[2]}" ${g}/><circle cx="50" cy="41" r="19" fill="${u[0]}" ${g}/>${dpn}<circle cx="43" cy="42" r="2.4" fill="${C.ink}"/><circle cx="57" cy="42" r="2.4" fill="${C.ink}"/><path d="${m}" fill="none" stroke="${C.ink}" stroke-width="2.6" stroke-linecap="round"/></svg>`;
  },
};
