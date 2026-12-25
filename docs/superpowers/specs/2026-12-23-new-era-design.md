# Designing the New Era

A game about system design, inside the Archive. The learner draws a system, runs it, watches it fail and repairs it.

## Status

| Part of the brief | State |
|---|---|
| Gate, navigation, migration of the old Architecture section | Done |
| Laboratory, component registry, simulation | Done |
| World 1 with 100 levels and the Festival boss | Done |
| Free laboratory, album, comparison, decision record, export | Done |
| Worlds 2 to 5, 100 levels each | Done |
| World 6, caches, indexes, CDN and performance | 100 levels: 38 to build, 20 to calculate, 16 to classify, 14 to put in order, 6 to ask, 6 to divide. Includes two founding missions: the cache (level 4) and the slow query with 20 connections (level 50) |
| World 7, queues, events and messaging | 100 levels: 37 to build, 17 to calculate, 17 to put in order, 16 to classify, 7 to ask, 6 to divide. Includes four founding missions: the burst (26), the outbox (24), the double debit (18) and the receipts (89) |
| World 8, concurrency, transactions and consistency | 100 levels: 36 to cross steps, 20 to build, 13 to calculate, 12 to classify, 8 to put in order, 6 to ask, 5 to divide. Includes one founding mission: read your own transfer (74) |
| World 9, microservices, domains, sagas and integration | 100 levels: 28 to build, 18 to divide, 14 to classify, 14 to cross steps, 11 to put in order, 9 to calculate, 6 to ask |
| World 10, load balancing, scaling and partitioning | 100 levels: 36 to build, 26 to share out among doors, 11 to calculate, 8 to classify, 7 to put in order, 4 to divide, 4 to cross steps, 4 to ask |
| World 11, resilience, replication and recovery | 100 levels: 34 to build, 27 drills, 11 to calculate, 8 to classify, 7 to put in order, 5 to cross steps, 4 to divide, 4 to ask |
| World 12, security, identity and permissions | 100 levels: 34 seals, 30 to build, 10 to calculate, 8 to classify, 7 to put in order, 4 to cross steps, 4 to divide, 3 to ask |
| World 13, containers, Kubernetes, cloud and observability | 100 levels: 34 in the yard, 30 to build, 10 to calculate, 8 to classify, 7 to put in order, 4 to cross steps, 4 to divide, 3 to ask |
| World 14, distributed systems at production scale | 100 levels: 34 in the city, 30 to build, 10 to calculate, 8 to classify, 7 to put in order, 4 to cross steps, 4 to divide, 3 to ask |
| World 15, global architecture and legendary projects | 100 levels: 34 in the world, 30 to build, 10 to calculate, 8 to classify, 7 to put in order, 4 to cross steps, 4 to divide, 3 to ask |
| Crossed steps, `#era-cross` | Six free scenes. The learner plays the steps of two people in any order, chooses protections and tries every order. The same engine judges the levels |

| World 16, APIs and microservices | Open with 40 levels. The first 30 name the core concepts that had no level under their own name. Levels 31 to 40 are built on the board with regions, a reverse proxy, scheduler, event bus, Kafka, RabbitMQ, NATS, devices, stream processor and containers |
| Real laboratories, `#era-real` | Eight: reverse proxy, failover, rate limit, namespaces, cgroups, shared work, a lock for scheduled tasks, a launch that can go back. They run on the training computer, not on the simulator |

**1,540 levels exist.** Worlds 1 to 15 have 100 each and world 16 has 40. The real laboratories are not counted.

| World | Building | Divisions of duties | Sorting | Steps in order | Calculations | Interviews |
|---|---|---|---|---|---|---|
| 1 First Questions | 68 | 9 | 6 | 0 | 12 | 5 |
| 2 Workshop of Pieces | 20 | 35 | 17 | 14 | 8 | 6 |
| 3 Castle of Layers | 22 | 35 | 17 | 12 | 9 | 5 |
| 4 Harbour of Messages | 36 | 7 | 17 | 18 | 16 | 6 |
| 5 Library of Memory | 36 | 13 | 16 | 14 | 14 | 7 |
| 6 Crystal Shortcut | 38 | 6 | 16 | 14 | 20 | 6 |
| 7 Night Post | 37 | 6 | 16 | 17 | 17 | 7 |
| 8 Mirror of Two Hands (and 36 to cross steps) | 20 | 5 | 12 | 8 | 13 | 6 |
| 9 Free Towns (and 14 to cross steps) | 28 | 18 | 14 | 11 | 9 | 6 |
| 10 Hundred Gates (and 26 to share out, 4 to cross steps) | 36 | 4 | 8 | 7 | 11 | 4 |
| 11 Fortress That Falls Up (and 27 drills, 5 to cross steps) | 34 | 4 | 8 | 7 | 11 | 4 |
| 12 The Red Seal (and 34 seals, 4 to cross steps) | 30 | 4 | 8 | 7 | 10 | 3 |
| 13 Floating Yards (and 34 in the yard, 4 to cross steps) | 30 | 4 | 8 | 7 | 10 | 3 |
| 14 Evening City (and 34 in the city, 4 to cross steps) | 30 | 4 | 8 | 7 | 10 | 3 |
| 15 World Without Edges (and 34 in the world, 4 to cross steps) | 30 | 4 | 8 | 7 | 10 | 3 |

