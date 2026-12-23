# MOTIFF adventure: level report

Written by `node scripts/quest-report.mjs`. Fingerprint of all level definitions: `a2cc2526ee4adc8d`.

**300 playable, validated levels in 3 of 13 worlds.** The goal is 1,300. Worlds 4 to 13 have a name and a theme but no levels.

| World | Name | Levels | Different exercises | Maps | Repair levels | Copied route rejected |
|---|---|---|---|---|---|---|
| 1 | The Gardens of MOTIFF | 100 | 100 | 100 | 14 | not applicable |
| 2 | The Forest of Decisions | 100 | 100 | 659 | 14 | 100 |
| 3 | The Valley of Repetition | 100 | 100 | 398 | 14 | 100 |

What each check means:

- **Different exercises.** Two levels count as the same when only the length of the roads, the side of the turns or the starting direction changes. The report compares them after removing those three things.
- **Solvable.** A separate search explores every map without reading the reference program. The reference program must also pass on every map.
- **Copied route rejected.** The shortest route of each map, written step by step, must fail the level. In world 1 a fixed sequence is the lesson, so this does not apply.
- **Unfinished programs.** The empty program and the reference without its last instruction must fail.

The full list is in [quest-levels.json](quest-levels.json).
