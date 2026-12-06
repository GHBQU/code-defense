import { chromium } from 'playwright';
import os from 'os';
const exe = os.homedir() + '/Library/Caches/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-mac-x64/chrome-headless-shell';
const b = await chromium.launch({ executablePath: exe });
const p = await b.newPage();
await p.goto('file://' + process.cwd() + '/index.html');
console.log(await p.evaluate(() => {
  const el = document.querySelector('#codeBody');
  return {
    family: getComputedStyle(el).fontFamily,
    pingfang: document.fonts.check('12px "PingFang SC"'),
    menlo: document.fonts.check('12px Menlo'),
    sfmono: document.fonts.check('12px "SF Mono"')
  };
}));
await b.close();
