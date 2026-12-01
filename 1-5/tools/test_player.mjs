// plays every chapter of 1-5/out/local.html in headless Chrome and answers every check (some by tapping the 3D objects,
// the rest by the buttons, one wrong on purpose), then opens the score card and checks the page at phone width.
import { createRequire } from 'module'; import { execSync } from 'child_process'; import fs from 'fs';
const { chromium } = createRequire(execSync('npm root -g').toString().trim() + '/')('playwright');
const OUT = '1-5/out/test_', wait = (ms) => new Promise((r) => setTimeout(r, ms));
// where the tappable objects sit in each new chapter's check framing, as fractions of the canvas
const TAP = { s1: { monk: [0.29, 0.48], poet: [0.71, 0.5], inst: [0.59, 0.63] }, s4: { lute: [0.14, 0.52] }, s5: { n0: [0.28, 0.6], n3: [0.47, 0.48], n5: [0.59, 0.4] } };
const WRONG = { s4: 0 };   // stage index answered wrongly on purpose
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } }); const errs = [];
page.on('pageerror', (e) => errs.push(String(e).slice(0, 300))); page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 300)); });
await page.goto('http://localhost:8766/1-5/out/local.html'); await page.waitForFunction('window.READY || window.ERR', null, { timeout: 180000 });
const styles = await page.evaluate(() => STYLES.map((s) => ({ id: s.id, title: s.title, check: s.check })));
const report = [];
const tapAt = async ([fx, fy]) => { const b = await page.locator('#c').boundingBox(); await page.mouse.click(b.x + fx * b.width, b.y + fy * b.height); };
const chip = (id) => page.locator(`#chips button[data-id="${id}"]`).click();
for (let ch = 0; ch < styles.length; ch++) {
  const st = styles[ch], r = { ch: ch + 1, id: st.id, taps: [] };
  await page.locator('#tabs .tab').nth(ch).click(); await page.waitForFunction(() => document.getElementById('loading').hidden, null, { timeout: 120000 }); await wait(400);
  r.title = await page.textContent('#chTitle');
  await page.click('#play'); await wait(1500); r.timeAfterPlay = await page.textContent('#time'); await page.click('#play');
  await page.click('#turn'); await page.waitForSelector('#prompt', { timeout: 30000 });
  for (let k = 0; k < st.check.length; k++) {
    const stage = st.check[k]; await wait(500); console.log('ch', ch + 1, 'stage', k, stage.type, '|', (await page.textContent('#overlay')).slice(0, 120), '|', (await page.textContent('#chips')).slice(0, 160));
    if (stage.type === 'choice') { const pick = WRONG[st.id] === k ? stage.options[(stage.answer + 1) % stage.options.length] : stage.options[stage.answer]; await page.locator('#chips button', { hasText: pick }).first().click(); await wait(1200); }
    else if (stage.type === 'match') {
      for (let c = 0; c < stage.clues.length; c++) {
        const text = (await page.textContent('#clue')).replace(/[“”]/g, ''), ans = stage.clues.find(([t]) => t === text)[1];
        if (TAP[st.id] && TAP[st.id][ans]) { await tapAt(TAP[st.id][ans]); await wait(150); const pin = await page.locator('#overlay .pin').last().textContent().catch(() => '(none)'); r.taps.push(ans + ':' + pin); console.log('  tap', text, ans, pin, (await page.textContent('#overlay')).slice(0, 90)); } else await chip(ans);
        await wait(1000);
      }
    } else if (stage.type === 'pick') {
      for (const id of stage.right) { if (TAP[st.id] && TAP[st.id][id]) { await tapAt(TAP[st.id][id]); await wait(150); r.taps.push(id + ':' + await page.locator('#overlay .pin').last().textContent().catch(() => '(none)')); } else await chip(id); await wait(300); }
      await wait(1200);
    }
  }
  await page.waitForSelector('#panel h3', { timeout: 15000 }); r.result = await page.textContent('#panel h3');
  await page.screenshot({ path: OUT + 'ch' + (ch + 1) + '.png' }); report.push(r);
}
await page.locator('#tabs .tab').last().click(); await wait(600); r0: { const t = await page.textContent('#cardView'); report.push({ card: t.replace(/\s+/g, ' ').slice(0, 900) }); }
await page.screenshot({ path: OUT + 'card.png', fullPage: true });
// phone width
const ph = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 }); await ph.goto('http://localhost:8766/1-5/out/local.html'); await ph.waitForFunction('window.READY || window.ERR', null, { timeout: 180000 }); await wait(800);
report.push({ phone: await ph.evaluate(() => ({ scrollW: document.documentElement.scrollWidth, innerW: innerWidth, canvasW: document.getElementById('c').getBoundingClientRect().width, tabs: document.querySelectorAll('#tabs .tab').length })) });
await ph.click('#turn'); await wait(1500); await ph.screenshot({ path: OUT + 'phone.png', fullPage: true });
report.push({ errors: errs });
console.log(JSON.stringify(report, null, 1)); await browser.close();
