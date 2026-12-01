// renders every storyboard still of the slides 1-5 set in headless Chrome -> 1-5/out/board.json  (run from the repository root)
import { createRequire } from 'module'; import { execSync } from 'child_process'; import fs from 'fs';
const { chromium } = createRequire(execSync('npm root -g').toString().trim() + '/')('playwright');
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage();
page.on('console', (m) => { if (m.type() === 'error') console.log('[error]', m.text().slice(0, 500)); });
page.on('pageerror', (e) => console.log('[pageerror]', String(e).slice(0, 500)));
await page.goto('http://localhost:8766/1-5/board_render.html'); await page.waitForFunction('window.READY', null, { timeout: 120000 });
const only = process.argv[2] ? process.argv[2].split(',') : null, old = only && fs.existsSync('1-5/out/board.json') ? JSON.parse(fs.readFileSync('1-5/out/board.json')) : [];
const meta = await page.evaluate('window.META');   // with a list of ids, only those are re-rendered and the rest kept from the last run
for (const m of meta) { if (only && !only.includes(m.id)) { m.stills = old.find((o) => o.id === m.id).stills; continue; } const t0 = Date.now(); m.stills = await page.evaluate((id) => window.renderStyle(id, 16), m.id); console.log(m.id, m.stills.length, 'stills', Date.now() - t0, 'ms'); }
fs.writeFileSync('1-5/out/board.json', JSON.stringify(meta)); await browser.close();
