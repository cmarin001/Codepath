# The Fractured Timeline: design notes

A cybersecurity academy inside the Archive (`#rift`). The Great Boss breaks time, and the learner and their companion land in 2091. They restore the timeline by defending a city with real tools.

## Coverage

| Milestone | State |
|---|---|
| 1. Gate, film, roadmap | Done |
| 2. Isolated laboratory with a real terminal | Done, in the browser. A server range does not exist |
| 3. Complete first world | Done, 100 levels |
| 4. Blue, Red and Purple campaigns | Paths are on the map; no levels |
| 5. AI laboratory | Not started. World 1 has one mission with a simulated assistant, without a model |
| 6. Expansion to 2,000 levels | 220 of 2,000 |
| 7. Joint bosses, portfolio, mastery | Portfolio and mastery rule done; "The Fall of the Digital Citadel" not started |
| 8. Verification of the deployment | Tested on a local server only |

| Worlds | Levels working | Levels planned |
|---|---|---|
| 1 Principles, ethics, authorized work, threat modeling | 100 (58 laboratories, 42 boards) | 100 |
| 2 Linux, Windows, macOS and office suites | 100 (66 laboratories, 34 boards) | 100 |
| 3 Networks | 20 (11 laboratories, 9 boards) | 100 |
| 4 to 20 | 0 | 1,700 |

World 3 is open with two chapters. No Windows or macOS runs here: world 2 teaches them with invented exports (events, registry, tasks, documents) read on the Linux machine, and with boards. The training computer has no systemd, SSH server, address translation or VPN driver. Those four are practised with settings files, tables and boards, and the page says when no machine is running.

Roadmap: all 295 topics of roadmap.sh/cyber-security and 59 of roadmap.sh/ai-red-teaming are listed (public data of November 2026). 129 have levels today; many of those only begin here and continue in a later world. `tests/rift.cjs` prints both counts.

## Three kinds of practice

- **Real laboratory:** a complete Linux in the tab. Commands and answers are real; people, companies and attacks are invented.
- **Board:** an exercise of judgement. The page says that no machine is running.
- **Outside laboratory:** a link. It gives no points, because Codepath cannot verify it.

## Files

| File | Job |
|---|---|
| `rift.js` | Pages: command center, world, level, roadmap, free machine, folder, rules |
| `rift-lab.js` | Terminal, goals and life of a machine |
| `rift-board.js` | Boards: sort, pick, order, plan, map |
| `rift-check.js` | Judges every level. Pure |
| `rift-state.js` | Progress, stars, titles. Pure |
| `rift-worlds.js`, `rift-w1.js`, `rift-w1b.js`, `rift-w2.js`, `rift-w2b.js`, `rift-w2c.js`, `rift-w3.js` | Worlds, paths, chapters and levels |
| `rift-tools.js` | A card for each command, with an example that runs on practice files |
| `rift-road.js`, `rift-method.js` | Roadmap topics; sources and outside laboratories |
| `rift-talk.js` | Words of the companions and the film. `tutor-tales.js` plays it |
| `range*.js`, `range*.bin` | The training computer: [range/README.md](../../../range/README.md) |

## Rules

- A chapter opens with 8 of 10 levels solved in each chapter before it.
- Star 1: solved. Star 2: without the worked solution. Star 3: without any hint. A repeated level can win missing stars.
- Mastery and titles count star 2. They do not change the MOTIFF rank.
- Five hints: a thought, where to look, the tool, a solved example of another case, the worked solution.
- Goals look at the state of the machine, so any method that reaches it passes.
- Progress is stored under `codepath-rift-v1`, separate for each account. The companion is not part of it.

## Trust

The machine and its judge run in the learner's browser, so nobody else's data is at risk. A determined learner can also change their own result. It is a record of learning, not a certificate.

## Add a world

1. Write `rift-wN.js` with one or more chapters of ten levels, in the form explained at the top of `rift-w1.js`.
2. Add it to `files` and `chapters` in `rift-worlds.js`, and its levels to `rift-road.js`.
3. Add new commands to `rift-tools.js`; put new programs in `range/build.sh`.
4. Add the file to the lists in `scripts/build.mjs` and `tests/server.cjs`.
5. Run `node tests/rift.cjs`, `node range/play.mjs N all 6` and `node range/tools.mjs`.

World 10 onwards needs services that do not fit in 192 MB, such as a SIEM or Kubernetes. That needs a server range with virtual machines, no outbound network and a separate machine for each learner. Containers alone are not enough isolation.
