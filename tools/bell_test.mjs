// plays bell/out/test-6-8.html (a copy of bell/6-8/index.html that exposes the stage) the way a student would:
// taps 3D objects for some answers and buttons for others, gets one wrong per game, reloads before the last question,
// opens the score card and copies the results; then checks the page at phone width.
import { createRequire } from 'module'; import { execSync } from 'child_process'; import fs from 'fs';
const { chromium } = createRequire(execSync('npm root -g').toString().trim() + '/')('playwright');
const URL = 'http://localhost:8766/bell/out/test-6-8.html', SHOT = 'bell/out/test_', wait = (ms) => new Promise((r) => setTimeout(r, ms));
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const ctx = await b.newContext({ viewport: { width: 1280, height: 800 }, permissions: ['clipboard-read', 'clipboard-write'] });
const p = await ctx.newPage(), errs = [], log = [];
p.on('pageerror', (e) => errs.push(String(e).slice(0, 300))); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 300)); });
const ready = async (text) => { await p.waitForFunction((t) => { const tr = document.getElementById('tray'), cap = document.getElementById('cap'); return tr && (cap.textContent + tr.textContent).includes(t) && tr.querySelector('[data-v]:not([aria-pressed="true"]),[data-t],#ty') && !tr.querySelector('[aria-pressed="true"][data-v]'); }, text, { timeout: 90000 }); await wait(3200); };   // the question is in the caption, the answers in the tray   // let the camera settle on the stop
const tap = async (stop, id) => {
  const at = await p.evaluate(([stop, id]) => { const o = window.__world.picks.find((h) => h.userData.pick.stop === stop && h.userData.pick.id === id); const v = new THREE.Vector3(); o.getWorldPosition(v); v.project(window.__S.camera); return [v.x, v.y]; }, [stop, id]);
  const r = await p.locator('#cv').boundingBox(); await p.mouse.click(r.x + (at[0] * 0.5 + 0.5) * r.width, r.y + (-at[1] * 0.5 + 0.5) * r.height); log.push('tapped ' + id);
};
const btn = (v) => p.click(`#tray [data-v="${v}"]`), typ = async (w) => { await p.fill('#ty', w); await p.click('#sub'); }, fb = async () => { await wait(700); const t = (await p.textContent('#fb')).replace(/\s+/g, ' ').trim(); log.push('  → ' + t.slice(0, 110)); };
await p.goto(URL); await p.waitForSelector('#nm', { timeout: 120000 }); await p.fill('#nm', 'Test S.'); await p.click('#go');
// stop 1, slide 6
await ready('one line for everyone'); await p.screenshot({ path: SHOT + 's6_start.png' }); await btn('poly'); await fb();           // wrong on purpose
await ready('second voice travels'); await btn('org'); await fb();
await ready('different melodies'); await typ('polyfony'); await fb();                                                                // one letter off: should count
await wait(3000); await p.screenshot({ path: SHOT + 's6_done.png' });
// stop 2, slide 7
await ready('trouvères'); await tap(1, 'land:nf'); await fb();
await ready('Minnesingers'); await typ('French'); await fb();                                                                          // wrong on purpose
await ready('Pick the 3'); await tap(1, 'thing:story'); await wait(400); await tap(1, 'thing:juggle'); await wait(400); await p.click('#tray [data-t="dance"]'); await wait(300); await p.click('#sub'); await fb();
await wait(4500); await p.screenshot({ path: SHOT + 's7_done.png' });
// stop 3, slide 8
await ready('repeated sections'); await tap(2, 'stall:est'); await fb();
await ready('acted out in church'); await tap(2, 'stall:mass'); await fb();                                                            // wrong on purpose
await ready('is French for');
// reload in the middle: the page must welcome the student back and continue at this question
await p.reload(); await p.waitForSelector('#go', { timeout: 120000 }); const welcome = (await p.textContent('#titleSheet')).replace(/\s+/g, ' '); log.push('after reload: ' + welcome.slice(0, 120)); await p.click('#go');
await ready('is French for'); await typ('word'); await fb();
await wait(3000); await p.screenshot({ path: SHOT + 's8_done.png' });
// the finale and the score card
await p.waitForSelector('#card:not([hidden])', { timeout: 60000 }); await wait(800);
const card = (await p.textContent('#cardSheet')).replace(/\s+/g, ' '); await p.screenshot({ path: SHOT + 'card.png' });
await p.click('#copy'); await wait(500); const out = await p.inputValue('#out'); let clip = ''; try { clip = await p.evaluate(() => navigator.clipboard.readText()); } catch (e) { clip = '(clipboard not readable: ' + e.message + ')'; }
// phone width
const ph = await b.newPage({ viewport: { width: 375, height: 812 } }); await ph.goto(URL); await ph.waitForSelector('#nm', { timeout: 120000 }); await ph.fill('#nm', 'Phone T.'); await ph.click('#go');
await ph.waitForFunction(() => document.querySelector('#tray [data-v]'), null, { timeout: 90000 }); await wait(3200);
const phone = await ph.evaluate(() => { const c = document.getElementById('cv').getBoundingClientRect(), t = document.getElementById('tray').getBoundingClientRect(); return { scrollW: document.documentElement.scrollWidth, innerW: innerWidth, canvasBottom: Math.round(c.bottom), trayTop: Math.round(t.top) }; });
await ph.screenshot({ path: SHOT + 'phone.png', fullPage: true });
console.log(log.join('\n')); console.log('CARD:', card.slice(0, 700)); console.log('COPIED TEXT:\n' + out); console.log('CLIPBOARD matches:', clip === out, clip.slice(0, 60)); console.log('PHONE:', JSON.stringify(phone)); console.log('ERRORS:', JSON.stringify(errs));
await b.close();
