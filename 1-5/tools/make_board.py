import json, html
d = json.load(open('1-5/out/board.json'))
esc = html.escape
src = {k: open(p).read() for k, p in [('stage', 'lib/stage.js'), ('ink', 'lib/ink.js'), ('props', 'lib/props.js'), ('medieval', 'lib/props_medieval.js'), ('tunes', 'lib/tunes.js'), ('tunesm', 'lib/tunes_medieval.js'), ('court', '1-5/lib/props_court.js'),
  ('s1', '1-5/scenes/s1.js'), ('m1', 'scenes/m1.js'), ('m2', 'scenes/m2.js'), ('s4', '1-5/scenes/s4.js'), ('s5', '1-5/scenes/s5.js')]}
REUSED = {'m1': 'Reused unchanged from medieval.johnshawler.com (chapter 1 there): same scene, check and video.', 'm2': 'Reused unchanged from medieval.johnshawler.com (chapter 2 there): same scene, check and video.'}
for k, v in src.items(): assert '</script' not in v, k
total_pts = sum(m['quiz']['points'] for m in d); total_t = sum(m['play'] for m in d); n_stills = sum(len(m['stills']) for m in d)

def panel(m, i, b, img):
    texts = ''.join(f'<span class="say">{esc(t)}</span>' for t in b['text'])
    return f'''<article class="panel">
  <img data-style="{m['id']}" data-i="{i}" src="{img}" alt="Still of beat {i + 1}: {esc(b['moves'][:110])}" width="960" height="540">
  <div class="pbody">
    <p class="when"><b>Beat {i + 1}</b><span>{b['t0']:.1f}–{b['t1']:.1f} s</span></p>
    <p class="says"><i>On screen</i>{texts}</p>
    <dl><dt>Moves</dt><dd>{esc(b['moves'])}</dd><dt>Camera</dt><dd>{esc(b['camera'])}</dd><dt>Sound</dt><dd>{esc(b['sound'])}</dd></dl>
  </div>
</article>'''

def check(m, img):
    q = m['quiz']; i = len(m['beats'])
    return f'''<article class="panel check">
  <div class="shot"><img data-style="{m['id']}" data-i="{i}" src="{img}" alt="The table as it stands for the graded check" width="960" height="540"><p class="prompt">{esc(q['prompt'])}</p></div>
  <div class="pbody">
    <p class="when"><b>Graded check</b><span>{q['points']} points</span></p>
    <p class="says"><i>After the animation</i><span class="say">{esc(q['prompt'])}</span></p>
    <dl><dt>How</dt><dd>{esc(q['how'])}</dd><dt>Camera</dt><dd>Holds on this framing; the scene is live 3D, so taps land on the objects themselves.</dd><dt>Sound</dt><dd>A ding and the object’s own sound for a right answer, a low buzz for a wrong one.</dd></dl>
  </div>
</article>'''

sections = ''
for k, m in enumerate(d):
    panels = ''.join(panel(m, i, b, m['stills'][i]) for i, b in enumerate(m['beats'])) + check(m, m['stills'][-1])
    sections += f'''<section class="exp" id="experience-{k + 1}">
  <header class="exphead">
    <span class="num">{k + 1}</span>
    <div><h2>{esc(m['title'])}</h2>
    <p class="meta"><span>{esc(m['slides'])}</span><span>{m['play']:.1f} s, {len(m['beats'])} beats</span><span>{m['quiz']['points']} points</span></p>
    <p class="asks">{'Answers the deck’s question' if m['id'] in ('m1', 'm2', 's4') else 'The idea it checks'}: “{esc(m['question'])}”</p>{('<p class="reused">' + esc(REUSED[m['id']]) + '</p>') if m['id'] in REUSED else ''}</div>
  </header>
  <div class="grid">{panels}</div>
</section>'''

