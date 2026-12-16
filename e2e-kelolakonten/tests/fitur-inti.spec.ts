import { expect, test } from '@playwright/test';
import { login, openSettingsTab } from './helpers';

test.beforeEach(async ({ page }) => {
  await login(page);
});

test('kalender tampil dan tampilan Hari tanpa channel memberi keterangan @hp', async ({ page }) => {
  await page.getByText('Hari', { exact: true }).first().click();
  await expect(page.getByText(/Belum ada slot posting/)).toBeVisible();
  await page.getByText('Minggu', { exact: true }).first().click();
  await expect(page.getByText('Hari ini', { exact: true })).toBeVisible();
});

test('API Agent tidak menggantung (dulu 504 di tiap halaman)', async ({ page }) => {
  const started = Date.now();
  const res = await page.request.post('/api/copilot/chat', { data: {}, timeout: 20_000 });
  expect(res.status()).not.toBe(504);
  expect(Date.now() - started).toBeLessThan(15_000);
});

test('tanda tangan: buat, ubah, hapus', async ({ page }) => {
  const isi = `Salam E2E ${Date.now()}`;
  await openSettingsTab(page, 'Tanda Tangan');
  await page.getByRole('button', { name: 'Tambah tanda tangan' }).click();
  await expect(page.getByText('Tambah tanda tangan').nth(1)).toBeVisible();
  // CopilotTextarea: contenteditable, placeholder dirender sebagai teks.
  await expect(page.getByText('Tulis tanda tangan Anda...')).toBeVisible();
  const editor = page.locator('[contenteditable="true"]').last();
  await editor.click();
  await editor.pressSequentially(isi);
  await page.getByRole('button', { name: 'Simpan' }).click();
  await expect(page.getByText('Tanda tangan berhasil ditambahkan')).toBeVisible();

  await page.getByRole('button', { name: 'Edit' }).first().click();
  await page.locator('select').last().selectOption({ label: 'Ya' });
  await page.getByRole('button', { name: 'Simpan' }).click();
  await expect(page.getByText('Tanda tangan berhasil diperbarui')).toBeVisible();

  await page.getByRole('button', { name: 'Hapus' }).first().click();
  await page.getByRole('button', { name: 'Ya, hapus!' }).click();
  await expect(page.getByRole('button', { name: 'Edit' })).toHaveCount(0);
});

test('webhook: URL salah menahan tombol Simpan, lalu buat dan hapus', async ({ page }) => {
  await openSettingsTab(page, 'Webhook');
  await page.getByRole('button', { name: 'Tambah webhook' }).click();
  await page.locator('input[name="name"]').fill('Webhook E2E');
  await page.locator('input[name="url"]').fill('bukan url');
  await expect(page.getByRole('button', { name: 'Simpan' })).toBeDisabled();
  await page.locator('input[name="url"]').fill('https://kelolakonten.com/e2e-webhook-test');
  await expect(page.getByRole('button', { name: 'Simpan' })).toBeEnabled();
  await page.getByRole('button', { name: 'Simpan' }).click();
  await expect(page.getByText('Webhook E2E')).toBeVisible();

  await page.getByRole('button', { name: 'Hapus' }).first().click();
  await page.getByRole('button', { name: 'Ya, hapus!' }).click();
  await expect(page.getByText('Webhook E2E')).toHaveCount(0);
});

test('Set tanpa channel memberi peringatan, bukan layar kosong', async ({ page }) => {
  await openSettingsTab(page, 'Set');
  await page.getByRole('button', { name: 'Tambah set' }).click();
  await expect(page.getByText('Hubungkan channel dulu, baru Anda bisa menyimpan set post.')).toBeVisible();
});
