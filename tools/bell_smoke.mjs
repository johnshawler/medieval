// loads a compiled bell ringer in headless Chrome and reports errors, the title screen and the games it holds
import { createRequire } from 'module'; import { execSync } from 'child_process';
const { chromium } = createRequire(execSync('npm root -g').toString().trim() + '/')('playwright');
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1280, height: 800 } }); const errs = [];
p.on('pageerror', (e) => errs.push(String(e).slice(0, 300))); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 300)); });
await p.goto(`http://localhost:8766/bell/${process.argv[2] || '6-8'}/`); await new Promise((r) => setTimeout(r, 15000));
console.log(JSON.stringify({ title: await p.title(), sheet: (await p.textContent('#titleSheet').catch(() => '')).replace(/\s+/g, ' ').slice(0, 200), games: await p.evaluate(() => Object.keys(window.BELL.games)), errs }));
await p.screenshot({ path: 'bell/out/smoke.png' }); await b.close();