rows = ''.join(f"<tr><td>{k + 1}</td><td>{esc(m['title'])}</td><td>{esc(m['slides'])}</td><td class='r'>{m['play']:.1f} s</td><td class='r'>{m['quiz']['points']}</td></tr>" for k, m in enumerate(d))

ASSUME = [
  ('Scope', 'Slides 1 to 5 only, one chapter per slide, as agreed. Chapters 2 and 3 (slides 2 and 3) are the existing "About 900 years" and "Two worlds: church and court", reused as they stand. Chapters 1, 4 and 5 are new. Slide 4 gets a new chant-only chapter, because the old "One melody, then many" also covers slide 6 (polyphony).'),
  ('Other slides', 'Slides 6 to 14 are not taught here. A few of their words appear only as captions or wrong options in the checks: slide 3 gives the chapter 1 captions "music for everyday life" and (slide 4) "sung at daily prayer by monks and nuns"; slide 6 gives the two wrong reasons in chapter 4; Paris and German lands (slides 2 and 7) are wrong places in chapter 1; the four instruments in chapter 1 are drawn from slides 9 and 10 but not named on screen.'),
  ('Wording', 'Captions shortened or joined from the slides. Chapter 1: "music of the Middle Ages" (subtitle), "the instruments of the Middle Ages" (subtitle), "Cantigas de Santa Maria, Spain, c. 1280" under the word COURT MUSICIANS (picture caption). Chapter 4: "named for Pope Gregory I (pope 590\u2013604)" and "a dove sang the chants into his ear" under the word LEGEND. Chapter 5: "lines and spaces fixed each exact pitch", "a brand-new chant, without hearing it first", "Guido of Arezzo, Italian monk and music teacher" (title and note joined, his dates dropped), and "c. 1025" from "AFTER c. 1025".'),
  ('Counts', 'Chapter 1 shows one monk, one troubadour with a lute, and four more instruments (harp, vielle, shawm, nakers); no title gives a number. Chapter 4 shows four singers, two monks and two nuns, as the slide says "monks and nuns". Chapter 5 shows six notes with six names, four lines, then a fifth.'),
  ('Accuracy', 'Chapter 4 draws the chant as square notes with no staff lines on purpose: the lines arrive with Guido in chapter 5. The curly signs in chapter 5 are generic hooks, not copied from a manuscript. Ut to la is sung as C to A, the usual reading of Guido\u2019s syllables; the slide gives no pitches. Chapter 5 makes Guido himself the teacher in the "before" beat; the slide says only that he was a music teacher. The dove perches on a staff beside Gregory rather than on his shoulder, so it stays clear of his face. The king in chapter 1 is not named.'),
  ('Scoring', f'{total_pts} points in all: 5, 7, 6, 5 and 6. Chapters 1 and 5 have no question on the review slide, so their checks are my proposal. Students can retry; the card shows the attempt number.'),
  ('Build', f'One self-contained page with these five chapters and its own score card (kept apart from the other medieval set), one MP4 per new chapter. Chapters 2 and 3 reuse the existing MP4s. Sound is written but nobody has listened to it yet.'),
  ('Publishing', 'Proposed: a folder 1-5/ in johnshawler/medieval, served at johnshawler.com/medieval/1-5/ by a new Worker, medieval-1-5, on two routes (johnshawler.com/medieval/1-5 and /medieval/1-5/*). It fetches from the repository\u2019s main branch, as medieval.johnshawler.com does. Nothing else on johnshawler.com changes, and medieval.johnshawler.com stays as it is.'),
]
assume = ''.join(f'<li><b>{esc(a)}</b><span>{esc(b)}</span></li>' for a, b in ASSUME)

parts = ''.join(f'<script>(window.__parts = window.__parts || []).push(function () {{\n{v}\n}});</script>\n' for v in src.values())

