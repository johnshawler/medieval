# Bell ringers for Music of the Medieval Period

One small Tiny Diorama game per slide (`games/slide-NN.js`), compiled into a day's bell ringer from the slides the
class covered. Built from the kit in [johnshawler/50s](https://github.com/johnshawler/50s) and its
`BELLRINGER_BRIEF.md`.

| Bell ringer | Live at | Games |
|---|---|---|
| Slides 6–8 | https://johnshawler.com/medieval/6-8/ | 6 Stack the Voices · 7 Minstrel's Road · 8 Genre Fair |
| Slide 9 | https://johnshawler.com/medieval/9/ | 9 The String Maker |
| All slides (1–10), called a **practice test** | https://johnshawler.com/medieval/1-10/ | 2 The Long Road · 3 Church or Court · 4 The Chant Cloister · 5 Guido’s Lines · 6–9 as above · 10 Loud or Soft |

## Daily use

From the repository root:

```bash
python3 tools/make_bell.py 9-11
```

That writes `bell/9-11/index.html` (slides without a game are skipped and reported). Test it, commit, push to `main`;
the Worker below serves it at `https://johnshawler.com/medieval/9-11/` within about five minutes. No Cloudflare change
is needed for a new bell ringer.

## What differs from the 1950s kit

- **Medieval dressing** in this copy of `bell/world.js`: a round stone keep with a banner in the middle of town (the
  hub words from `deck.json` on the gold band round it) instead of a giant 45, and a horse-drawn covered wagon instead
  of the 1950s car. The player says "Set off", plays hoofbeats for the drive, and has no record crackle.
- Progress is saved under `medieval-bell-<slides>` keys.
- `bell/player.html` carries the 1950s sound fix (johnshawler/50s 352cc8d): sounds are placed on the audio clock, the room
  tone is kept only a few seconds ahead, a tap wakes a paused audio context, a silent media element keeps sound on
  with an iPhone or iPad on silent, and the score card fits one screen with the `turnIn` line from `deck.json`.
- `bell/board.html` takes the hub label from `deck.json`.
- `kinds` in `deck.json` renames one set: `"1-10": "Practice test"` makes that page say “Practice test” instead of
  “Bell ringer” (title, header, start screen and copied results). Its address does not change.
- Every question shows in one card in the upper-left corner of the picture: the prompt, the clue and the answer
  buttons together (the rule is in `BELLRINGER_BRIEF.md`).

## Tools

- `tools/bell_board.mjs 6-8` renders the storyboard stills to `bell/out/` (needs a web server on port 8766).
- `tools/bell_smoke.mjs 6-8` loads a compiled bell ringer and reports errors.
- `tools/bell_test.mjs` plays the 6–8 bell ringer end to end (taps, buttons, wrong answers, reload, score card,
  copy, phone width) against `bell/out/test-6-8.html`, a copy of the page that exposes its stage.

## How it is published

`bell/cloudflare/worker.js` is the Worker `medieval-bell` on the route `johnshawler.com/medieval/*`. It serves
`/medieval/<slides>/` from `bell/<slides>/index.html` on `main` and returns 404 for everything else. The more specific
routes `johnshawler.com/medieval/1-5` and `/medieval/1-5/*` stay with the Worker `medieval-1-5`.
