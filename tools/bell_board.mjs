// renders bell/board.html?slides=<spec> in headless Chrome and saves each panel's still to bell/out/board_<i>.jpg
// usage (from the repository root, with a web server on port 8766): node tools/bell_board.mjs 6-8
import { createRequire } from 'module'; import { execSync } from 'child_process'; import fs from 'fs';
const { chromium } = createRequire(execSync('npm root -g').toString().trim() + '/')('playwright');
const spec = process.argv[2] || '6-8';
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1300, height: 900 } });
p.on('pageerror', (e) => console.log('[pageerror]', String(e).slice(0, 400))); p.on('console', (m) => { if (m.type() === 'error') console.log('[error]', m.text().slice(0, 400)); });
await p.goto(`http://localhost:8766/bell/board.html?slides=${spec}`); await p.waitForFunction('window.BOARD_DONE || window.BOARD_ERROR', null, { timeout: 900000 });
const err = await p.evaluate('window.BOARD_ERROR'); if (err) { console.log('ERR', err); process.exit(1); }
const panels = await p.evaluate(() => [...document.querySelectorAll('.panel')].map((d) => ({ name: d.querySelector('h2').textContent, src: d.querySelector('img').src })));
panels.forEach((x, i) => { fs.writeFileSync(`bell/out/board_${i}.jpg`, Buffer.from(x.src.split(',')[1], 'base64')); console.log(i, x.name); });
fs.writeFileSync('bell/out/board.json', JSON.stringify(panels.map((x) => x.name)));
await b.close();
