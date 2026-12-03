#!/usr/bin/env python3
"""Compile a bell ringer from the slide games.

    python3 tools/make_bell.py 1-7        slides 1 through 7
    python3 tools/make_bell.py 8-10
    python3 tools/make_bell.py 2,4,6      any list; ranges and lists can be mixed: 2-4,7

Writes bell/<slides>/index.html: one self-contained page with the kit, the world and the games for those slides
(slides without a game, such as title slides, are skipped and reported). Also rewrites bell/index.html, the list of
every compiled bell ringer. Run it from the repository root.
"""
import glob, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)


def parse(spec):
    out = []
    for part in spec.replace(' ', '').split(','):
        m = re.fullmatch(r'(\d+)(?:-(\d+))?', part)
        if not m:
            sys.exit(f'Could not read "{part}". Use a range like 1-7 or a list like 2,4,6.')
        a, b = int(m.group(1)), int(m.group(2) or m.group(1))
        out += list(range(min(a, b), max(a, b) + 1))
    return sorted(set(out))


def label(slides):
    if len(slides) > 1 and slides == list(range(slides[0], slides[-1] + 1)):
        return f'Slides {slides[0]}–{slides[-1]}'
    return ('Slide ' if len(slides) == 1 else 'Slides ') + ', '.join(map(str, slides))


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    spec = sys.argv[1]
    slides = parse(spec)
    deck = json.load(open('bell/deck.json'))
    games = {int(re.search(r'slide-(\d+)\.js$', p).group(1)): p for p in glob.glob('games/slide-*.js')}
    use = [n for n in slides if n in games]
    skipped = [n for n in slides if n not in games]
    if not use:
        sys.exit(f'No games for {label(slides)}. Games exist for slides: {sorted(games)}')
    ident = re.sub(r'[^0-9,-]', '', spec).replace(',', '_')
    lab = label(slides)
    parts = ''
    for f in ['lib/stage.js', 'lib/sound.js', 'bell/world.js'] + [games[n] for n in use]:
        code = open(f, encoding='utf-8').read()
        assert '</script' not in code, f
        parts += f'<script>(window.__parts = window.__parts || []).push(function () {{\n{code}\n}});</script>\n'
    kind = deck.get('kinds', {}).get(ident, 'Bell ringer')   # what the page calls itself, e.g. "Practice test"
    config = {'id': ident, 'kind': kind, 'deck': deck['deck'], 'name': deck.get('name', 'Bell ringer'), 'hub': deck.get('hub'), 'turnIn': deck.get('turnIn'), 'label': lab, 'slides': use}
    page = open('bell/player.html', encoding='utf-8').read()
    page = page.replace('<!--TITLE-->', f'{kind} · {lab}')
    page = page.replace('<!--HEADING-->', f'{deck["deck"]}<small>{kind} · {lab}</small>')
    page = re.sub(r'/\*CONFIG\*/.*?/\*END\*/', lambda m: json.dumps(config), page, count=1, flags=re.S)
    page = page.replace('<!--PARTS-->', parts)
    os.makedirs(f'bell/{ident}', exist_ok=True)
    open(f'bell/{ident}/index.html', 'w', encoding='utf-8').write(page)

    # questions per game, read from the game files (each question has an id: 'qN' line)
    count = sum(len(re.findall(r"\bid: 'q\d+'", open(games[n], encoding='utf-8').read())) for n in use)
    why = deck.get('noGame', {})
    print(f'bell/{ident}/index.html  {lab}: {len(use)} games, {count} questions, {len(page) // 1000} KB')
    for n in skipped:
        print(f'  slide {n}: no game ({why.get(str(n), "no games/slide-%02d.js yet" % n)})')

    # the list of every compiled bell ringer
    rows = []
    for d in sorted(glob.glob('bell/*/index.html'), key=lambda p: [int(x) for x in re.findall(r'\d+', p)]):
        name = d.split('/')[1]
        k = deck.get('kinds', {}).get(name)
        rows.append(f'<li><a href="{name}/">{name.replace("_", ", ")}</a>{" (" + k.lower() + ")" if k else ""}</li>')
    open('bell/index.html', 'w', encoding='utf-8').write(
        '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
        f'<title>Bell ringers</title><style>body{{font:18px/1.5 system-ui,sans-serif;max-width:640px;margin:40px auto;padding:0 16px;background:#b4d2de;color:#272b36}}'
        'a{color:#2c5a73;font-weight:700}li{margin:6px 0}</style></head><body>'
        f'<h1>{deck["deck"]}: bell ringers</h1><p>Each one is a Tiny Diorama game, one stop per slide, graded correct or incorrect.</p><ul>'
        + ''.join(rows) + '</ul></body></html>\n')


if __name__ == '__main__':
    main()
