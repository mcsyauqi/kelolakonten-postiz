import { expect, test } from '@playwright/test';
import { login } from './helpers';

test.describe('Halaman admin pemilik', () => {
  test('pengunjung tanpa akun diarahkan ke halaman masuk', async ({ page }) => {
    await page.goto('/admin');
    await expect(page).toHaveURL(/\/auth/);
  });

  test('akun biasa mendapat 404 dan tidak melihat tautan Admin', async ({ page }) => {
    await login(page);
    await expect(page.locator('a[href="/admin"]')).toHaveCount(0);
    const response = await page.goto('/admin');
    expect(response?.status()).toBe(404);
    await expect(page.getByText('Ruang kerja aktif')).toHaveCount(0);
  });
});
