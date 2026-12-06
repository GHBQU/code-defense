import { chromium } from 'playwright';
import os from 'os';
const exe = os.homedir() + '/Library/Caches/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-mac-x64/chrome-headless-shell';
const b = await chromium.launch({ executablePath: exe });
const p = await b.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 2 });
await p.goto('file://' + process.cwd() + '/index.html');
await p.waitForTimeout(600);
await p.locator('#game').scrollIntoViewIfNeeded();
await p.waitForTimeout(400);
await p.click('#btnPlay');
await p.waitForTimeout(1600);
await p.locator('.card[data-id="cout"]').click();
await p.locator('.cell[data-r="2"][data-c="3"]').click();
await p.waitForTimeout(3000);
await p.screenshot({ path: 'check1.png' });
// 打到低血量看闸门变色
await p.evaluate(() => { document.querySelector('#gate').scrollIntoView(); });
await b.close();
