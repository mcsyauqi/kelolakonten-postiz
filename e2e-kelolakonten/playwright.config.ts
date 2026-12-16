import { defineConfig, devices } from '@playwright/test';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

// Kredensial akun tes dibaca dari .env proyek (D:/Projects/Kelola Konten/.env), tidak ditulis di repo.
// ponytail: parser .env sederhana, cukup untuk baris KEY=VALUE.
const envFile = resolve(__dirname, '../../.env');
if (existsSync(envFile)) {
  for (const line of readFileSync(envFile, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^(E2E_[A-Z_]+)=(.*)$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].trim().replace(/^["']|["']$/g, '');
  }
}

export default defineConfig({
  testDir: './tests',
  outputDir: './test-results',
  timeout: 60_000,
  expect: { timeout: 15_000 },
  fullyParallel: false,
  workers: 1,
  retries: 1,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: process.env.E2E_APP_URL || 'https://app.kelolakonten.com',
    locale: 'id-ID',
    timezoneId: 'Asia/Jakarta',
    video: 'on',
    trace: 'on',
    screenshot: 'on',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1366, height: 850 } } },
    { name: 'hp', use: { ...devices['Pixel 7'], viewport: { width: 390, height: 844 } }, grep: /@hp/ },
  ],
});
