import { chromium } from 'playwright';
import os from 'os';
const exe = os.homedir() + '/Library/Caches/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-mac-x64/chrome-headless-shell';
const b = await chromium.launch({ executablePath: exe });
const p = await b.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 2 });
const errs = [];
p.on('pageerror', e => errs.push(e.message));
p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
const resp = await p.goto('https://ghbqu.github.io/code-defense/', { waitUntil: 'networkidle' });
console.log('status', resp.status(), 'title', await p.title());
await p.waitForTimeout(800);
await p.click('#btnPlay');
await p.waitForTimeout(2000);
await p.locator('.card[data-id="new"]').click();
await p.locator('.cell[data-r="2"][data-c="1"]').click();
await p.waitForTimeout(400);
await p.locator('.card[data-id="cout"]').click();
await p.locator('.cell[data-r="2"][data-c="2"]').click();
await p.waitForTimeout(1500);
console.log(await p.evaluate(() => ({
  plants: document.querySelectorAll('.plant').length,
  mowers: document.querySelectorAll('.mower').length,
  cards: document.querySelectorAll('.card').length,
  wave: document.querySelector('#waveVal').textContent,
  bg: getComputedStyle(document.body).backgroundColor
})));
await p.screenshot({ path: 'live.png' });
console.log('errors:', errs.length ? errs : 'none');
await b.close();
