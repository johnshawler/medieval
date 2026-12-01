# Medieval music, slides 1 to 5: five graded experiences

A second set built from the same deck as the main one in this repository, using only slides 1 to 5. Each chapter
is a short Ink and Toon animation followed by a check the student answers in the scene; a score card adds the
marks up out of 29. Scores are kept in the browser under their own key, apart from the main set.

Live at https://johnshawler.com/medieval/1-5/ (storyboard at `/medieval/1-5/storyboard.html`, videos under
`/medieval/1-5/video/`).

| # | Experience | From the deck | Check | Scene |
|---|---|---|---|---|
| 1 | Chants, troubadours, instruments | Slide 1 | match three words to the monk, the troubadour, the instruments; when and where the court painting was made (5 points) | `1-5/scenes/s1.js` |
| 2 | About 900 years | Slide 2 | as in the main set (7) | `scenes/m1.js`, reused |
| 3 | Two worlds: church and court | Slide 3 | as in the main set (6) | `scenes/m2.js`, reused |
| 4 | Gregorian chant: one melody | Slide 4 | monophonic or polyphonic, how you can tell, tap what you would not hear, what the rhythm follows (5) | `1-5/scenes/s4.js` |
| 5 | Guido makes music readable | Slide 5 | tap four of Guido's note names on the staff; two choices (6) | `1-5/scenes/s5.js` |

Chapters 2 and 3 are the same scenes and the same videos as chapters 1 and 2 of medieval.johnshawler.com; the
Worker serves those two videos from `video/` under this set's names.

## How it is put together

```
1-5/lib/props_court.js   the extra objects: the court arcade, throne, king, pope, dove, curly signs, marks
1-5/scenes/s1, s4, s5    the three new chapters
1-5/src/app.html         the player (a copy of src/app.html: its own title and storage key, and taps tested
                         against each object's own box, so a spread-out group does not cover its neighbours)
1-5/tools/               build, still, storyboard, motion, player-test and video scripts
1-5/cloudflare/worker.js the Worker "medieval-1-5"
```

It reuses everything in `lib/` unchanged. Run every command from the repository root, with three.js copied into
`lib/` and a web server on port 8766 (see the main README):

```bash
python3 1-5/tools/make_final.py
```

```bash
node 1-5/tools/render.mjs 4
```

## How it is published

`1-5/cloudflare/worker.js` is the Cloudflare Worker named `medieval-1-5`, on the routes
`johnshawler.com/medieval/1-5` and `johnshawler.com/medieval/1-5/*`. It serves `1-5/index.html`,
`1-5/storyboard.html` and the five videos straight from the `main` branch, with the same edge caching, ranges and
http-to-https redirect as the main Worker; `/medieval/1-5` without the final slash redirects to the folder. A push to
`main` publishes. Nothing else on johnshawler.com goes through this Worker.
