/** benda-aea.mjs - benda sehari-hari bergaris navy untuk grafis artikel (botol, toples, kue, kotak, amplop). Semua lewat gambar(). */
import { C } from "./kit.mjs";
import { gambar } from "./adegan.mjs";
const S = (w = 4) => `stroke="${C.ink}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
export const garis = S;
export const botol = (x, y, h, isi = C.karang, o = {}) => gambar(x, y, h * .46, h, `<path d="M16 24h14v14c0 6 12 10 12 24v32q0 6-6 6H10q-6 0-6-6V62c0-14 12-18 12-24Z" fill="${isi}" ${S(3.4)}/><path d="M14 4h18v20H14Z" fill="${o.tutup || C.utama}" ${S(3.4)}/><path d="M4 64h38v20H4Z" fill="${C.layar}" ${S(3)}/>${o.tanda || ""}`, 46, 100);
export const KUE = "#E9B872";
export const kue = (x, y, d, o = {}) => gambar(x, y, d, d, `<circle cx="50" cy="50" r="44" fill="${o.bg || KUE}" ${S(6)}/><g fill="${C.ink}"><circle cx="36" cy="36" r="6"/><circle cx="62" cy="32" r="6"/><circle cx="50" cy="56" r="6"/><circle cx="70" cy="62" r="6"/><circle cx="32" cy="66" r="6"/></g>`, 100, 100);
/** Toples kaca berisi n kue (0-6). */
export const toples = (x, y, h, n = 6, o = {}) => gambar(x, y, h * .8, h, `<path d="M8 24h64v66q0 7-7 7H15q-7 0-7-7Z" fill="${o.bg || C.mudaSekali}" ${S(3.6)}/>${[[24, 82], [42, 84], [58, 80], [32, 64], [51, 65], [41, 47]].slice(0, n).map(([a, b]) => `<circle cx="${a}" cy="${b}" r="10" fill="${o.isi || KUE}" ${S(2.6)}/><circle cx="${a - 3}" cy="${b - 2}" r="1.8" fill="${C.ink}"/><circle cx="${a + 4}" cy="${b + 2}" r="1.8" fill="${C.ink}"/>`).join("")}<path d="M4 8h72v16H4Z" fill="${o.tutup || C.utama}" ${S(3.6)}/>`, 80, 100);
export const pouch = (x, y, h, bg = C.aksen, isi = "") => gambar(x, y, h * .76, h, `<path d="M10 6h56l-3 14 7 72q0 5-6 5H12q-6 0-6-5l7-72Z" fill="${bg}" ${S(3.6)}/><path d="M13 20h50" ${S(3)} fill="none"/><path d="M20 40h36v34H20Z" fill="${C.layar}" ${S(3)}/>${isi}`, 76, 100);
export const kotak = (x, y, w, bg = C.persik, o = {}) => gambar(x, y, w, w * .9, `<path d="M8 30L50 14l42 16v40L50 86 8 70Z" fill="${bg}" ${S(4)}/><path d="M8 30l42 16 42-16M50 46v40" fill="none" ${S(4)}/>${o.isi || ""}`, 100, 90);
export const amplop = (x, y, w, bg = C.layar) => gambar(x, y, w, w * .7, `<path d="M4 4h92v62H4Z" fill="${bg}" ${S(5)}/><path d="M4 6l46 34L96 6" fill="none" ${S(5)}/>`, 100, 70);
export const cangkir = (x, y, w, isi, o = {}) => gambar(x, y, w, w, `<path d="M14 26h58l-6 56q-1 8-9 8H29q-8 0-9-8Z" fill="${o.bg || C.layar}" ${S(4)}/><path d="M71 38h9q10 0 10 11t-10 11H68" fill="none" ${S(4)}/><path d="M14 26h58l-1.500 14h-55Z" fill="${isi}" ${S(4)}/>`, 100, 100);
export const kertas = (x, y, w, h, isi = "", bg = C.layar) => gambar(x, y, w, h, `<path d="M3 3h${w - 6}v${h - 6}H3Z" fill="${bg}" ${S(4)}/>${isi}`, w, h);
export const teksSamar = (w, y0, n, c = C.tengah, x0 = 20) => [...Array(n)].map((_, i) => `<path d="M${x0} ${y0 + i * 18}h${(w - x0 * 2) * [1, .88, .95, .6][i % 4]}" stroke="${c}" stroke-width="8" stroke-linecap="round"/>`).join("");
/** Foto kecil bergaris: bukit dan matahari. */
export const fotoMini = (x, y, w, bg = C.toska) => gambar(x, y, w, w * .76, `<path d="M4 4h92v68H4Z" fill="${C.layar}" ${S(4)}/><path d="M12 12h76v52H12Z" fill="${bg}"/><path d="M12 64l24-28 16 16 12-12 24 24Z" fill="${C.utama}"/><circle cx="70" cy="26" r="7" fill="${C.aksen}" ${S(2.500)}/>`, 100, 76);
export const meja = (y, h, bg = C.persik) => gambar(0, y, 800, h, `<path d="M0 2h800v${h}H0Z" fill="${bg}"/><path d="M0 2h800" ${S(5)}/>`, 800, h);
export const mangkuk = (x, y, w, isi = C.karang) => gambar(x, y, w, w * .6, `<path d="M6 14h88q0 42-44 42T6 14Z" fill="${C.layar}" ${S(4)}/><ellipse cx="50" cy="14" rx="44" ry="9" fill="${isi}" ${S(4)}/>`, 100, 60);
export const hati = (x, y, d, bg = C.karang) => gambar(x, y, d, d, `<path d="M50 88C20 66 8 50 8 34a21 21 0 0 1 42-6 21 21 0 0 1 42 6c0 16-12 32-42 54Z" fill="${bg}" ${S(6)}/>`, 100, 100);
export const paku = (x, y, d = 40, bg = C.utama) => gambar(x, y, d, d * 1.5, `<path d="M20 26v30" ${S(5)}/><circle cx="20" cy="17" r="14" fill="${bg}" ${S(4)}/>`, 40, 60);
export const sepatu = (x, y, w, bg = C.layar) => gambar(x, y, w, w * .6, `<path d="M6 40C6 26 10 14 13 6c9 7 18 7 26 2 9 13 21 18 38 20 12 2 17 8 17 16v4H6Z" fill="${bg}" ${S(4)}/><path d="M4 46h92v8q0 4-4 4H8q-4 0-4-4Z" fill="${C.muda}" ${S(4)}/><path d="M42 14l-8 7M50 21l-7 8M59 26l-5 8" ${S(3.500)}/>`, 100, 62);
export const gelembung = (x, y, w, bg = C.aksen) => gambar(x, y, w, w * .7, `<path d="M4 4h92v46H40L24 66V50H4Z" fill="${bg}" ${S(5)}/><g fill="${C.ink}"><circle cx="30" cy="27" r="5"/><circle cx="50" cy="27" r="5"/><circle cx="70" cy="27" r="5"/></g>`, 100, 70);
export const tomat = (x, y, d) => gambar(x, y, d, d, `<circle cx="50" cy="56" r="38" fill="#F0705A" ${S(5)}/><path d="M50 26l-20-8 8 14-14 4 22 4 4 12 6-12 20-4-13-4 7-14Z" fill="${C.mint}" ${S(4)}/>`, 100, 100);
export const wortel = (x, y, d) => gambar(x, y, d, d, `<path d="M50 28q-10-24-24-20 0 14 16 24ZM50 28q0-24 0-26 14 6 8 28ZM54 28q12-20 24-16 0 12-16 22Z" fill="#6DB08A" ${S(4)}/><path d="M32 30q18-8 38 0-4 40-19 66-15-26-19-66Z" fill="#F29B4B" ${S(5)}/><path d="M37 48h12M64 58H54M42 70h9" ${S(4)}/>`, 100, 100);
export const selada = (x, y, d) => gambar(x, y, d, d, `<path d="M50 92C20 92 4 74 8 54c-4-14 6-24 16-24C26 14 40 8 50 12c10-4 24 2 26 18 10 0 20 10 16 24 4 20-12 38-42 38Z" fill="#8CCB9B" ${S(5)}/><path d="M50 88V40M50 66L28 48M50 66l22-18M50 80L32 70M50 80l18-10" fill="none" ${S(4)}/>`, 100, 100);
/** Pemutar video kecil bergaris. */
export const klip = (x, y, w, h, bg = C.muda, isi = "") => gambar(x, y, w, h, `<path d="M4 4h${w - 8}v${h - 8}H4Z" fill="${bg}" ${S(5)}/>${isi || `<path d="M${w / 2 - 14} ${h / 2 - 18}l32 18-32 18Z" fill="${C.layar}" ${S(4)}/>`}`, w, h);
