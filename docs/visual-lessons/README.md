# Visual lessons

Six lessons on the Roadmap that a learner can pause, change and break. They live only on the Roadmap. The Archive and its games do not know about them.

| Lesson | What the learner really looks at | Challenge |
|---|---|---|
| Values, references and memory | Their own Kotlin, run by the interpreter of the site | Repair a function that changes its input |
| Big O and growth | Five algorithms that run and count their steps | Turn O(n) into O(1); the work is measured |
| Merge sort | A Kotlin merge sort that runs, with four ways to compare | Finish a merge |
| SQL joins | A model of the pairing; one button runs the query in PostgreSQL | Write a query, checked by PostgreSQL |
| Paying once: idempotency | A deterministic model, labelled as a model | Charge each key once, in Kotlin |
| How a browser trusts a certificate | Real ECDSA keys and signatures; simplified certificates | Reproduce three support calls |

Every lesson says **Really runs** or **Model** at the top.

- [reference-study.md](reference-study.md): the five reference sites, what we saw, and the choice of technology
- [decisions.md](decisions.md): the decisions and why
- [coverage.md](coverage.md): every module of the Roadmap, what it shows today and what comes next

## The files

| File in `hosted/public` | Job |
|---|---|
| `visuals.js` | Loaded with the page. The list of lessons, their topics, and the learner's records |
| `see.js` | The player: drawing, clock, controls, checks. Knows no subject |
| `see-core.js` | The rules without a page: playhead, inputs, progress, and the check of a lesson file |
| `see-draw.js` | Plates, words, wires and marks |
| `see-<lesson>.js` | One lesson: its words, its model and its drawing |
| `see.css` | Styles, only with tokens |

Only `visuals.js` loads at the start. The player, one lesson and the styles load when a lesson opens.

## Add a lesson

1. Write `see-<id>.js` with the shape described at the top of `see-core.js`.
   - `build(inputs)` returns the frames. Each frame is complete: it never depends on the one before. That is why the timeline can jump anywhere.
   - `draw(frame, {narrow, t, prev})` returns pieces with an `id`, a place and SVG. A piece that keeps its `id` moves; a new one appears.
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

- `tests/visuals.cjs`: 17,576 drawings; 60 random sorts against the sort of the language; 60 payment stories; 7 kinds of damaged certificate; 40 random joins that PostgreSQL answered with the same rows.
- In Chromium, at 1440, 820 and 375 pixels, in both languages and themes: no sideways scroll and no label outside its box. All six lessons were solved from start to end.
- Pause stops a move halfway. Going back gives exactly the same drawing. Play waits while the drawing is off the screen.
- With the processor slowed four times and a phone screen: 59 to 61 frames per second in three lessons, no long task while playing, 0.1 to 0.3 seconds to open. Files came from the same computer, so this does not include the network.
- After 40 more openings, the number of page nodes and listeners did not change.
- Pictures: `tests/visual/see-*.png`.

Not checked: Firefox, Safari, a real phone, a real screen reader, and the public site.
