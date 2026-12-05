/**
 * Lilishop Web 四端 Playwright E2E 核心生命线配置
 * 自动拉起 buyer(10000)、seller(10002)、manager(10003) 本地 Vite 开发服务，
 * 零数据库写入污染，同时在本地后端 8887/8888 在线时自动校验真实只读 API 契约。
 *
 * @author Bulbasaur
 * @since 2026-12-06
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from '@playwright/test';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const WORKSPACE_ROOT = path.resolve(__dirname, '..');

const BUYER_URL = process.env.E2E_BUYER_URL || 'http://127.0.0.1:14100';
const SELLER_URL = process.env.E2E_SELLER_URL || 'http://127.0.0.1:14102';
const MANAGER_URL = process.env.E2E_MANAGER_URL || 'http://127.0.0.1:14103';

/** 检测本机是否安装 Chrome，避免 Windows 本地重复下载大型浏览器二进制 */
function detectChannel() {
  if (process.env.PLAYWRIGHT_CHANNEL) return process.env.PLAYWRIGHT_CHANNEL;
  if (process.platform === 'win32') {
    const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
    if (fs.existsSync(chromePath)) return 'chrome';
  }
  return undefined;
}

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: 1,
  timeout: 45_000,
  expect: {
    timeout: 12_000,
  },
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
  ],
  use: {
    headless: true,
    viewport: { width: 1440, height: 900 },
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    actionTimeout: 10_000,
    navigationTimeout: 25_000,
  },
  projects: [
    {
      name: 'chromium',
      use: {
        browserName: 'chromium',
        channel: detectChannel(),
      },
    },
  ],
  webServer: [
    {
      command: 'pnpm --filter @lilishop/buyer exec vite --host 127.0.0.1 --port 14100 --strictPort',
      cwd: WORKSPACE_ROOT,
      url: BUYER_URL,
      reuseExistingServer: !process.env.CI,
      timeout: 90_000,
    },
    {
      command: 'pnpm --filter @lilishop/seller exec vite --host 127.0.0.1 --port 14102 --strictPort',
      cwd: WORKSPACE_ROOT,
      url: SELLER_URL,
      reuseExistingServer: !process.env.CI,
      timeout: 90_000,
    },
    {
      command: 'pnpm --filter @lilishop/manager exec vite --host 127.0.0.1 --port 14103 --strictPort',
      cwd: WORKSPACE_ROOT,
      url: MANAGER_URL,
      reuseExistingServer: !process.env.CI,
      timeout: 90_000,
    },
  ],
});
