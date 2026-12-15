// Record an HTML animation with a virtual clock: 540x960, 30fps, 8s -> frames/<name>/0001.jpg..0240.jpg
// Usage: PLAYWRIGHT_CORE_DIR=<folder holding playwright-core> [CHROME_PATH=<headless chrome>] node record.mjs <html> <outdir>
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const require = createRequire(process.env.PLAYWRIGHT_CORE_DIR + "/");
const { chromium } = require('playwright-core');
const [html, outdir] = process.argv.slice(2);
fs.mkdirSync(outdir, { recursive: true });
const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROME_PATH || undefined });
const page = await browser.newPage({ viewport: { width: 540, height: 960 }, deviceScaleFactor: 1 });
const errors = [];
page.on('pageerror', e => errors.push(String(e)));
await page.clock.install({ time: 0 });
await page.clock.pauseAt(1);
const t0 = 1;
await page.goto(pathToFileURL(path.resolve(html)).href);
let prev = 0;
for (let i = 1; i <= 240; i++) {
  const target = Math.round(i * 1000 / 30);
  await page.clock.runFor(target - prev); prev = target;
  await page.screenshot({ path: path.join(outdir, String(i).padStart(4, '0') + '.jpg'), type: 'jpeg', quality: 85 });
}
const t = await page.evaluate(() => performance.now());
await browser.close();
console.log(path.basename(outdir), 'frames 240', 'clock', Math.round(t), 'errors', errors.length ? errors.join(' | ').slice(0, 200) : 0);
