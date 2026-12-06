import { chromium } from 'playwright';
import os from 'os';
const exe = os.homedir() + '/Library/Caches/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-mac-x64/chrome-headless-shell';
const b = await chromium.launch({ executablePath: exe });
const p = await b.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 2 });
const errs = [];
p.on('pageerror', e => errs.push(e.message));
p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
await p.goto('https://ghbqu.github.io/code-defense/', { waitUntil: 'networkidle' });
await p.locator('#game').scrollIntoViewIfNeeded();
await p.waitForTimeout(400);
await p.click('#btnPlay');
await p.waitForTimeout(1500);
await p.locator('.card[data-id="cout"]').click();
await p.locator('.cell[data-r="2"][data-c="3"]').click();
await p.waitForTimeout(2500);
// 模拟低血量，验证闸门红色液位
await p.evaluate(() => {
  const f = document.querySelector('#gateFill');
  f.style.height = '18%'; f.classList.add('danger');
  document.querySelector('#hpFill').style.width = '18%';
  document.querySelector('#hpFill').className = 'hp-fill danger';
  document.querySelector('#hpVal').textContent = '18%';
  document.querySelector('#gateHp').textContent = '18';
});
await p.waitForTimeout(700);
await p.locator('.game-main').screenshot({ path: 'live2.png' });
console.log(await p.evaluate(() => ({
  cards: document.querySelectorAll('.card').length,
  selected: document.querySelector('.card.selected')?.dataset.id,
  gateFill: document.querySelector('#gateFill').style.height,
  mono: getComputedStyle(document.querySelector('#codeBody')).fontFamily.slice(0, 40)
})));
console.log('errors:', errs.length ? errs : 'none');
await b.close();