A world counts only when its file passes `tests/era.cjs`.

Not built: real servers outside the browser tab. Kafka, RabbitMQ, NATS and Kubernetes do not fit in the training computer, so they exist only as models. The ten founding missions have been rewritten as campaign levels of worlds 6 to 11, and the originals still open inside the gate.

## What existed before

- `architecture.js` and `missions.js`: ten fixed missions with slots, saved in `codepath-design-v1`.
- `workflow.js`, `messaging.js`: request flow and message laboratories.

Architecture has no section, menu entry or page of its own. Everything opens inside the gate: `#era-founders` (the list), `#era-founder-1` to `#era-founder-10`, `#era-flow` and `#era-messages`. The old addresses `#architecture`, `#founding`, `#workflow` and `#messages` lead there, and so do the links of the roadmap, the career paths and the terminal. The old progress record is not touched.

## Files (`hosted/public`)

| File | Responsibility |
|---|---|
| `era-parts.js` | Component registry: duty, settings, allowed connections, cost. Also makes any saved design safe |
| `era-design.js` | Short notation for a design, and automatic layout |
| `era-sim.js` | The simulation |
| `era-check.js` | Judges answers, gives stars, names the trade-offs of a design |
| `era-levels.js`, `era-w1.js` to `era-w16.js` | Worlds, and their authored levels |
| `era-cross.js` | Tries every order in which the steps of several people can mix |
| `era-deal.js` | The dealer: shares invented rows among doors with nine rules (turns, weights, chance, two choices, least work, ranges, hash, ring, list) and counts load, disk, doors visited and data moved |
| `era-drill.js` | The drill: recovery plans against disasters, retry storms second by second, and votes among copies. Its rules are shown on the board |
| `era-seal.js` | The seal: permission cards, the life of a session, passwords under attack, and doors between rooms. Every case is tried and its rules are shown on the board |
| `era-yard.js` | The yard: container images, launches, copies on machines, automatic growth and alarms. Its rules are shown on the board |
| `era-city.js` | The city: slow tails, labels of versions, gossip, late events and stores on disk. It uses the board of the yard (`crew`) |
| `era-globe.js` | The world: copies on several continents, day and night, laws about data, films near the people and open lines. It uses the board of the yard (`crew`) |
| `era-state.js` | Progress, opening of groups, titles, album |
| `era-talk.js` | What the six companions say, and the clues |
| `era-method.js` | Eight steps, formulas, limits of the model, sources |
| `era-lab.js`, `era-board.js` | The board with its player; cards, contracts, sequence diagrams, questions and sums |
| `era.js`, `era.css` | Pages and styles |

Everything loads when the gate opens, never before.

## The model

`simulate(design, load)` is a pure function. It has no chance in it: the same input always gives the same numbers. One tick is one second. The comment at the top of `era-sim.js` and the page **Method and sums** list every rule and what is left out. All screens say that the numbers are simulated.

A store fills up only with the data that is asked of it. `load.home` says in which locked store some data lives, for levels where a service must ask its neighbour. An event can name `@ships` (the store that keeps the ships) or `#buy` (the services that attend that request), so it hits the piece whatever the learner builds. The test refuses an event on a piece that can be removed.

Costs are coins, not prices of a provider.

## Regions, brands and failures

- Region: a piece may have `at` (a city of `era-globe.js`). A road between two regions costs the trip between them. `design.wires` adds milliseconds to one road. `load.places:'must'` asks for a region on every piece. An event of kind `region` stops everything in one city.
- Copies: a store or cache can keep a second copy in another region (`twin`). A copy takes over after a failure, and changes travel late.
- Brands: `cast` turns each named piece into a general one plus its own rules. Kafka is an event log with a partition key, RabbitMQ a queue that sets poison messages aside, NATS a queue with or without memory. The brands differ in those rules only, not in measured speed.
- Partition key: `load.data.x.by` says how people ask. A key that does not match makes the store ask every partition, and an uneven key fills one of them.
- Scheduler: `load.timed` are tasks started by the clock. Two copies without a lock do them twice.
- Containers need Kubernetes nodes in their region, and what does not fit is not started.
- Logs, traces and alerts cost something and shorten repairs. Each piece reports processor, memory and disk apart.
- `health(design, load)` removes one piece, then one region, at a time and lists what stops. The availability uses teaching values, shown on the page: 22 minutes a month for one copy, 44 if nobody watches.

A design without these pieces gives the same numbers as before they existed.

## Real laboratories

`era-real.js` holds the tasks, with a verifier, a solution and wrong answers for each. The screen is the one of the security academy (`rift-lab.js`), with the same isolation: see `range/README.md`. Progress is saved in `real`, apart from the levels. `node range/real.mjs` proves each one on the machine.

## A level

