# Tes E2E Kelola Konten (Playwright)

Tes alur penting di situs live: daftar, masuk/keluar, lupa kata sandi, fitur inti (kalender, tanda tangan, webhook, set), dan halaman harga.

```bash
cd website/e2e-kelolakonten
npx playwright test            # pakai @playwright/test terpasang global, atau `npm i -D @playwright/test`
npx playwright show-report     # laporan HTML + video + trace tiap tes
```

- Kredensial: `E2E_EMAIL` dan `E2E_PASSWORD` di `D:/Projects/Kelola Konten/.env` (akun tes milik proyek, bukan pengguna asli).
- `video: 'on'` dan `trace: 'on'` di `playwright.config.ts`; hasil masuk `test-results/` dan `playwright-report/` (diabaikan git).
- Proyek `hp` (390x844) hanya menjalankan tes bertanda `@hp`.
- Tes tidak pernah membayar dan tidak menghubungkan channel sosial asli.
