# MOTIFF adventure: level report

Written by `node scripts/quest-report.mjs`. Fingerprints of the level definitions, for worlds 1 to 3 and 4 to 6: `a2cc2526ee4adc8d 93ded46de150ff35`.

**600 playable, validated levels in 6 of 13 worlds.** The goal is 1,300. Worlds 7 to 13 have a name and a theme but no levels.

| World | Name | Levels | Different exercises | Different programs | Maps | Repair levels | Copied route rejected |
|---|---|---|---|---|---|---|---|
| 1 | The Gardens of MOTIFF | 100 | 100 | 100 | 100 | 14 | not applicable |
| 2 | The Forest of Decisions | 100 | 100 | 99 | 659 | 14 | 100 |
| 3 | The Valley of Repetition | 100 | 100 | 85 | 398 | 14 | 100 |
| 4 | The Caves of Logic | 100 | 100 | 86 | 353 | 15 | 100 |
| 5 | The Kingdom of Variables | 100 | 100 | 94 | 367 | 13 | 100 |
| 6 | The Ancient Library | 100 | 100 | 96 | 280 | 15 | 100 |

What each check means:

- **Different exercises.** Two levels count as the same when only the length of the roads, the side of the turns or the starting direction changes. The report compares them after removing those three things. In world 4 each maze counts as an exercise, although one program can solve several.
- **Different programs.** The same count for the reference programs, or for the broken program in repair levels, after removing numbers and sides.
- **Solvable.** A separate search explores every map without reading the reference program. The reference program must also pass on every map.
- **Copied route rejected.** The shortest route of each map, written step by step, must fail the level. In world 1 a fixed sequence is the lesson, so this does not apply.
- **Unfinished programs.** The empty program and the reference without its last instruction must fail.
- **Functions.** World 6 only accepts a program with a function that is called. World 5 leaves out the questions that would avoid the variable.

The full list is in [quest-levels.json](quest-levels.json).
