# Visual lessons

181 lessons on the Roadmap, under **See it working**: 8 long ones and 173 short ones.

- A **long lesson** has nine parts, a prediction and a challenge. It takes 15 minutes or more.
- A **short lesson** has two to five scenes and two questions: one about the idea, one that uses it in a new situation. It takes 3 to 6 minutes. Every scene has something to change or press, a sentence to remember, and each lesson starts from a picture of daily life. All are small models with fixed rules, and say so.

Together the short lessons cover all 227 lessons of the two reference courses ([topics.txt](topics.txt)), and seven groups of patterns for data structures.

## The long lessons

Eight lessons with living diagrams: solid pieces that jump, carry signals and change shape, and that the learner can drag, press and break. They live only on the Roadmap. The Archive and its games do not know about them.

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

| `see-kit.js` | The kit for short lessons: one drawing function for graphs, rows, bars and planes, and the ways to write a scene |
| `see-p-<pack>.js` | A pack of short lessons on one subject |
| `visuals-list.js` | Written by `scripts/lessons.mjs` from the packs. It holds titles and topics only, so the packs load when needed |

## Add a short lesson

1. Write it in a pack, `see-p-<pack>.js`. A new pack needs `export const about={order,name}`; nothing else has to be registered.
2. `lesson(title, line, topics, covers, 'figure:comparison', [scenes], [question, options, why], [question, options, why])`. The first question asks for the idea. The second puts it to work in a case that no scene showed; each wrong option is a mistake people really make. The first option is the right one; the page shuffles them. Every text is `'English|Español'`.
3. Choose the kind of scene: `net` (messages between things), `mach` (states that the learner drives), `sim` (a calculation that answers to controls and to the hand), `web` and `row` (a map or a table to explore). The shape of a frame is described at the top of `see-kit.js`.
4. If the scene calculates something, export the function and compare it in `tests/visuals.cjs` with an answer from outside.
5. Run `npm run sync:site`. It also writes the list.

`tests/visuals.cjs` draws every frame of every scene in both languages, wide and narrow. It refuses a missing language, a piece outside the board, an unknown colour or layer, and a hand that does nothing.

## Add a long lesson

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

A short lesson passes when both questions are answered right. The next day asks the second one again, the time after that the first. Lessons passed when there was only one question stay passed.

## The short lessons, checked on 25 and 26 December 2026

- 530 scenes, 59,736 drawings in the test. The parts that calculate agree with textbook examples or with a second method: scheduling, page replacement, disk heads, safe states, CRC, subnets, Booth, floating point, caches, Karnaugh maps, Hanoi, Euler, B+ trees, closures, critical paths, automata, a Turing machine, 500 compiled expressions, least squares, k-means, struct sizes, Java hashes, heaps, coins and queens.
- In Chromium, all 173 lessons and all their scenes at 375 pixels, in Spanish and dark: no page error, no sideways scroll, no letter under 11.5 pixels. Roughly a hundred scenes were looked at by eye at 1440 pixels, most in English and light.
- One lesson from the first scene to "Lesson passed"; a press with a finger; reduced motion; 56 to 61 frames per second in six scenes with the processor slowed four times.

- In Firefox 162 and in WebKit 27.2, the engine of Safari: all 173 lessons and 530 scenes with a touch screen of 375 pixels, in Spanish and dark. No page error, no sideways scroll.
- The Spanish: every sentence longer than about 34 letters was read by Claude. It is one Latin American voice with "tú". Large numbers are written 10 000, small ones 1000, and decimals with a point.
- The second question of every lesson was written by hand. A keyboard test in three browsers answers wrong, then right, and sees the lesson pass only after both.

Not checked: the scenes by eye in every language and size, a Spanish teacher's opinion, whether real learners remember more, and everything in the list below.

## The long lessons, checked on 25 December 2026

- `tests/visuals.cjs`: 21,412 drawings; every press and every drop on the first steps of each experiment gives data that the form accepts and the program can run; 60 random sorts against the sort of the language; 60 trees; 60 maps against every possible route; 60 payment stories; 7 kinds of damaged certificate; 40 random joins that PostgreSQL answered with the same rows.
- In Chromium, in both languages and themes: the experiments of the first six lessons at 1440, 820 and 375 pixels, and the two new lessons at 1440 and 375. No sideways scroll. The smallest letter in a drawing is about 13 pixels.
- Drag with a mouse (sort, joins, tree, map) and with a finger (sort), press on six lessons, and Enter from the keyboard (sort).
- Pause holds every movement, also the small ones that repeat. With reduced motion nothing moves.
- With the processor slowed four times: 60 frames per second in three lessons.
- Pictures: `tests/visual/see-*.png`.

Not checked: Safari on a real Apple device (only its engine), a real phone, a real screen reader (only the names, roles and focus that one reads), and the public site.
