import { expect, test } from '@playwright/test';

const SITE = process.env.E2E_SITE_URL || 'https://kelolakonten.com';

// Belum ada pembayaran: halaman harga mengarah ke WhatsApp dan daftar tunggu, berhenti di situ.
test('halaman harga menampilkan status paket dan jalur kontak @hp', async ({ page }) => {
  await page.goto(`${SITE}/harga`);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Paket Rupiah');
  const wa = page.getByRole('link', { name: 'Tanya lewat WhatsApp' });
  await expect(wa).toHaveAttribute('href', /^https:\/\/wa\.me\/6285136212005/);
  const daftar = page.getByRole('main').getByRole('link', { name: 'Gabung daftar tunggu' }).first();
  await expect(daftar).toHaveAttribute('href', 'https://app.kelolakonten.com/auth');
});

test('kalkulator engagement rate memakai format angka Indonesia', async ({ page }) => {
  await page.goto(`${SITE}/alat/cek-engagement-rate`);
  await page.getByRole('button', { name: 'Hitung engagement rate' }).click();
  await expect(page.getByRole('region', { name: 'Hasil perhitungan' })).toContainText('9,20%');
});

test('header keamanan dasar terpasang', async ({ request }) => {
  const site = await request.get(SITE);
  expect(site.headers()['strict-transport-security']).toContain('max-age=');
  const app = await request.get('https://app.kelolakonten.com/auth/login');
  expect(app.headers()['x-frame-options']).toBe('SAMEORIGIN');
  expect(app.headers()['x-content-type-options']).toBe('nosniff');
  expect(app.headers()['x-powered-by']).toBeUndefined();
});
