import { foto, tabel, batas, TGL } from './umum.mjs';
const induk = { nama: 'Alternatif', url: '/alternatif/' };
const cek = 'Harga dan batas dicek 27 Desember 2026';
const S = { hoot: ['Hootsuite Plans', 'https://www.hootsuite.com/plans'], met: ['Metricool Pricing', 'https://metricool.com/pricing/'], buf: ['Buffer Pricing', 'https://buffer.com/pricing.md'],
  mbs: ['Pusat Bantuan Meta: Cara kerja Meta Business Suite', 'https://www.facebook.com/business/help/205614130852988'], mbsp: ['Pusat Bantuan Meta: Membuat dan mengelola postingan di Meta Business Suite', 'https://www.facebook.com/business/help/942827662903020'] };
export default [
  { url: '/alternatif/', remah: 'Alternatif', terbit: TGL, warna: 'langit', label: 'Perbandingan', meta: cek,
    title: 'Alternatif Aplikasi Jadwal Media Sosial: 5 Pilihan', h1: 'Alternatif aplikasi jadwal media sosial, dibanding apa adanya',
    desc: 'Bandingkan Hootsuite, Metricool, Buffer, Meta Business Suite, dan Kelola Konten: harga mulai, satuan hitung, batas utama, dan siapa yang cocok memakainya.',
    lead: 'Lima aplikasi, satu tabel. Lihat harga mulai, cara hitungnya, dan batas yang paling sering terasa, termasuk batas Kelola Konten sendiri.',
    bagian: [
      { id: 'ringkas', toc: 'Jawaban singkat', h2: 'Mana yang sebaiknya kamu pilih', isi: `<p>Kalau kamu hanya mengurus Facebook dan Instagram milik satu usaha, mulai dari Meta Business Suite karena gratis dan dibuat Meta sendiri. Kalau kamu butuh TikTok, YouTube, dan laporan angka, Metricool lebih pas. Hootsuite cocok untuk tim yang butuh inbox, pemantauan merek, dan persetujuan bertingkat dengan anggaran dolar.</p>
<p>Buffer enak untuk penulis tunggal dengan sedikit akun. Kelola Konten cocok untuk kamu yang ingin kalender berbahasa Indonesia untuk Instagram, Facebook Page, dan Threads, plus tautan pratinjau yang bisa dikomentari klien, dan tidak keberatan memakai versi beta.</p>` },
      { id: 'tabel', toc: 'Tabel perbandingan', h2: 'Lima aplikasi dalam satu tabel', isi: tabel(`${cek} di halaman resmi tiap layanan, dalam dolar AS sebelum pajak`, ['Aplikasi', 'Harga mulai', 'Dihitung per', 'Cocok untuk', 'Batas utama'], [
        ['<a href="/alternatif/hootsuite">Hootsuite</a>', 'US$69 per bulan (ditagih tahunan), uji coba 14 hari', 'Pengguna', 'Tim besar yang butuh inbox dan pemantauan merek', 'Essentials hanya 1 pengguna dan 5 akun; persetujuan konten baru ada di Advanced, US$399 per pengguna'],
        ['<a href="/alternatif/metricool">Metricool</a>', 'Gratis; Starter US$20 per bulan (tahunan) atau US$25 (bulanan)', 'Brand', 'Tim yang mengejar angka dan laporan lintas platform', 'Paket gratis 1 brand dan 20 postingan per bulan; persetujuan di Advanced'],
        ['<a href="/artikel/alternatif-buffer">Buffer</a>', 'Gratis; Essentials mulai US$6 per kanal per bulan', 'Kanal', 'Kreator atau usaha dengan sedikit akun', 'Paket gratis 3 kanal dan 10 postingan terjadwal per kanal; persetujuan di Team'],
        ['<a href="/alternatif/meta-business-suite">Meta Business Suite</a>', 'Gratis', 'Tidak dihitung', 'Usaha yang hanya aktif di Facebook dan Instagram', 'Hanya untuk aplikasi milik Meta'],
        ['Kelola Konten', 'Tanpa biaya selama beta, <a href="/harga">paket belum diumumkan</a>', 'Belum ditetapkan', 'UMKM, kreator, dan agensi yang ingin kalender berbahasa Indonesia', 'Belum ada TikTok, YouTube, analitik, inbox, dan laporan PDF'],
      ]) + `<p>Untuk pilihan yang bisa dipasang di server sendiri seperti Postiz dan Mixpost, baca <a href="/artikel/aplikasi-manajemen-media-sosial-open-source">panduan aplikasi media sosial open source</a>.</p>` },
      { id: 'satuan', toc: 'Beda satuan harga', h2: 'Kenapa harga mulai sering menipu', isi: `<p>Angka di halaman depan jarang sama dengan tagihanmu, karena satuannya berbeda. Ambil contoh agensi kecil: tiga orang, empat klien, dan tiap klien punya Instagram, Facebook, dan TikTok. Totalnya 12 kanal.</p>
<ul><li><strong>Hootsuite Standard</strong> hanya memuat 10 akun, jadi 12 kanal butuh Professional: 3 x US$199, yaitu US$597 per bulan.</li><li><strong>Metricool Starter</strong> memuat sampai 5 brand dengan US$20 per bulan (tahunan). Kalau butuh peran tim dan persetujuan, naik ke Advanced mulai US$53.</li><li><strong>Buffer</strong> menghitung 12 kanal, dan fitur tim ada di paket Team yang mulai US$12 per kanal.</li><li><strong>Meta Business Suite</strong> tetap nol rupiah, tetapi TikTok dikerjakan terpisah.</li></ul>
<p>Hitungan ini memakai harga yang sama dengan tabel. Tagihan kartu dalam dolar juga terkena kurs bank, jadi beri ruang di anggaran.</p>` },
      { id: 'cara-memilih', toc: 'Cara memilih', h2: 'Cara memilih dalam satu sore', isi: `<ol><li><strong>Tulis kanal yang wajib.</strong> Aplikasi yang tidak mendukung satu kanal wajib langsung gugur.</li><li><strong>Hitung orang yang perlu masuk.</strong> Ini menentukan biaya di aplikasi yang menagih per pengguna.</li><li><strong>Tentukan siapa yang menyetujui konten.</strong> Kalau klien ikut meninjau, uji alurnya dari HP klien.</li><li><strong>Jadwalkan tiga postingan sungguhan.</strong> Pakai satu akun saja, lalu lihat apakah hasilnya sesuai rencana.</li><li><strong>Baru pindahkan sisanya.</strong> Catat antrean lama supaya tidak ada yang tayang dua kali.</li></ol>` + batas },
    ],
    faq: [
      ['Apa aplikasi jadwal media sosial yang gratis?', 'Meta Business Suite gratis untuk Facebook dan Instagram. Metricool punya paket gratis untuk 1 brand dengan 20 postingan per bulan, dan Buffer punya paket gratis untuk 3 kanal. Kelola Konten bisa dipakai tanpa biaya selama versi beta.'],
      ['Mana yang mendukung TikTok?', 'Metricool mencantumkan TikTok di semua paketnya. Meta Business Suite tidak. Di Kelola Konten, TikTok belum bisa disambungkan.'],
      ['Mana yang bisa meminta persetujuan klien?', 'Halaman harga Hootsuite menyebut persetujuan di paket Advanced, Metricool di Advanced, dan Buffer di Team. Kelola Konten menyediakan tautan pratinjau yang bisa dikomentari klien, tetapi belum ada tombol setujui atau tolak.'],
      ['Apakah harganya dalam rupiah?', 'Harga Hootsuite, Metricool, dan Buffer yang kami cek ditampilkan dalam dolar AS. Paket Kelola Konten direncanakan dalam rupiah, tetapi angkanya belum diumumkan.'],
      ['Apakah perbandingan ini netral?', 'Kami membuat Kelola Konten, jadi baca dengan sadar. Karena itu setiap angka pesaing kami ambil dari halaman resminya dan kekurangan produk kami ditulis di tabel yang sama.'],
    ],
    sumber: ['Harga dan batas dibaca dari halaman resmi berikut pada 27 Desember 2026.', S.hoot, S.met, S.buf, S.mbs], ajakan: ['Coba kalendernya dengan satu akun', 'Buat akun, hubungkan satu channel, lalu jadwalkan satu postingan. <a href="/panduan">Panduan mulai</a> menunjukkan tiap langkahnya lewat video pendek.'] },

  { url: '/alternatif/hootsuite', remah: 'Hootsuite', induk, terbit: TGL, warna: 'kuning', label: 'Alternatif Hootsuite', meta: cek,
    title: 'Alternatif Hootsuite untuk UMKM dan Agensi Kecil', h1: 'Alternatif Hootsuite untuk UMKM dan agensi kecil',
    desc: 'Hootsuite mulai US$69 per bulan untuk 1 pengguna dan 5 akun. Lihat kapan harga itu sepadan, kapan alternatif yang lebih ringan cukup, dan cara pindahnya.',
    lead: 'Hootsuite kuat untuk tim besar. Untuk usaha dengan tiga akun dan satu admin, sebagian besar fiturnya tidak terpakai. Ini perbandingan jujurnya.',
    bagian: [
      { id: 'ringkas', toc: 'Jawaban singkat', h2: 'Hootsuite atau alternatifnya?', isi: `<p>Pilih Hootsuite kalau timmu perlu membalas pesan dari banyak akun di satu inbox, memantau percakapan tentang merek, dan menjalankan persetujuan bertingkat. Pilih alternatif yang lebih ringan kalau pekerjaanmu terutama menulis, menjadwalkan, dan memperlihatkan rencana konten.</p>
<p>Kelola Konten masuk kelompok kedua. Kamu mendapat kalender, draf, pustaka media, dan tautan pratinjau dalam bahasa Indonesia. Kamu <strong>tidak</strong> mendapat inbox, pemantauan merek, atau analitik, karena fitur itu belum ada.</p>` },
      { id: 'tabel', toc: 'Tabel banding', h2: 'Hootsuite dan Kelola Konten berdampingan', isi: tabel('Dicek 27 Desember 2026. Harga Hootsuite dalam dolar AS, ditagih tahunan, belum termasuk pajak', ['Yang dibandingkan', 'Hootsuite', 'Kelola Konten'], [
        ['Harga mulai', 'Essentials US$69 per bulan, 1 pengguna', 'Tanpa biaya selama beta; paket belum diumumkan'],
        ['Masa coba', '14 hari, dengan batas postingan harian', 'Tidak ada batas waktu selama beta'],
        ['Jumlah akun media sosial', '5 di Essentials, 10 di Standard, tanpa batas di Professional', 'Belum ada batas paket selama beta'],
        ['Kanal', 'Lebih banyak jaringan, termasuk X dan LinkedIn', 'Instagram, Facebook Page, Threads'],
        ['Tinjauan konten', 'Persetujuan tim di Advanced, US$399 per pengguna', 'Tautan pratinjau dengan komentar, tanpa tombol setujui'],
        ['Inbox pesan', 'Ada mulai Standard', 'Belum ada'],
        ['Analitik', 'Laporan inti di semua paket', 'Belum bisa dipakai'],
        ['Cara bayar', 'Kartu kredit, JCB, atau PayPal', 'Belum ada tagihan'],
        ['Bahasa aplikasi', 'Halaman paketnya berbahasa Inggris', 'Bahasa Indonesia sejak awal, bisa diganti'],
      ]) },
      { id: 'biaya', toc: 'Hitung biayanya', h2: 'Berapa biaya Hootsuite untuk tim kecil', isi: `<p>Standard, Professional, dan Advanced dijual per pengguna. Artinya biaya naik setiap kali admin baru masuk, walaupun jumlah akun media sosialnya tetap.</p>` + tabel('Perkiraan per bulan dari harga resmi, ditagih tahunan', ['Tim', 'Standard (US$99)', 'Professional (US$199)', 'Advanced (US$399)'], [['1 orang', 'US$99', 'US$199', 'US$399'], ['3 orang', 'US$297', 'US$597', 'US$1.197'], ['5 orang', 'US$495', 'US$995', 'US$1.995']]) + `<p>Biaya itu bisa sepadan kalau satu orang memakai inbox dan laporannya setiap hari. Kalau yang dibuka hanya kalender, kamu membayar untuk banyak hal yang tidak disentuh.</p>` },
      { id: 'hootsuite-lebih-cocok', toc: 'Saat Hootsuite lebih cocok', h2: 'Kapan Hootsuite tetap pilihan yang benar', isi: `<ul><li>Timmu menjawab ratusan pesan dan perlu membagi pesan ke orang yang tepat.</li><li>Kamu butuh memantau merek dan pesaing dari aplikasi yang sama.</li><li>Kamu mengelola LinkedIn, X, atau iklan berbayar bersama konten organik.</li><li>Perusahaan mewajibkan login SSO dan aturan kepatuhan, yang ada di paket Enterprise.</li></ul><p>Untuk kebutuhan seperti ini, pindah ke Kelola Konten sekarang akan terasa mundur. Lebih baik tetap di Hootsuite, atau lihat <a href="/alternatif/metricool">Metricool</a> kalau yang dicari terutama laporan.</p>` },
      { id: 'pindah', toc: 'Cara pindah', h2: 'Cara mencoba tanpa mengganggu jadwal', isi: `<ol><li>Ambil daftar postingan yang masih antre di Hootsuite, lengkap dengan tanggal dan jamnya.</li><li>Pilih satu akun yang paling kecil risikonya sebagai akun uji.</li><li>Di Kelola Konten, hubungkan akun itu lewat <strong>Tambah Channel</strong>, lalu buat ulang dua atau tiga postingan sebagai draft.</li><li>Kirim tautan pratinjau ke rekan atau klien, kumpulkan komentarnya, lalu jadwalkan.</li><li>Setelah satu minggu berjalan baik, hapus antrean lama di Hootsuite supaya tidak tayang dobel.</li></ol>` + foto('kalender', 'Tampilan Bulan membantu melihat hari yang masih kosong.') + `<p>Tidak ada tombol impor otomatis dari Hootsuite. Untuk antrean panjang, siapkan waktu atau pindahkan per minggu.</p>` + batas },
    ],
    faq: [
      ['Apakah Hootsuite punya paket gratis?', 'Halaman paket resminya menampilkan uji coba 14 hari, bukan paket gratis. Setelah masa coba selesai, tagihan berjalan kecuali dibatalkan lebih dulu.'],
      ['Berapa harga Hootsuite paling murah?', 'Essentials US$69 per bulan untuk 1 pengguna dan paling banyak 5 akun media sosial, dengan penagihan tahunan dan belum termasuk pajak. Dicek 27 Desember 2026.'],
      ['Apakah Kelola Konten bisa menggantikan inbox Hootsuite?', 'Belum. Inbox terpadu masih disiapkan. Untuk sementara, balas komentar dan DM dari aplikasi masing-masing atau dari Meta Business Suite.'],
      ['Apakah bisa mengundang tim?', 'Bisa. Di Pengaturan, bagian Tim, kamu mengirim undangan dan memilih peran User atau Admin.'],
      ['Apakah ada batas jumlah akun di Kelola Konten?', 'Selama beta belum ada batas paket. Batas resminya akan mengikuti paket yang diumumkan nanti.'],
    ],
    sumber: ['Fakta Hootsuite dibaca dari halaman paket resminya pada 27 Desember 2026.', S.hoot], ajakan: ['Uji dengan satu akun selama seminggu', 'Selama beta tidak ada biaya. Ikuti <a href="/panduan">panduan mulai</a> dan bandingkan hasilnya dengan alurmu sekarang.'] },

  { url: '/alternatif/metricool', remah: 'Metricool', induk, terbit: TGL, warna: 'ungu', label: 'Alternatif Metricool', meta: cek,
    title: 'Alternatif Metricool untuk Jadwal Konten Tim Kecil', h1: 'Alternatif Metricool untuk tim yang fokus menjadwalkan',
    desc: 'Metricool unggul di analitik dan banyak platform. Bandingkan paket gratis, Starter, dan Advanced dengan Kelola Konten, plus kapan sebaiknya tidak pindah.',
    lead: 'Metricool sulit dikalahkan untuk angka dan laporan. Alternatifnya masuk akal kalau yang kamu cari adalah alur menulis, meninjau, dan menjadwalkan yang lebih sederhana.',
    bagian: [
      { id: 'ringkas', toc: 'Jawaban singkat', h2: 'Kapan perlu alternatif Metricool', isi: `<p>Tetap pakai Metricool kalau laporan bulanan adalah hasil kerja utamamu, atau kalau TikTok dan YouTube wajib ada. Pertimbangkan alternatif kalau 20 postingan per bulan di paket gratis tidak cukup, tetapi kamu belum memerlukan analitik di paket berbayar.</p>
<p>Kelola Konten mengambil bagian menulis dan menjadwalkan. Selama beta tidak ada batas jumlah postingan dari paket. Gantinya, kamu kehilangan analitik dan hanya punya tiga kanal.</p>` },
      { id: 'tabel', toc: 'Tabel banding', h2: 'Metricool dan Kelola Konten berdampingan', isi: tabel('Dicek 27 Desember 2026. Harga Metricool dalam dolar AS, belum termasuk pajak', ['Yang dibandingkan', 'Metricool', 'Kelola Konten'], [
        ['Paket gratis', '1 brand, 20 postingan per bulan, analitik 30 hari', 'Versi beta tanpa biaya'],
        ['Paket berbayar', 'Starter US$20 per bulan (tahunan) atau US$25 (bulanan), sampai 5 brand', 'Belum diumumkan'],
        ['Paket untuk tim', 'Advanced US$53 (tahunan) atau US$67 (bulanan), sampai 15 brand', 'Undangan tim sudah bisa dipakai selama beta'],
        ['Kanal', 'Instagram, Facebook, Threads, TikTok, YouTube, Pinterest, Bluesky, dan lainnya; LinkedIn mulai Starter; X sebagai tambahan berbayar', 'Instagram, Facebook Page, Threads'],
        ['Tinjauan konten', 'Sistem persetujuan di Advanced', 'Tautan pratinjau dengan komentar'],
        ['Laporan', 'PDF dan PPT mulai Starter', 'Belum ada'],
        ['Pengelompokan klien', 'Per brand', 'Channel dikelompokkan per pelanggan'],
        ['Kode sumber', 'Layanan tertutup', 'Terbuka, <a href="/sumber-terbuka">lisensi AGPL-3.0</a>'],
      ]) },
      { id: 'brand', toc: 'Hitung per brand', h2: 'Harga per brand: kapan murah, kapan mahal', isi: `<p>Satu brand di Metricool bisa memuat satu akun dari tiap jaringan. Untuk usaha yang aktif di lima platform, model ini hemat, karena lima akun dihitung satu brand.</p><p>Model yang sama terasa berat kalau kamu punya banyak akun di platform yang sama. Tiga cabang toko dengan tiga akun Instagram berarti tiga brand. Paket gratis hanya memuat satu brand, sehingga cabang kedua sudah memerlukan Starter.</p><p>Di Kelola Konten, channel ditambahkan satu per satu dan bisa diberi nama pelanggan yang sama. Tiga cabang cukup dikelompokkan sesuai nama cabangnya, lalu kalender disaring per kelompok.</p>` },
      { id: 'metricool-lebih-cocok', toc: 'Saat Metricool lebih cocok', h2: 'Kapan sebaiknya tetap di Metricool', isi: `<ul><li>Klien membayar untuk laporan PDF atau PPT setiap bulan.</li><li>Kamu perlu riwayat analitik yang panjang atau membandingkan akun pesaing.</li><li>TikTok, YouTube, Pinterest, atau LinkedIn termasuk kanal wajib.</li><li>Kamu memakai Data Studio, Zapier, atau Make lewat paket Advanced.</li></ul><p>Kelola Konten belum punya padanan untuk poin-poin itu. Sambil menunggu, kamu bisa menghitung angka dasar dengan <a href="/alat/cek-engagement-rate">kalkulator engagement rate</a> dan menyusun <a href="/artikel/laporan-media-sosial-untuk-klien">laporan klien secara manual</a>.</p>` },
      { id: 'gabung', toc: 'Pakai keduanya', h2: 'Cara memakai keduanya berdampingan', isi: `<p>Kamu tidak harus memilih satu. Banyak pekerjaan bisa dibagi: Metricool gratis untuk membaca angka 30 hari terakhir, Kelola Konten untuk menyusun rencana sebulan.</p><ol><li>Biarkan akun tetap terhubung ke Metricool untuk analitik.</li><li>Hubungkan Instagram atau Facebook Page yang sama di Kelola Konten.</li><li>Susun konten sebulan di tampilan Bulan, simpan yang belum matang sebagai draft.</li><li>Setelah tayang, baca hasilnya di Metricool, lalu perbaiki rencana bulan berikutnya.</li></ol>` + foto('tulis', 'Satu caption bisa dikirim ke beberapa akun, lalu disesuaikan per channel.') + `<p>Pastikan satu postingan hanya dijadwalkan di satu aplikasi. Jadwal ganda membuat konten yang sama tayang dua kali.</p>` + batas },
    ],
    faq: [
      ['Apa batas paket gratis Metricool?', 'Satu brand, 20 postingan terjadwal per bulan, data analitik 30 hari, dan analisis 5 akun pesaing. LinkedIn dan X tidak termasuk. Dicek 27 Desember 2026.'],
      ['Berapa harga Metricool Starter?', 'Mulai US$20 per bulan dengan penagihan tahunan atau US$25 dengan penagihan bulanan, untuk paling banyak 5 brand. Sampai 10 brand menjadi US$36 atau US$45.'],
      ['Apakah Kelola Konten punya analitik seperti Metricool?', 'Belum. Menu Analitik sudah ada di aplikasi, tetapi data performanya belum bisa ditarik. Kalau analitik wajib, Metricool pilihan yang lebih tepat saat ini.'],
      ['Bisakah menjadwalkan TikTok di Kelola Konten?', 'Belum bisa. Baca <a href="/artikel/jadwal-konten-tiktok-untuk-bisnis">panduan jadwal konten TikTok</a> untuk cara yang tersedia sekarang.'],
      ['Apakah bisa mengelompokkan akun per klien?', 'Bisa. Setiap channel dapat dimasukkan ke satu pelanggan, lalu kalender disaring supaya hanya jadwal klien itu yang tampil.'],
    ],
    sumber: ['Fakta Metricool dibaca dari halaman harga resminya, tampilan USD, pada 27 Desember 2026.', S.met], ajakan: ['Susun rencana sebulan tanpa batas 20 postingan', 'Mulai dari satu akun. <a href="/panduan">Panduan mulai</a> memandu dari daftar sampai postingan masuk kalender.'] },

  { url: '/alternatif/meta-business-suite', remah: 'Meta Business Suite', induk, terbit: TGL, warna: 'mint', label: 'Alternatif Meta Business Suite', meta: cek,
    title: 'Alternatif Meta Business Suite untuk Tim dan Agensi', h1: 'Alternatif Meta Business Suite untuk tim dan agensi',
    desc: 'Meta Business Suite gratis dan cukup untuk banyak usaha. Lihat kapan kamu butuh alternatif: banyak klien, tinjauan lewat tautan, dan kalender lintas portofolio.',
    lead: 'Meta Business Suite gratis, resmi, dan lengkap untuk Facebook serta Instagram. Alternatif baru terasa perlu ketika yang bekerja lebih dari satu orang atau akunnya milik banyak klien.',
    bagian: [
      { id: 'ringkas', toc: 'Jawaban singkat', h2: 'Perlu alternatif atau tidak?', isi: `<p>Kalau kamu pemilik usaha dengan satu Facebook Page dan satu Instagram, jawabannya kemungkinan besar tidak. Meta Business Suite sudah bisa menjadwalkan postingan, cerita, dan reel, membalas pesan, serta menampilkan insight tanpa biaya.</p>
<p>Alternatif mulai berguna saat kamu mengurus beberapa klien, ingin memperlihatkan rencana konten kepada orang yang tidak punya akses ke portofolio bisnis, atau ingin label dan pengelompokan sendiri. Di situ Kelola Konten bisa membantu.</p>` },
      { id: 'tabel', toc: 'Tabel banding', h2: 'Meta Business Suite dan Kelola Konten berdampingan', isi: tabel('Dicek 27 Desember 2026 di Pusat Bantuan Meta dan aplikasi Kelola Konten', ['Yang dibandingkan', 'Meta Business Suite', 'Kelola Konten'], [
        ['Harga', 'Gratis', 'Tanpa biaya selama beta; paket belum diumumkan'],
        ['Yang bisa dijadwalkan', 'Postingan, cerita, dan reel Facebook serta Instagram', 'Postingan Instagram, Facebook Page, dan Threads, serta story Instagram dan Facebook'],
        ['Syarat akses', 'Portofolio bisnis dan izin konten untuk Page atau akun Instagram', 'Akun Kelola Konten, lalu izin di layar Meta'],
        ['Tinjauan orang luar', 'Orang perlu diberi akses ke aset bisnis', 'Tautan pratinjau, peninjau cukup menulis nama untuk berkomentar'],
        ['Pesan dan komentar', 'Kotak Masuk untuk Facebook, Messenger, Instagram, dan WhatsApp Business', 'Belum ada'],
        ['Insight', 'Ada', 'Belum bisa dipakai'],
        ['Iklan', 'Bisa membuat dan memantau iklan', 'Tidak ada'],
        ['Pengelompokan', 'Per portofolio bisnis', 'Per pelanggan dan tag berwarna dalam satu kalender'],
      ]) },
      { id: 'tanda', toc: 'Tanda butuh alternatif', h2: 'Empat tanda kamu sudah butuh tools lain', isi: `<h3>Rencana konten dikirim lewat tangkapan layar</h3><p>Klien melihat gambar di chat, lalu membalas "yang nomor tiga captionnya ganti". Tautan pratinjau membuat komentar menempel di postingan yang dimaksud.</p><h3>Kamu berpindah portofolio berkali-kali sehari</h3><p>Setiap klien punya portofolio sendiri. Di Kelola Konten, channel beberapa klien ada di satu kalender dan bisa disaring per pelanggan.</p><h3>Threads ikut dijadwalkan terpisah</h3><p>Threads adalah salah satu channel di Kelola Konten, jadi caption yang sama bisa disesuaikan untuk Threads di jendela yang sama.</p><h3>Pola posting diulang manual</h3><p>Kelola Konten punya slot jam per channel, tag, tanda tangan caption, dan pilihan mengulang postingan setiap beberapa hari.</p>` + foto('gambar', 'Pratinjau muncul di sebelah kanan sebelum postingan dijadwalkan.') },
      { id: 'mbs-lebih-cocok', toc: 'Saat Meta lebih cocok', h2: 'Kapan Meta Business Suite tetap lebih baik', isi: `<ul><li>Kamu perlu membalas DM dan komentar dari aplikasi yang sama.</li><li>Kamu memasang iklan atau mempromosikan postingan.</li><li>Kamu ingin insight resmi langsung dari Meta.</li><li>Kamu mengandalkan cerita dengan fitur khas Instagram.</li></ul><p>Karena gratis, tidak ada alasan menghapusnya. Banyak tim memakai keduanya: kalender dan tinjauan di satu tempat, inbox dan iklan di Meta Business Suite. Cara memakainya ada di <a href="/artikel/meta-business-suite">panduan Meta Business Suite</a>.</p>` },
      { id: 'mulai', toc: 'Mulai mencoba', h2: 'Cara mencoba berdampingan', isi: `<ol><li>Pastikan akun Instagram sudah profesional. Caranya ada di <a href="/artikel/cara-mengubah-akun-instagram-ke-akun-bisnis">panduan akun bisnis Instagram</a>.</li><li>Buat akun Kelola Konten dan hubungkan satu Page atau satu Instagram.</li><li>Buat satu draft, buka pratinjaunya, lalu bagikan tautannya ke rekan.</li><li>Jadwalkan setelah komentarnya selesai. Jangan jadwalkan konten yang sama di Meta Business Suite.</li></ol>` + batas },
    ],
    faq: [
      ['Apakah Meta Business Suite gratis?', 'Ya. Pusat Bantuan Meta menyebut Meta Business Suite bisa digunakan gratis di desktop dan aplikasi seluler. Iklan yang kamu pasang tetap berbayar.'],
      ['Apakah Meta Business Suite bisa untuk TikTok?', 'Tidak. Meta Business Suite mengelola teknologi milik Meta seperti Facebook, Instagram, Threads, dan WhatsApp. Kelola Konten juga belum bisa menyambungkan TikTok.'],
      ['Apakah klien harus punya akun untuk melihat pratinjau?', 'Tidak perlu akun untuk membuka tautan pratinjau Kelola Konten. Untuk berkomentar, peninjau diminta menulis namanya.'],
      ['Apakah aman memberi izin ke Kelola Konten?', 'Izin diberikan di layar resmi Meta, jadi kata sandi akunmu tidak diketik di Kelola Konten. Akses bisa dicabut kapan saja dari pengaturan akun Meta. Rinciannya ada di <a href="/privacy">halaman privasi</a>.'],
      ['Bisakah tetap memakai Meta Business Suite setelah mendaftar?', 'Bisa. Keduanya dapat dipakai bersama selama satu postingan hanya dijadwalkan di satu tempat.'],
    ],
    sumber: ['Fakta Meta Business Suite dibaca dari halaman resmi Meta pada 27 Desember 2026.', S.mbs, S.mbsp, ['Meta for Business: Meta Business Suite', 'https://www.facebook.com/business/tools/meta-business-suite']], ajakan: ['Bagikan rencana konten lewat tautan', 'Buat satu draft dan kirim pratinjaunya ke rekan. Langkahnya ada di <a href="/panduan">panduan mulai</a>.'] },
];
