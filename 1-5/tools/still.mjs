// usage: node 1-5/tools/still.mjs <scene id> <samples> <out prefix> t1 t2 ...  [pose=N as a time like "q2" -> quiz pose 2]
// renders 1-5/test.html for one scene and saves 960x540 JPEGs (for checking framings while building)
import { createRequire } from 'module'; import { execSync } from 'child_process'; import fs from 'fs';
const { chromium } = createRequire(execSync('npm root -g').toString().trim() + '/')('playwright');
const [id, samples, prefix, ...times] = process.argv.slice(2);
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 1000, height: 600 } });
page.on('pageerror', (e) => console.log('[pageerror]', String(e).slice(0, 600)));
page.on('console', (m) => { if (m.type() === 'error') console.log('[error]', m.text().slice(0, 600)); });
const file = id.startsWith('m') ? `../scenes/${id}.js` : `scenes/${id}.js`;
await page.goto(`http://localhost:8766/1-5/test.html?samples=${samples}&js=${file}&style=${id}`);
await page.waitForFunction('window.READY || window.ERR', null, { timeout: 180000 });
const err = await page.evaluate('window.ERR'); if (err) { console.log('ERR', err); await browser.close(); process.exit(1); }
for (const tt of times) {
  const pose = tt.startsWith('q') ? +tt.slice(1) || 0 : 0;
  const url = await page.evaluate(([tt, pose]) => { const st = STYLES[0]; window.S.pose = pose; const t = tt.startsWith('q') ? st.quizAt + 0.2 : +tt; window.seek(t); const c = document.createElement('canvas'); c.width = 960; c.height = 540; c.getContext('2d').drawImage(document.getElementById('c'), 0, 0, 960, 540); return c.toDataURL('image/jpeg', 0.85); }, [tt, pose]);
  fs.writeFileSync(`${prefix}_${tt}.jpg`, Buffer.from(url.split(',')[1], 'base64')); console.log('saved', `${prefix}_${tt}.jpg`);
}
await browser.close();
