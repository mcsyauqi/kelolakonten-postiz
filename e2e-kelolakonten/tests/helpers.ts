import { expect, Page } from '@playwright/test';

export const creds = () => {
  const email = process.env.E2E_EMAIL;
  const password = process.env.E2E_PASSWORD;
  if (!email || !password) throw new Error('E2E_EMAIL dan E2E_PASSWORD wajib ada di .env proyek');
  return { email, password };
};

export const login = async (page: Page) => {
  const { email, password } = creds();
  await page.goto('/auth/login');
  await page.locator('input[name="email"]').fill(email);
  await page.locator('input[name="password"]').fill(password);
  await page.getByRole('button', { name: 'Masuk', exact: true }).click();
  await expect(page).toHaveURL(/\/launches/);
  await expect(page.getByRole('heading', { name: 'Kalender', level: 1 })).toBeVisible();
};

// Tab pengaturan dirender sebagai div ber-onclick, jadi klik lewat teksnya.
export const openSettingsTab = async (page: Page, name: string) => {
  await page.goto('/settings');
  await page.getByText(name, { exact: true }).first().click();
};