Each level has a stable id (`w1-001`), a story in two languages, a workload, goals, a starting board, the pieces on offer, a reference design, another valid design, a clue and an explanation. The game judges the goals, never the resemblance to the reference.

Stars: it works, it is not wasteful, it still works with 20% more traffic.

A group of levels opens when four of every five in the one before are solved. Reading the full solution makes the next win count as practice, so the learner must solve it once alone.

Titles such as Mechanic or Good steward are shown for what was done. They do not change the MOTIFF rank.

## Dividing duties, contracts and layers

A division level lists duties, who uses whom, and the changes that are coming. Goals: `touch` (modules opened by one change), `links` (calls between modules), `size`, `circle`. Worlds 2 and 3 add names for the modules, locked cards and four goals:

- `ports`: contracts allowed. A contract on a call turns its arrow around, because the called module must now know the caller's promise.
- `free`: a module that knows no other, such as the heart of a hexagon.
- `down`: arrows only go to later modules. `near`: only to the next one, as in closed layers.

A level of steps (`order`) has people, messages and rules such as “a before b, because…”. Every order that keeps the rules is right.

In world 5 many division levels are about tables (`tables:true`): a module is a table, a duty is a column and a call is a reference.

## The seal

World 12 adds `seal` levels, judged by `era-seal.js`. The learner decides, presses a button and sees every case.

- `rules`: cards that allow or forbid. Every person, action and thing is tried. What is needed must open, and nothing else may. Without a card all is closed, and a forbidding card always wins.
- `ticket`: the life of a session. For each accident (somebody loses their permission, a pass leaks, a pass and its renewal are stolen, a thief tries something serious) it says how long the door stays open, and what the protection costs in questions to the guard and in logins.
- `lock`: passwords. How many are found with a stolen book, at the door, or with the book of another site. The share of common passwords is invented and the board says so.
- `walls`: doors between rooms. From each broken room it finds everything a thief can reach.

The levels attack nothing real: people, passwords and networks are invented, and no attack tool is taught.

## The yard

World 13 adds `yard` levels, judged by `era-yard.js`. The learner takes a few decisions, sets sail and sees what each one costs.

- `image`: base, order of the layers, building apart, secret key and tag. It gives the size, the time of a usual build and what each release moves.
- `ship`: a new version goes out (all at once, in turns, with a second set, or first for a few people). It counts the requests lost if the version is good and the ones that fail if it is bad.
- `pack`: copies are placed on machines by what they reserve. Then each machine falls, and the worst case counts.
- `tend`: the rule that adds and removes copies, every 15 seconds.
- `alarm`: which bad moments of last month an alarm hears, how soon, and how many times it rings for nothing.

The weights, prices and stories are invented. The rules are simplified from the real tools, and nothing here runs a container.

## The city

World 14 adds `city` levels, judged by `era-city.js` and drawn by the board of the yard (`crew` in `era-yard.js`).

- `tail`: a page asks many machines and waits for the slowest. The learner chooses how many, when to ask a second machine and how long to wait. Extra questions fill the machines, and full machines are slow more often.
- `stamp`: people edit one note without seeing each other. The label (time, one counter, one counter for each writer) decides what the store can know, and how to join decides what is lost.
- `rumor`: machines watch each other. It gives the time to find out, the messages of the busiest machine and the healthy ones declared dead.
- `river`: events arrive late or twice. Window, wait, correction and memory.
- `shelf`: pages, files by levels or files that pile up. Writes, reads, disk and memory.

The numbers are simplified from published work (see the sources of each level). The rumour uses averages, and a real one may need a few rounds more. Nothing here runs a cluster.

## The world

World 15 adds `globe` levels, judged by `era-globe.js` and drawn by the board of the yard.

- `map`: cities with copies, who accepts changes and where people read. Trips are rounded values close to published ones.
- `sun`: the load follows the local evening. Every city falls at every hour, and only machines that were already on help.
- `law`: data that may not leave a country. A game about design, not legal advice.
- `film`: boxes near the people, part of the catalogue, qualities. The popularity curve is a teaching value.
- `chat`: open lines, heartbeats, groups and the wave after a machine falls.

## What the map loads

`plan` in `era-levels.js` keeps the mode of each level, one letter per level. The map finds the next level and counts the titles with it, so it downloads only the world of the next level. The free laboratory still loads every built world, because it offers their workloads.

## Add a world

First add an empty line for the world in `files` and in `plan` of `era-levels.js`. The calibrator fills the line of `plan`.

1. Write `era-w6.js` with a hundred entries. Put `0` in `cost`, `thrift`, `p95` or `ok`, and `-1` in `links` or `size`, when the value should be measured.
2. Add it to `files` in `era-levels.js`, to the list in `scripts/build.mjs` and to `tests/server.cjs`.
3. Run `node tests/era-calibrate.mjs 6 --write`. It measures the reference and the alternative, and fills those values. For divisions it also tries every answer and names the levels that are too easy or have a better answer than the reference.
4. Run `npm run sync:site` and `node tests/era.cjs`. It rejects levels that start solved, cannot be solved, repeat another level, lack a language or need a piece that is not on offer.
