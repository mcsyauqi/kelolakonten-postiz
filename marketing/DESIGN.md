# Design: Kalender Sebulan

Berlaku sejak redesign 22 Desember 2026 (pilihan Syauqi, contoh nomor 4). Desain lama (hero bergrid dengan ubin ikon mengambang, kartu putih 20px berbayangan, tombol pill, label huruf besar) sudah tidak dipakai. Jangan dikembalikan.

**Redesign tidak mengubah konten.** Kata, judul, alamat halaman, title, meta, schema, tautan, dan alt gambar tetap. Perubahan gaya dikerjakan di CSS atau markup pembungkus saja.

## Gagasan

Situs adalah lembar kalender: garis tipis, sel siku berwarna pastel, angka tanggal besar. Hari menentukan warna.

## Warna

- Canvas `#FBFCFE`, putih `#FFFFFF`, ink `#172338`, ink kedua `#454C5C`, muted `#5F6676`
- Garis sel navy `#14213B` (`--rule`), garis kalender `#D7DEEA` dan `#E3E8F1`
- Biru merek `#1E5BD8` untuk tombol utama, tautan, fokus
- Pastel sel: biru `#C9DAFF`, persik `#FFD8BC`, ungu `#DCD0FF`, mint `#BFE8DA`, merah muda `#FFCFDF`, kuning `#FBE3A6`, toska `#BDE7EF`, karang `#FFCDBF`, langit `#C6E4F7`, nila `#D3D8FF`
- Hari terbit artikel (`data-hari`): Senin kuning, Selasa persik, Rabu merah muda, Kamis mint, Jumat biru, Sabtu ungu, Minggu toska
- Panel gelap `#161E2D`, kaki `#14213B`

## Huruf

- Judul: Be Vietnam Pro 500 (`/fonts/bvp-500-latin.woff2`), jarak huruf -0,035em sampai -0,055em, tinggi baris 1,04 sampai 1,14. H1 beranda 62px, halaman dalam 56 sampai 60px, H2 46px, judul lembar laporan 68px.
- Isi dan antarmuka: Figtree variabel, 17px di halaman, 18px di artikel. Tanpa huruf besar semua, tanpa label monospace.
- Angka tanggal: Be Vietnam Pro 500, 46px di hub, 52 sampai 72px di kepala artikel, 76px di angka ringkas.

## Komponen (kelas di `public/styles.css` dan `public/articles.css`)

- **Kalender pembuka** `.kal`: 7 kolom, 5 minggu, judul di tengah (kolom 3 sampai 5). Di bawah 960px judul pindah ke atas dan hanya sel berisi yang tampil (4 kolom, lalu 3 kolom).
- **Pembuka halaman dalam** `.hero` + `.grid-bg`: lembar kalender kosong dengan enam sel pastel.
- **Lembar bersel** `.lembar`, `.feature-grid`, `.resource-grid`: jarak 1px, tiap sel punya garis navy 1px, sudut siku, tanpa bayangan. Contoh antarmuka duduk di dasar sel dan diberi tulisan "Contoh tampilan".
- **Tombol** `.btn`: sudut 10px, tebal 600. `-primary` biru, `-ghost` garis navy, `-soft` biru muda di panel gelap. Tidak ada tombol pill.
- **Kepala** `.site-nav`: putih, tinggi 74px (64px di HP), menu di tengah, tombol di kanan. Di bawah 960px menu dibuka tombol dua garis.
- **Hub artikel**: bilah tanggal berwarna sesuai hari di atas gambar. **Artikel**: kepala berwarna sesuai hari, tanggal besar, daftar isi menempel di kiri, garis navy di atas tiap H2.
- **Tabel** `.kk-table`, `.status-table`: garis atas navy 2px, kepala kolom biru pastel, tanpa sudut bulat.
- **Tanya jawab**: garis pemisah, tanda tambah biru. **Slot kosong** `.kal-slot`: garis putus-putus biru 3px, untuk ajakan utama.
- **Kaki**: navy datar, siku.

## Gaya lama yang tertanam di artikel

Berkas artikel membawa `<style>` sendiri (`kk-fig`, `kk-table`, `kk-cta`, `kk-embed`). `articles.css` menimpanya lewat awalan `.article-shell`, jadi artikel baru yang memakai pola lama tetap tampil dengan gaya baru. `scripts/hiasan-tanggal.mjs` (jalan di Dockerfile) memberi warna hari dan angka tanggal besar.

