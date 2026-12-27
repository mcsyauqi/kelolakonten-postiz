export const G = {
  daftar: ['daftar', 'Formulir daftar Kelola Konten berisi email, kata sandi, dan nama usaha contoh.'],
  channel: ['channel', 'Jendela Tambah Channel di Kelola Konten dengan tiga pilihan: Instagram, Facebook Page, dan Threads.'],
  tulis: ['tulis', 'Editor Buat Post di Kelola Konten dengan dua akun terpilih, caption, dan pratinjau di sebelah kanan.'],
  gambar: ['gambar', 'Editor Buat Post setelah gambar dari Pustaka Media ditambahkan, pratinjau menampilkan gambar dan caption.'],
  jadwal: ['jadwal', 'Pemilih tanggal dan jam di Kelola Konten, tanggal 30 Desember 2026 pukul 16.00 terpilih.'],
  kalender: ['kalender', 'Tampilan Bulan di kalender Kelola Konten dengan beberapa postingan contoh di bulan Desember 2026.'],
};
export const foto = (k, cap, lazy = true) => `<figure class="kk-fig"><img src="/panduan-gambar/${G[k][0]}.webp" alt="${G[k][1]}" width="1440" height="728"${lazy ? ' loading="lazy"' : ''} decoding="async"><figcaption>${cap} Data di layar adalah contoh.</figcaption></figure>`;
export const tabel = (cap, kepala, baris) => `<div class="kk-table-wrap" tabindex="0" role="region" aria-label="${cap}"><table class="kk-table"><caption>${cap}</caption><thead><tr>${kepala.map((x) => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${baris.map(([a, ...b]) => `<tr><th scope="row">${a}</th>${b.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
export const batas = `<div class="hal-batas"><p><strong>Kelola Konten masih versi beta.</strong> Layar Tambah Channel berisi tiga pilihan: Instagram (akun profesional), Facebook Page, dan Threads. Izinnya diberikan Meta lewat peninjauan aplikasi, jadi kami belum bisa menjamin akunmu langsung tersambung.</p><p>Coba hubungkan satu akun dulu sebelum memindahkan jadwal. Kalau ditolak, <a href="https://wa.me/6285136212005">kabari kami lewat WhatsApp</a>.</p></div>`;
export const TGL = '2026-12-27T21:00:00+07:00';
