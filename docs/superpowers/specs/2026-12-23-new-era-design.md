# Designing the New Era

A game about system design, inside the Archive. The learner draws a system, runs it, watches it fail and repairs it.

## Status

| Part of the brief | State |
|---|---|
| Gate, navigation, migration of the old Architecture section | Done |
| Laboratory, component registry, simulation | Done |
| World 1 with 100 levels and the Festival boss | Done |
| Free laboratory, album, comparison, decision record, export | Done |
| Worlds 2 to 15 | **Not built.** They are on the map, marked as planned |

**100 of 1,500 levels exist.** World 1 has 68 building levels, 12 calculations, 9 divisions of duties, 6 card levels and 5 interviews. A world counts only when its file passes `tests/era.cjs`.

Not built yet: the exploration of message orders and crashes (planned for worlds 7 to 9), several regions, and the ten founding missions rewritten as campaign levels. The founding missions still work in their original form.

## What existed before

- `architecture.js` and `missions.js`: ten fixed missions with slots, saved in `codepath-design-v1`.
- `workflow.js`, `messaging.js`: request flow and message laboratories.

They were moved, not copied. They open from **Founding missions** inside the gate. The old progress record is not touched. `#architecture` now opens the gate; `#workflow` and `#messages` open what they always did. Links from the roadmap and the lessons still reach each mission. The menu no longer has a separate Architecture entry.

## Files (`hosted/public`)

| File | Responsibility |
|---|---|
| `era-parts.js` | Component registry: duty, settings, allowed connections, cost. Also makes any saved design safe |
| `era-design.js` | Short notation for a design, and automatic layout |
| `era-sim.js` | The simulation |
| `era-check.js` | Judges answers, gives stars, names the trade-offs of a design |
| `era-levels.js`, `era-w1.js` | Worlds, and the authored levels of world 1 |
| `era-state.js` | Progress, opening of groups, titles, album |
| `era-talk.js` | What the six companions say, and the clues |
| `era-method.js` | Eight steps, formulas, limits of the model, sources |
| `era-lab.js`, `era-board.js` | The board with its player; cards, questions and sums |
| `era.js`, `era.css` | Pages and styles |

Everything loads when the gate opens, never before.

## The model

`simulate(design, load)` is a pure function. It has no chance in it: the same input always gives the same numbers. One tick is one second. The comment at the top of `era-sim.js` and the page **Method and sums** list every rule and what is left out. All screens say that the numbers are simulated.

Costs are coins, not prices of a provider.

## A level

Each level has a stable id (`w1-001`), a story in two languages, a workload, goals, a starting board, the pieces on offer, a reference design, another valid design, a clue and an explanation. The game judges the goals, never the resemblance to the reference.

Stars: it works, it is not wasteful, it still works with 20% more traffic.

A group of levels opens when four of every five in the one before are solved. Reading the full solution makes the next win count as practice, so the learner must solve it once alone.

Titles such as Mechanic or Good steward are shown for what was done. They do not change the MOTIFF rank.

## Add a world

1. Write `era-w2.js` with a hundred entries. Put `0` in `cost`, `thrift`, `p95` or `ok` when the value should be measured.
2. Add it to `files` in `era-levels.js`, to the list in `scripts/build.mjs` and to `tests/server.cjs`.
3. Run `node tests/era-calibrate.mjs 2 --write`. It measures the reference and the alternative, and fills the zeros.
4. Run `npm run sync:site` and `node tests/era.cjs`. It rejects levels that start solved, cannot be solved, repeat another level, lack a language or need a piece that is not on offer.
