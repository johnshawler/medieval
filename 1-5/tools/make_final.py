# builds 1-5/index.html (the whole slides 1-5 set in one page) and 1-5/out/local.html (a test copy on the local three.js)
# run from the repository root
files = ['lib/stage.js', 'lib/sound.js', 'lib/ink.js', 'lib/props.js', 'lib/props_medieval.js', 'lib/tunes.js', 'lib/tunes_medieval.js', '1-5/lib/props_court.js',
         '1-5/scenes/s1.js', 'scenes/m1.js', 'scenes/m2.js', '1-5/scenes/s4.js', '1-5/scenes/s5.js']   # chapter order
parts = ''
for f in files:
    v = open(f).read(); assert '</script' not in v, f
    parts += f'<script>(window.__parts = window.__parts || []).push(function () {{\n{v}\n}});</script>\n'
page = open('1-5/src/app.html').read().replace('<!--PARTS-->', parts)
HEAD = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><style>body{margin:0;font:14px system-ui}img{max-width:100%}[hidden]{display:none!important}</style></head><body>'
local = page.replace('https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js', '../../lib/three.module.js')
open('1-5/out/local.html', 'w').write(HEAD + local + '</body></html>\n')
open('1-5/index.html', 'w').write(HEAD + page + '</body></html>\n')
print(len(page) / 1e3, 'KB')
