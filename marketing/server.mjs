import { createServer } from 'node:http';
import { createReadStream, existsSync, mkdirSync, appendFileSync, readFileSync, statSync } from 'node:fs';
import { join, normalize, extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pipeline } from 'node:stream';
import zlib, { createGzip, createBrotliCompress } from 'node:zlib';
import { execFile } from 'node:child_process';
import { autoSubmit } from './scripts/indexnow.mjs';
import { jadwalArtikel, slugBelumTerbit, saringTeks } from './scripts/gerbang-terbit.mjs';

const projectRoot = fileURLToPath(new URL('.', import.meta.url));
const root = resolve(projectRoot, 'public');
const dataDir = resolve(projectRoot, 'data');
mkdirSync(dataDir, { recursive: true });

// Gerbang tanggal terbit (scripts/gerbang-terbit.mjs): artikel ber-datePublished di masa depan sudah ada di kontainer,
// tapi 404, tidak tampil di hub, dan disaring dari sitemap/rss/llms.txt sampai waktunya tiba. Berkas artikel tidak
// berubah selama kontainer hidup, jadi jadwal cukup dibaca sekali.
const dirArtikel = join(root, 'artikel');
const jadwal = jadwalArtikel(dirArtikel);
const disaring = { 'sitemap.xml': 'sitemap', 'rss.xml': 'rss', 'llms.txt': 'llms' };
let tertahanTerakhir = null;
function periksaGerbang() {
  const kunci = slugBelumTerbit(jadwal).sort().join(',');
  if (kunci === tertahanTerakhir) return;
  const awal = tertahanTerakhir === null;
  tertahanTerakhir = kunci;
  // Hub /artikel/ disusun ulang di dalam kontainer (hanya produksi, supaya berkas kerja lokal tidak ikut berubah).
  if (process.env.NODE_ENV !== 'production') return;
  execFile(process.execPath, ['scripts/build-artikel-hub.mjs'], { cwd: projectRoot }, (err, out) => {
    if (err) return console.error('[terbit] hub gagal disusun ulang:', err.message);
    console.log(`[terbit] ${awal ? 'awal' : 'artikel terjadwal tayang'}; tertahan: ${kunci || '-'}; ${String(out).trim()}`);
    // Artikel yang baru tayang dikirim ke IndexNow (autoSubmit hanya mengirim URL baru/berubah).
    if (!awal && process.env.INDEXNOW_AUTO !== '0') autoSubmit().catch((e) => console.error('[indexnow] gagal:', e.message));
  });
}
periksaGerbang();
setInterval(periksaGerbang, 5 * 60 * 1000).unref();
const mime = { '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.json':'application/json; charset=utf-8', '.xml':'application/xml; charset=utf-8', '.txt':'text/plain; charset=utf-8', '.csv':'text/csv; charset=utf-8', '.svg':'image/svg+xml', '.png':'image/png', '.webp':'image/webp', '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.woff2':'font/woff2', '.ico':'image/x-icon', '.webmanifest':'application/manifest+json', '.mp4':'video/mp4', '.vtt':'text/vtt; charset=utf-8' };
const attempts = new Map();
const roles = new Set(['UMKM', 'Agensi', 'Kreator']);

function headers(status, type, cache = 'no-store') {
  return { 'Content-Type': type, 'Cache-Control': cache, 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin', 'Permissions-Policy': 'camera=(), microphone=(), geolocation=()', 'Strict-Transport-Security': 'max-age=31536000' };
}
function send(res, status, type, body, cache) { res.writeHead(status, headers(status, type, cache)); res.end(body); }
function readBody(req) { return new Promise((resolveBody, reject) => { let raw = ''; req.on('data', chunk => { raw += chunk; if (raw.length > 20000) reject(new Error('too_large')); }); req.on('end', () => resolveBody(raw)); req.on('error', reject); }); }
function rateLimited(ip) {
  const now = Date.now();
  const row = attempts.get(ip) || { count: 0, started: now };
  if (now - row.started > 10 * 60 * 1000) { row.count = 0; row.started = now; }
  row.count += 1;
  attempts.set(ip, row);
  return row.count > 30;
}
function emailValid(value) { return value.length <= 254 && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value); }