page = f'''<meta charset="utf-8">
<title>Medieval Slides 1–5 Storyboard</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Caveat:wght@700&family=Work+Sans:wght@400;500;600&display=swap">
<style>
/* layout: a printed storyboard sheet. One column of five strips; each strip is a row of inked panels with notes under them. */
:root {{ color-scheme: light; --paper: #f7ecd6; --card: #fffaf0; --ink: #1c1622; --soft: #5a5266; --rule: #1c162233; --teal: #1c7376; --persimmon: #c9402a; --mustard: #f6b63c; --navy: #3b4568;
  --display: "Anton", "Impact", "Arial Narrow", sans-serif; --hand: "Caveat", "Segoe Print", cursive; --body: "Work Sans", system-ui, -apple-system, "Segoe UI", sans-serif; }}
* {{ box-sizing: border-box; }}
body {{ margin: 0; background: var(--paper); color: var(--ink); font: 15px/1.5 var(--body); padding-block: 28px 64px; padding-left: max(16px, env(safe-area-inset-left, 0px)); padding-right: max(16px, env(safe-area-inset-right, 0px)); }}
.wrap {{ max-width: 1500px; margin: 0 auto; display: flex; flex-direction: column; gap: 40px; }}
h1, h2, h3 {{ font-family: var(--display); font-weight: 400; letter-spacing: .01em; margin: 0; text-wrap: balance; line-height: 1.05; }}
p {{ margin: 0; }}
.top {{ display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); gap: 32px; align-items: end; border-bottom: 3px solid var(--ink); padding-bottom: 24px; }}
.eyebrow {{ font-size: 12px; font-weight: 600; letter-spacing: .14em; text-transform: uppercase; color: var(--persimmon); margin-bottom: 10px; }}
h1 {{ font-size: clamp(34px, 5.2vw, 64px); text-transform: uppercase; }}
.lede {{ margin-top: 14px; max-width: 62ch; color: var(--soft); font-size: 16px; }}
table {{ border-collapse: collapse; width: 100%; font-variant-numeric: tabular-nums; font-size: 14px; }}
th {{ text-align: left; font-size: 11px; letter-spacing: .1em; text-transform: uppercase; color: var(--soft); font-weight: 600; padding: 0 8px 6px 0; }}
td {{ padding: 7px 8px 7px 0; border-top: 1px solid var(--rule); vertical-align: top; }}
td.r, th.r {{ text-align: right; padding-right: 0; }}
tfoot td {{ border-top: 2px solid var(--ink); font-weight: 600; }}
.exp {{ display: flex; flex-direction: column; gap: 16px; }}
.exphead {{ display: flex; gap: 16px; align-items: flex-start; }}
.num {{ font: 400 44px/1 var(--display); background: var(--mustard); border: 3px solid var(--ink); border-radius: 50%; width: 64px; height: 64px; display: grid; place-items: center; flex: none; box-shadow: 4px 4px 0 var(--ink); }}
h2 {{ font-size: clamp(26px, 3.2vw, 38px); text-transform: uppercase; }}
.meta {{ display: flex; flex-wrap: wrap; gap: 4px 16px; font-size: 13px; font-weight: 600; color: var(--teal); margin-top: 6px; }}
.asks {{ color: var(--soft); margin-top: 2px; }}
.reused {{ display: inline-block; margin-top: 6px; font-size: 12.5px; font-weight: 600; color: var(--navy); background: #3b456814; border: 1.5px solid var(--navy); border-radius: 3px; padding: 2px 8px; }}
.grid {{ display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr)); gap: 18px; }}
.panel {{ background: var(--card); border: 2px solid var(--ink); border-radius: 6px; overflow: hidden; display: flex; flex-direction: column; min-width: 0; }}
.panel img {{ display: block; width: 100%; height: auto; aspect-ratio: 16 / 9; background: #2a9d94; border-bottom: 2px solid var(--ink); }}
.shot {{ position: relative; }}
.prompt {{ position: absolute; left: 6%; right: 6%; bottom: 9%; background: var(--paper); border: 2px solid var(--ink); box-shadow: 3px 3px 0 var(--ink); font: 700 clamp(15px, 1.5vw, 19px)/1.15 var(--hand); padding: 5px 10px; text-align: center; }}
.pbody {{ padding: 12px 14px 14px; display: flex; flex-direction: column; gap: 9px; }}
.when {{ display: flex; justify-content: space-between; align-items: baseline; gap: 8px; }}
.when b {{ font: 400 19px/1 var(--display); text-transform: uppercase; letter-spacing: .03em; }}
.when span {{ font-size: 13px; font-weight: 600; color: var(--teal); font-variant-numeric: tabular-nums; }}
.says {{ display: flex; flex-wrap: wrap; gap: 5px 6px; align-items: center; }}
.says i {{ font-style: normal; font-size: 10.5px; letter-spacing: .1em; text-transform: uppercase; color: var(--soft); font-weight: 600; width: 100%; }}
.say {{ font: 700 19px/1.1 var(--hand); background: var(--paper); border: 1.5px solid var(--ink); padding: 2px 8px 3px; }}
dl {{ margin: 0; display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 6px 10px; font-size: 13.5px; line-height: 1.42; }}
dt {{ font-size: 10.5px; letter-spacing: .1em; text-transform: uppercase; color: var(--soft); font-weight: 600; padding-top: 3px; }}
dd {{ margin: 0; }}
.check {{ border-color: var(--persimmon); box-shadow: 4px 4px 0 var(--persimmon); }}
.check .when b {{ color: var(--persimmon); }}
.notes {{ border-top: 3px solid var(--ink); padding-top: 22px; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 32px 40px; }}
.notes h3 {{ font-size: 24px; text-transform: uppercase; margin-bottom: 12px; }}
.notes ul, .notes ol {{ margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 10px; }}
.notes li {{ display: grid; grid-template-columns: 76px minmax(0, 1fr); gap: 12px; }}
.notes li b {{ font-size: 11px; letter-spacing: .1em; text-transform: uppercase; color: var(--teal); padding-top: 3px; }}
.notes ol {{ counter-reset: q; }}
.notes ol li {{ grid-template-columns: 30px minmax(0, 1fr); counter-increment: q; }}
.notes ol li::before {{ content: counter(q); font: 400 22px/1 var(--display); color: var(--persimmon); }}
.live {{ display: flex; flex-wrap: wrap; gap: 10px 14px; align-items: center; margin-top: 14px; }}
button {{ font: 600 14px/1 var(--body); color: var(--ink); background: var(--mustard); border: 2px solid var(--ink); border-radius: 4px; padding: 10px 14px; box-shadow: 3px 3px 0 var(--ink); cursor: pointer; }}
button:active {{ transform: translate(2px, 2px); box-shadow: 1px 1px 0 var(--ink); }}
button:focus-visible {{ outline: 3px solid var(--teal); outline-offset: 2px; }}
button[disabled] {{ opacity: .55; cursor: default; }}
#status {{ font-size: 13px; color: var(--soft); }}
@media (max-width: 860px) {{ .top, .notes {{ grid-template-columns: minmax(0, 1fr); }} }}
</style>
<div class="wrap">
  <header class="top">
    <div>
      <p class="eyebrow">Storyboard for your OK · stills only, no motion or sound yet</p>
      <h1>Medieval music, slides 1 to 5, in five graded experiences</h1>
      <p class="lede">Built from slides 1 to 5 of Music of the Medieval Period. Each experience is a short Ink and Toon animation, followed by a check the student answers by tapping the objects in the scene. Every panel below is that beat’s key frame, rendered from the real scene code with the STAGE kit at 16 samples.</p>
      <div class="live"><button id="rerender" type="button">Render the {n_stills} stills live in this browser</button><span id="status">Shown now: the same frames, rendered ahead of time.</span></div>
    </div>
    <table>
      <thead><tr><th>#</th><th>Experience</th><th>From</th><th class="r">Runs</th><th class="r">Points</th></tr></thead>
      <tbody>{rows}</tbody>
      <tfoot><tr><td></td><td>Five chapters, one file</td><td></td><td class="r">{total_t:.0f} s</td><td class="r">{total_pts}</td></tr></tfoot>
    </table>
  </header>
  {sections}
  <section class="notes">
    <div><h3>What I assumed</h3><ul>{assume}</ul></div>
    <div><h3>Four things to decide</h3><ol>
      <li><span><b style="display:block;font-size:14px;letter-spacing:0;text-transform:none;color:inherit">Are the checks for chapters 1 and 5 right?</b>Chapter 1 is a warm-up: match three words from the title slide, then when and where the court painting was made. Chapter 5 asks for four of Guido\u2019s note names on the staff, then two choices. Both are my proposal, as the review slide has no question for slides 1 or 5.</span></li>
      <li><span><b style="display:block;font-size:14px;letter-spacing:0;text-transform:none;color:inherit">Guido as the teacher?</b>Chapter 5 tells it as one story: Guido teaches by ear, sees the problem, draws the lines. If you would rather keep the "before" teacher anonymous, I will give Guido his own entrance in beat 3.</span></li>
      <li><span><b style="display:block;font-size:14px;letter-spacing:0;text-transform:none;color:inherit">Publishing as proposed?</b>johnshawler.com/medieval/1-5/ (with or without the final slash). Should johnshawler.com/medieval on its own stay a 404, or redirect to medieval.johnshawler.com? I will not push or deploy until you say.</span></li>
      <li><span><b style="display:block;font-size:14px;letter-spacing:0;text-transform:none;color:inherit">Any beat, caption or object to change?</b>Name the chapter and beat number. On your OK I build the motion, sound and checks as boarded here, test the player, and render the MP4s.</span></li>
    </ol></div>
  </section>
</div>
<script type="importmap">{{ "imports": {{ "three": "https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js" }} }}</script>
{parts}<script type="module">
// Live render: the same block-out scenes, drawn one after another on one canvas with S.seek(time) at 16 samples and copied into the panels.
const btn = document.getElementById('rerender'), status = document.getElementById('status');
btn.addEventListener('click', async () => {{
  btn.disabled = true; status.textContent = 'Loading three.js…';
  try {{
    const THREE = await import('three'); window.THREE = THREE;
    if (!window.K) for (const part of window.__parts) part();
    if (document.fonts) await Promise.all(['260px "Anton"', '700 150px "Caveat"'].map((f) => document.fonts.load(f).catch(() => null)));
    const small = document.createElement('canvas'); small.width = 960; small.height = 540; const ctx = small.getContext('2d'); let done = 0;
    for (const style of STYLES) {{
      const cv = document.createElement('canvas'); cv.width = 1920; cv.height = 1080;
      const S = await K.run(cv, style, {{ samples: 16 }}), times = [...style.beats.map((b) => b.key), style.quiz.key];
      for (let i = 0; i < times.length; i++) {{
        S.pose = i === times.length - 1 && style.check[0].pose ? style.check[0].pose : 0; S.seek(times[i]); ctx.drawImage(cv, 0, 0, 960, 540);
        const img = document.querySelector('img[data-style="' + style.id + '"][data-i="' + i + '"]'); if (img) img.src = small.toDataURL('image/jpeg', 0.86);
        status.textContent = 'Rendered ' + (++done) + ' of {n_stills} stills live…'; await new Promise((r) => requestAnimationFrame(r));
      }}
      S.renderer.dispose(); S.renderer.forceContextLoss();
    }}
    status.textContent = 'All {n_stills} stills rendered live in this browser.';
  }} catch (e) {{ status.textContent = 'Live render did not run here (' + (e && e.message ? e.message : e) + '). The stills shown were rendered ahead of time from the same code.'; btn.disabled = false; }}
}});
</script>
'''
open('1-5/storyboard.html', 'w').write(page)
print(len(page) / 1e6, 'MB')
