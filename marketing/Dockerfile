FROM node:22-alpine
WORKDIR /app
COPY package.json server.mjs ./
COPY public ./public
COPY scripts ./scripts
# Hub artikel berpaginasi (/artikel/ + /artikel/halaman/N) dan sitemap disusun ulang dari artikel yang ada.
RUN node scripts/build-artikel-hub.mjs
# Warna hari dan angka tanggal besar di kepala artikel (artikel baru ikut otomatis, kata tidak berubah).
RUN node scripts/hiasan-tanggal.mjs
# Menu utama di kepala semua halaman (artikel baru ikut otomatis).
RUN node scripts/halaman/kepala.mjs
# Tautan Solusi, Alternatif, dan Panduan di kaki semua halaman (artikel baru ikut otomatis).
RUN node scripts/halaman/kaki.mjs
# Teks pra-isi WhatsApp: brand + domain + URL halaman asal (artikel baru ikut otomatis).
RUN node scripts/wa-prefill.mjs
# Gerbang mutu artikel: artikel baru di bawah standar /artikel-seo membuat build (dan deploy) gagal.
RUN node scripts/cek-artikel.mjs
ENV NODE_ENV=production
ENV PORT=8080
EXPOSE 8080
HEALTHCHECK --interval=10s --timeout=5s --start-period=10s --retries=3 CMD node -e "fetch('http://127.0.0.1:8080/').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node", "server.mjs"]
