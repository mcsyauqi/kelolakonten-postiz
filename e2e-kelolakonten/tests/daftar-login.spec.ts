import { expect, test } from '@playwright/test';
import { creds, login } from './helpers';

test.describe('Daftar', () => {
  test('form kosong menampilkan pesan validasi berbahasa Indonesia @hp', async ({ page }) => {
    await page.goto('/auth');
    await expect(page.getByRole('heading', { name: 'Daftar' })).toBeVisible();
    await page.getByRole('button', { name: 'Buat Akun' }).click();
    await expect(page.getByText('Masukkan alamat email yang valid')).toBeVisible();
    await expect(page.getByText('Minimal 8 karakter')).toBeVisible();
    await expect(page.getByText(/must be/)).toHaveCount(0);
  });

  test('email yang sudah terdaftar ditolak dengan pesan jelas', async ({ page }) => {
    const { email } = creds();
    await page.goto('/auth');
    await page.locator('input[name="email"]').fill(email);
    await page.locator('input[name="password"]').fill('PasswordTesSaja123');
    await page.locator('input[name="company"]').fill('E2E Test');
    await page.getByRole('button', { name: 'Buat Akun' }).click();
    await expect(page.getByText('Email ini sudah terdaftar. Silakan masuk.')).toBeVisible();
    await expect(page).toHaveURL(/\/auth$/);
  });
});

test.describe('Masuk dan keluar', () => {
  test('kata sandi salah tidak membocorkan apakah email terdaftar', async ({ page }) => {
    await page.goto('/auth/login');
    await page.locator('input[name="email"]').fill(creds().email);
    await page.locator('input[name="password"]').fill('SalahSekali12345');
    await page.getByRole('button', { name: 'Masuk', exact: true }).click();
    await expect(page.getByText('Email atau kata sandi salah')).toBeVisible();

    await page.locator('input[name="email"]').fill('tidak-terdaftar-e2e@kelolakonten.com');
    await page.getByRole('button', { name: 'Masuk', exact: true }).click();
    await expect(page.getByText('Email atau kata sandi salah')).toBeVisible();
  });

  test('masuk, lalu keluar dari Pengaturan', async ({ page }) => {
    await login(page);
    await page.goto('/settings');
    await page.getByText('Keluar', { exact: true }).click();
    await page.getByRole('button', { name: 'Ya, keluar' }).click();
    await expect(page).toHaveURL(/\/auth/);
    await page.goto('/launches');
    await expect(page).toHaveURL(/\/auth/);
  });

  test('lupa kata sandi tidak membocorkan email terdaftar', async ({ page }) => {
    await page.goto('/auth/forgot');
    await page.locator('input[name="email"]').fill('tidak-terdaftar-e2e@kelolakonten.com');
    await page.getByRole('button', { name: 'Kirim kode' }).click();
    await expect(page.getByText(/Kalau tidak-terdaftar-e2e@kelolakonten.com terdaftar/)).toBeVisible();
  });
});