## Ilustrasi

Garis navy tebal, isian datar, objek dari `scripts/ilustrasi/ikon.mjs`. Bingkai siku, tanpa bayangan, latar garis kalender. Sel gambar di beranda (`public/kalender/`) dipotong dari ilustrasi artikel yang sudah tayang.

## Grafis isi artikel (Syauqi 2026-12-25, wajib)

Satu gagasan per grafis, diceritakan lewat adegan atau benda; judul berupa kesimpulan; kata sedikit. Template lama
`scripts/ilustrasi` (langkah, banding, papan, kalender) DITOLAK untuk gambar isi: hasilnya daftar dan kotak teks.
Tulis naskah `scripts/grafis/naskah/<slug>.mjs` (tiru yang ada), lihat dengan
`node scripts/grafis/render.mjs <naskah> --pratinjau <folder>`, pasang dengan `node scripts/grafis/pasang.mjs <slug>`,
cek `node scripts/grafis/gerbang.mjs <slug>`. Artikel ber-datePublished sejak 27 Des 2026 yang grafisnya belum lolos DITAHAN
otomatis oleh `gerbang-terbit.mjs` (404 dan tidak masuk hub) sampai diperbaiki. Aplikasi nyata tetap tangkapan layar asli.

## Dilarang

Bayangan kartu, gradasi, sudut kartu bulat, tombol pill, label huruf besar berjarak lebar, ubin ikon mengambang, susunan mirip Buffer, em dash.

## Gerak

Hanya perubahan warna dan geser panah 3 sampai 4px. Semua mati untuk `prefers-reduced-motion`.

## Uji

1920, 1440, 1200, 1100, 960, 900, 850, 801, 768, 390, 360px: tanpa geser samping, menu HP, alat hitung, tanya jawab.

## Aplikasi (app.kelolakonten.com)

Disamakan dengan gaya "Kalender Sebulan" pada redesign 2026-12-22 (termasuk halaman masuk, daftar, lupa kata sandi, dan aktivasi).

- Tema bawaan terang. Tema gelap tetap ada lewat tombol tema; pilihan pengguna disimpan di cookie `mode`.
- Warna diatur di `apps/frontend/src/app/colors.scss`. Terang: kanvas `#FBFCFE`, bidang putih, garis `#D7DEEA`, tinta `#172338`. Gelap berbasis navy: `#0F1728`, `#161E2D`, garis `#2B3549`. Aksi utama `#1E5BD8`, saat disentuh `#1849AD`, menu aktif pastel `#C9DAFF`.
- Huruf: Figtree untuk isi, Be Vietnam Pro 500 untuk h1 sampai h3 (`apps/frontend/src/app/fonts/kelola.ts`).
- Kalender minggu dan bulan: garis 1px tanpa jarak antarsel, kepala kolom hari memakai warna hari yang sama dengan artikel (Senin kuning sampai Minggu toska).
- Halaman masuk: formulir di kiri, kisi kalender hias di kanan (`components/auth/calendar.art.tsx`), kisi disembunyikan di HP.
- Tombol bersudut 10px, kartu dan jendela maksimal 14px, tanpa gradasi, tanpa bayangan kabur.
- Hijau dipakai hanya untuk status berhasil, merah hanya untuk aksi yang menghapus atau error.
- Judul state kosong maksimal 32px (24px di HP); ilustrasi state kosong tidak boleh menampilkan platform yang tidak ditawarkan.
- Kontrol ikon (tema, bahasa, notifikasi, hapus media) wajib berupa `<button>` dengan `aria-label`.
- Bingkai email otomatis: `libraries/nestjs-libraries/src/emails/email.template.ts` (kepala navy berlogo, baris minggu berjalan dengan warna hari, kartu putih siku bergaris navy, daftar postingan per akun). Logo email memakai latar navy menyatu (`/brand/kelola-konten-email.png`) supaya terbaca di mode gelap. Uji: `node scripts/cek-email-template.mjs <folder-pratinjau>`.

**Tata letak artikel (Syauqi 2026-12-25), berlaku di 1440 dan 1920:** kelompok daftar isi + jarak + artikel di tengah layar (selisih kosong kiri dan kanan maksimal 48px), daftar isi 220-280px, jarak 40-72px, artikel 680-860px, judul/foto/teks satu garis tepi, daftar isi menempel saat scroll dan tidak menutupi elemen lain. Aturannya di `public/articles.css`.
