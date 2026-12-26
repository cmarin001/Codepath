# Visual lessons

Eight lessons on the Roadmap with living diagrams: solid pieces that jump, carry signals and change shape, and that the learner can drag, press and break. They live only on the Roadmap. The Archive and its games do not know about them.

| Lesson | What the learner really looks at | What the hands do | Challenge |
|---|---|---|---|
| Values, references and memory | Their own Kotlin, run by the interpreter of the site | Press a name: share the array or own a copy | Repair a function that changes its input |
| Big O and growth | Five algorithms that run and count their steps | Press the pile to double the data | Turn O(n) into O(1); the work is measured |
| Merge sort | A Kotlin merge sort that runs, with four ways to compare | Drag a block to reorder, press it to make it bigger | Finish a merge |
| Search trees | Insert, find and walk, run on the learner's numbers | Drag or press a number: the tree takes a new shape | Finish a search over three arrays |
| The cheapest route | Dijkstra and breadth first, run on the learner's map | Raise tolls, move the traveller, choose the end | Set the tolls for three requests |
| SQL joins | A model of the pairing; one button runs the query in PostgreSQL | Drag an order onto a customer | Write a query, checked by PostgreSQL |
| Paying once: idempotency | A deterministic model, labelled as a model | Cut the cable, stop the service, tap twice, change the protection | Charge each key once, in Kotlin |
| How a browser trusts a certificate | Real ECDSA keys and signatures; simplified certificates | Press a certificate, the server or a check to break it | Reproduce three support calls |

Every lesson says **Really runs** or **Model** at the top.

- [reference-study.md](reference-study.md): the six reference sites, what we saw, and the choice of technology
- [decisions.md](decisions.md): the decisions and why
- [coverage.md](coverage.md): every module of the Roadmap, what it shows today and what comes next

## The files

| File in `hosted/public` | Job |
|---|---|
| `visuals.js` | Loaded with the page. The list of lessons, their topics, and the learner's records |
| `see.js` | The player: drawing, clock, controls, checks. Knows no subject |
| `see-core.js` | The rules without a page: playhead, inputs, progress, and the check of a lesson file |
| `see-draw.js` | Solid blocks with a shadow, words, wires with signals, marks and small icons |
| `see-<lesson>.js` | One lesson: its words, its model and its drawing |
| `see.css` | Styles, only with tokens |

Only `visuals.js` loads at the start. The player, one lesson and the styles load when a lesson opens.

## Add a lesson

1. Write `see-<id>.js` with the shape described at the top of `see-core.js`.
   - `build(inputs)` returns the frames. Each frame is complete: it never depends on the one before. That is why the timeline can jump anywhere.
   - `draw(frame, {narrow, t, prev, hands})` returns pieces with an `id`, a place and SVG. A piece that keeps its `id` jumps to its new place and changes shape on the way; a new one drops in.
   - Mark the pieces that matter now with `live`. Use `from` and `ms` for a message that travels, and `lost` for one that never arrives.
   - `hands` says what a press or a drop changes: `tap(id, inputs, frame)` and `drop(id, overId, inputs, frame)` return new inputs. The player runs the lesson again with them. The form keeps the same power for the keyboard, so every hand must have its control.
   - Do not read the page, the clock or random numbers inside `build` or `draw`. (Certificates use new random keys in each visit. Their frames are the same in every other way.)
2. Add one line to `visuals.js` with its topics. The names must exist on the Roadmap.
3. Add the file to `lazy` in `scripts/build.mjs` and in `tests/server.cjs`.
4. Add it to `tests/visuals.cjs`: what the model must get right, and a solution for the challenge. Copy the file to `hosted/tests`.
5. Run `npm run sync:site`, `node scripts/traceability.mjs`, `npm run verify` and `npm run visual -- --write`.

`flaws()` in `see-core.js` refuses a lesson with a missing language, phase, hint or source.

## When a lesson counts

The learner answers the prediction and solves the challenge. Watching is not evidence. After that, the normal recall schedule of the journey asks again. The record lives in `codepath-journey-v1`, under `visuals`, so it already travels with the account.

A visual lesson never becomes a required unit of a module. A module that somebody finished stays finished.

## Checked on 25 December 2026

- `tests/visuals.cjs`: 21,412 drawings; every press and every drop on the first steps of each experiment gives data that the form accepts and the program can run; 60 random sorts against the sort of the language; 60 trees; 60 maps against every possible route; 60 payment stories; 7 kinds of damaged certificate; 40 random joins that PostgreSQL answered with the same rows.
- In Chromium, in both languages and themes: the experiments of the first six lessons at 1440, 820 and 375 pixels, and the two new lessons at 1440 and 375. No sideways scroll. The smallest letter in a drawing is about 13 pixels.
- Drag with a mouse (sort, joins, tree, map) and with a finger (sort), press on six lessons, and Enter from the keyboard (sort).
- Pause holds every movement, also the small ones that repeat. With reduced motion nothing moves.
- With the processor slowed four times: 60 frames per second in three lessons.
- Pictures: `tests/visual/see-*.png`.

Not checked: Firefox, Safari, a real phone, a real screen reader, and the public site.