const server = createServer(async (req, res) => {
  const url = new URL(req.url || '/', 'http://localhost');
  if (/^www\./i.test(req.headers.host || '')) {
    res.writeHead(301, { Location: `https://kelolakonten.com${url.pathname}${url.search}`, ...headers(301, 'text/plain; charset=utf-8') });
    return res.end();
  }
  if (req.method === 'POST' && url.pathname === '/api/waitlist') {
    const ip = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket.remoteAddress || 'unknown';
    if (rateLimited(ip)) return send(res, 429, 'application/json; charset=utf-8', JSON.stringify({ ok: false, error: 'rate_limited' }));
    try {
      const body = JSON.parse(await readBody(req));
      const email = String(body.email || '').trim().toLowerCase();
      const role = roles.has(String(body.role || '')) ? String(body.role) : 'UMKM';
      const consent = body.consent === true;
      if (!emailValid(email)) return send(res, 400, 'application/json; charset=utf-8', JSON.stringify({ ok: false, error: 'email_invalid' }));
      if (!consent) return send(res, 400, 'application/json; charset=utf-8', JSON.stringify({ ok: false, error: 'consent_required' }));
      const waitlistPath = join(dataDir, 'waitlist.ndjson');
      const duplicate = existsSync(waitlistPath) && readFileSync(waitlistPath, 'utf8').split(/\r?\n/).some(line => {
        try { return JSON.parse(line).email === email; } catch { return false; }
      });
      if (duplicate) return send(res, 200, 'application/json; charset=utf-8', JSON.stringify({ ok: true, duplicate: true }), 'no-store');
      appendFileSync(waitlistPath, JSON.stringify({ email, role, consentAt: new Date().toISOString() }) + '\n', { encoding: 'utf8', flag: 'a' });
      return send(res, 201, 'application/json; charset=utf-8', JSON.stringify({ ok: true }), 'no-store');
    } catch { return send(res, 400, 'application/json; charset=utf-8', JSON.stringify({ ok: false, error: 'request_invalid' })); }
  }
  if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'text/plain; charset=utf-8', 'Method Not Allowed');
  let pathname;
  try { pathname = decodeURIComponent(url.pathname); } catch { return send(res, 400, 'text/plain; charset=utf-8', 'Bad Request'); }
  // Paginasi hub artikel: halaman 1 adalah /artikel/, jadi /artikel/halaman, /artikel/halaman/ dan /artikel/halaman/1 di-301 ke sana.
  if (/^\/artikel\/halaman(\/(1|1\.html)?)?\/?$/i.test(pathname)) {
    res.writeHead(301, { Location: `/artikel/${url.search}`, ...headers(301, 'text/plain; charset=utf-8', 'public, max-age=3600') });
    return res.end();
  }
  // URL bersih: /x.html, /x.html/ dan /dir/index.html di-301 ke /x atau /dir/ (query ikut).
  const htmlMatch = pathname.match(/^(.*\/)([^/]+)\.html\/?$/i);
  if (htmlMatch && htmlMatch[2].toLowerCase() !== '404') {
    const clean = htmlMatch[2].toLowerCase() === 'index' ? htmlMatch[1] : htmlMatch[1] + htmlMatch[2];
    res.writeHead(301, { Location: `${clean}${url.search}`, ...headers(301, 'text/plain; charset=utf-8', 'public, max-age=3600') });
    return res.end();
  }
  // /x/ tanpa folder tapi ada x.html: 301 ke /x.
  if (pathname.length > 1 && pathname.endsWith('/') && !existsSync(join(root, pathname, 'index.html')) && existsSync(join(root, pathname.slice(0, -1) + '.html'))) {
    res.writeHead(301, { Location: `${pathname.slice(0, -1)}${url.search}`, ...headers(301, 'text/plain; charset=utf-8', 'public, max-age=3600') });
    return res.end();
  }
  if (pathname === '/') pathname = '/index.html';
  if (!pathname.endsWith('/') && !extname(pathname) && existsSync(join(root, pathname, 'index.html'))) {
    res.writeHead(301, { Location: `${pathname}/${url.search}`, ...headers(301, 'text/plain; charset=utf-8') });
    return res.end();
  }
  if (pathname.endsWith('/')) pathname += 'index.html';
  else if (!extname(pathname)) pathname += '.html';
  const safePath = normalize(pathname).replace(/^([.][.][/\\])+/, '');
  const file = resolve(root, `.${safePath.startsWith('/') ? safePath : `/${safePath}`}`);
  if (!file.startsWith(root + sep) && file !== root) return send(res, 403, 'text/plain; charset=utf-8', 'Forbidden');
  const slugArtikel = file.startsWith(dirArtikel + sep) && file.slice(dirArtikel.length + 1).match(/^([^\\/]+)\.html$/)?.[1];
  const belumTerbit = slugArtikel && jadwal.get(slugArtikel) > Date.now();
  if (belumTerbit || !existsSync(file)) {
    const custom404 = join(root, '404.html');
    if (existsSync(custom404)) {
      return sendFile(req, res, 404, headers(404, 'text/html; charset=utf-8'), custom404);
    }
    return send(res, 404, 'text/html; charset=utf-8', '<!doctype html><title>Halaman tidak ditemukan | Kelola Konten</title><p>Halaman ini belum ada. <a href="/">Kembali ke beranda</a>.</p>');
  }
  const contentType = mime[extname(file).toLowerCase()] || 'application/octet-stream';
  const jenisSaring = file.startsWith(root + sep) && !file.slice(root.length + 1).includes(sep) && disaring[file.slice(root.length + 1)];
  if (jenisSaring) {
    const isi = saringTeks(readFileSync(file, 'utf8'), slugBelumTerbit(jadwal), jenisSaring);
    return sendText(req, res, headers(200, contentType, 'public, max-age=300'), isi);
  }
  const cache =['.css', '.js', '.html'].includes(extname(file).toLowerCase()) ? 'no-cache' : 'public, max-age=300';
  sendFile(req, res, 200, headers(200, contentType, cache), file);
});
// Kompresi teks (audit Ahrefs "Not compressed"): brotli kalau diterima, lalu gzip. Gambar biner tidak dikompres ulang.
// ponytail: kompres on-the-fly tiap request; pre-compress saat build kalau CPU jadi masalah.
const compressible = /^(text\/|application\/(json|xml|manifest\+json)|image\/svg)/;
// Video dilayani per potongan (206): Safari menolak memutar MP4 tanpa dukungan Range.
function sendVideo(req, res, hdrs, file) {
  const total = statSync(file).size;
  hdrs['Accept-Ranges'] = 'bytes';
  const m = /^bytes=(\d*)-(\d*)$/.exec(String(req.headers.range || ''));
  let awal = 0, akhir = total - 1, status = 200;
  if (m && (m[1] || m[2])) {
    awal = m[1] ? Number(m[1]) : Math.max(0, total - Number(m[2]));
    akhir = m[1] && m[2] ? Math.min(Number(m[2]), total - 1) : total - 1;
    if (awal > akhir) {
      res.writeHead(416, { ...hdrs, 'Content-Range': `bytes */${total}` });
      return res.end();
    }
    status = 206;
    hdrs['Content-Range'] = `bytes ${awal}-${akhir}/${total}`;
  }
  hdrs['Content-Length'] = akhir - awal + 1;
  res.writeHead(status, hdrs);
  if (req.method === 'HEAD') return res.end();
  pipeline(createReadStream(file, { start: awal, end: akhir }), res, () => {});
}
function sendFile(req, res, status, hdrs, file) {
  if (hdrs['Content-Type'] === 'video/mp4') return sendVideo(req, res, hdrs, file);
  const ae = String(req.headers['accept-encoding'] || '');
  const canCompress = compressible.test(hdrs['Content-Type']);
  const enc = !canCompress ? null : /\bbr\b/.test(ae) ? 'br' : /\bgzip\b/.test(ae) ? 'gzip' : null;
  if (canCompress) hdrs.Vary = 'Accept-Encoding';
  if (enc) hdrs['Content-Encoding'] = enc;
  res.writeHead(status, hdrs);
  if (req.method === 'HEAD') return res.end();
  if (!enc) return createReadStream(file).pipe(res);
  const z = enc === 'br' ? createBrotliCompress({ params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 } }) : createGzip();
  pipeline(createReadStream(file), z, res, () => {});
}
function sendText(req, res, hdrs, teks) {
  const ae = String(req.headers['accept-encoding'] || '');
  const enc = /\bbr\b/.test(ae) ? 'br' : /\bgzip\b/.test(ae) ? 'gzip' : null;
  hdrs.Vary = 'Accept-Encoding';
  if (enc) hdrs['Content-Encoding'] = enc;
  const body = enc === 'br' ? zlib.brotliCompressSync(teks, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 } }) : enc === 'gzip' ? zlib.gzipSync(teks) : Buffer.from(teks);
  res.writeHead(200, hdrs);
  res.end(req.method === 'HEAD' ? undefined : body);
}
server.listen(Number(process.env.PORT || 8080), '0.0.0.0', () => {
  console.log(`Kelola Konten marketing listening on ${process.env.PORT || 8080}`);
  // IndexNow otomatis saat deploy: kirim URL sitemap yang baru atau berubah, 60 detik setelah kontainer siap.
  if (process.env.NODE_ENV === 'production' && process.env.INDEXNOW_AUTO !== '0') {
    setTimeout(() => autoSubmit().catch(err => console.error('[indexnow] gagal:', err.message)), 60_000).unref();
  }
});


