# MOTIFF adventure: level report

Written by `node scripts/quest-report.mjs`. Fingerprints of the level definitions, for worlds 1 to 3, 4 to 6, 7 to 9, 10 to 11, 12 to 13, and world 14: `a2cc2526ee4adc8d 93ded46de150ff35 935c1325488602f8 1b06fb519b94ea65 312b1a7edba3478f 3a8766e722c1f023`.

**1400 playable, validated levels in 14 of 14 worlds.** The plan was 1,300; world 14 came later.

| World | Name | Levels | Different exercises | Different programs | Maps | Repair levels | Copied route rejected |
|---|---|---|---|---|---|---|---|
| 1 | The Gardens of MOTIFF | 100 | 100 | 100 | 100 | 14 | not applicable |
| 2 | The Forest of Decisions | 100 | 100 | 99 | 659 | 14 | 100 |
| 3 | The Valley of Repetition | 100 | 100 | 85 | 398 | 14 | 100 |
| 4 | The Caves of Logic | 100 | 100 | 86 | 353 | 15 | 100 |
| 5 | The Kingdom of Variables | 100 | 100 | 94 | 367 | 13 | 100 |
| 6 | The Ancient Library | 100 | 100 | 96 | 280 | 15 | 100 |
| 7 | The Merchant’s Guild | 100 | 100 | 100 | 400 | 13 | 100 |
| 8 | The Fortress of Objects | 100 | 100 | 100 | 384 | 15 | 100 |
| 9 | The Temple of Immutability | 100 | 100 | 100 | 400 | 14 | 100 |
| 10 | The Labyrinth of Algorithms | 100 | 100 | 96 | 400 | 14 | 100 |
| 11 | The City of Patterns | 100 | 100 | 97 | 400 | 15 | 100 |
| 12 | The Realm of Concurrency | 100 | 100 | 98 | 395 | 15 | 100 |
| 13 | The Sovereign’s Trial | 100 | 100 | 100 | 397 | 14 | 100 |
| 14 | The Observatory of Twelve Keys | 100 | 100 | 100 | 400 | 17 | 100 |

What each check means:

- **Different exercises.** Two levels count as the same when only the length of the roads, the side of the turns or the starting direction changes. The report compares them after removing those three things. In world 4 each maze counts as an exercise, although one program can solve several.
- **Different programs.** The same count for the reference programs, or for the broken program in repair levels, after removing numbers and sides.
- **Solvable.** A separate search explores every map without reading the reference program. The reference program must also pass on every map.
- **Copied route rejected.** The shortest route of each map, written step by step, must fail the level. In world 1 a fixed sequence is the lesson, so this does not apply.
- **Unfinished programs.** The empty program and the reference without its last instruction must fail.
- **Functions.** World 6 only accepts a program with a function that is called. World 5 leaves out the questions that would avoid the variable.
- **Collections, objects and lambdas.** World 7 gives numbers that change from map to map. World 8 only accepts a class of the learner that is created and used, and an interface with two classes where the level teaches it. World 9 refuses anything that changes after it was created, and 93 of its levels also require a lambda.

- **Algorithms.** 12 levels of world 10 count every look at the list and refuse a search that goes one by one. 26 only accept a function that calls itself. The other levels accept any program with the right answer inside the instruction limit.
- **Patterns.** Every level of world 11 needs an interface with at least two classes. 64 also check the shape of the pattern: a class that keeps or wraps another object, a function that creates them, or states that answer the next one. Whether the design is good is not measured.
- **Concurrency.** Every level of world 12 needs a task. Programs with tasks run in 8 orders of turns on every map, always the same ones. 58 levels have a time limit that the same work done one after the other does not meet. 44 have two animals. This finds the usual races and deadlocks, but eight orders are not a proof that none exists.
- **The Sovereign's Trial.** The levels of world 13 chain ideas of the other worlds. The answer of each one is worked out apart from the program. The written explanation is compared by the learner with a model. Nobody grades it.
- **The twelve keys.** World 14 has twelve patterns: two pointers, sliding window, fast and slow, prefix sum, stack, queue, heap, tree, union find, intervals, backtracking and dynamic programming. The answer of each level is worked out by separate code. 21 levels count every look at the list, so a program that reads it again and again does not pass.

The full list is in [quest-levels.json](quest-levels.json).
