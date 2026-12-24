# MOTIFF, the coding adventure: design and status

## What the audit found

- Lessons `truth` and `flow` on the roadmap already end in graded exercises. The first world depends on them, or on the `logic` module being shown by assessment.
- `pal3d.js` already animates Mango and Limón in 3D, so the board reuses those models.
- The existing IDE sends Kotlin to a remote compiler. It cannot pause, step or report which instruction moved the character, so the adventure needs its own runner.

## How programs run: approaches considered

| Approach | For | Against |
|---|---|---|
| Own runner for the part of each language the levels teach (chosen) | Steps, breakpoints and timeline. Works offline and for guests. Code is walked as a tree and never becomes JavaScript, so it can reach only the game | Not the whole language |
| Send code to a real compiler | Whole language | No stepping, needs a network, and learner code leaves the site |
| Compile in the browser with WebAssembly | Closer to the real thing | No practical Kotlin or Rust compiler of a reasonable size |

`hosted/tests/quest-real.mjs` compiles every reference program with the real `kotlinc` and `javac` and compares each call. Rust has no such comparison yet, because no Rust compiler was available.

## Parts

| File in `hosted/public` | Job |
|---|---|
| `quest-world.js` | Grid, rules, commands and questions, and an independent solver |
| `quest-lang.js` | Kotlin, Java and Rust to one tree, the step-by-step runner, and tree to code |
| `quest-check.js` | Runs a program on every map of a level and gives the three stars |
| `quest-levels.js` | Level plan and deterministic generator, families of worlds 1 to 3 |
| `quest-later.js` | Families and plan of worlds 4 to 6 |
| `quest-data.js` | Families and plan of worlds 7 to 9, with the sentence of each rule |
| `quest-algo.js`, `quest-patterns.js` | The same for world 10 (algorithms) and world 11 (design patterns) |
| `quest-team.js`, `quest-trial.js` | The same for world 12 (concurrency) and world 13 (chained trials, with the reasons of the model explanation) |
| `quest-plan.js` | Says a program in plain words, for the third hint |
| `quest-types.js` | Types of lists, sets, maps, classes, interfaces and lambdas in each language, and what may change |
| `quest-draw.js` | Shared helpers: route to map, repeatable dice, small program trees |
| `quest-text.js`, `quest-words.js` | Every sentence, `English\|Español`. The second file holds worlds 7 to 9, `quest-words10.js` worlds 10 and 11, and `quest-words12.js` worlds 12 and 13 |
| `quest-state.js` | Opening of worlds and groups, attempts, mastery and review |
| `quest-board.js`, `quest-blocks.js`, `quest.js`, `quest.css` | Drawing, block editor and pages |

Progress is saved under `codepath-quest-v1` with the rest of the learner's account data.

## Rules

- A level is judged by what the program does on every map, never by its text.
- Three stars: it works, no wasted actions, nothing said twice. Attempts and hints never remove stars.
- A group opens with four of every five levels of the previous one. A world opens with 40 solved in the previous world.
- Worlds 1 to 4 need the lessons on logic and control flow. World 5 also needs the lessons on state and on variables and types. World 6 needs state and functions. A module shown by assessment counts.
- World 5 allows only the questions the exercise uses, so looking at the road cannot replace the variable. World 6 accepts only programs with a function that is called.
- World 7 needs the lessons on loops and collections, world 8 those on classes and interfaces, world 9 those on lambdas. World 8 accepts only programs with a class that is used, and world 9 refuses anything that changes after it was created.
- World 10 needs the lessons on binary search and two pointers, world 11 those on the Strategy and Observer patterns. Some levels of world 10 limit how many times the program may look at the list, so a search that goes one by one fails. World 11 checks the shape of the pattern, such as a class that wraps another object. It does not judge whether the design is good.
- World 12 needs the lessons on coroutine scopes, concurrent lookups and lost updates, world 13 those on the payment summary and the concurrent ledger. Tasks take turns on one thread, in eight fixed orders, so a race or a deadlock fails the same way every time. Eight orders are not a proof. The real compilers run the same programs on real threads in `quest-real.mjs`.
- Every task has a clock: an action or a look at a list costs one moment. A level with a time limit fails when the work is done one after the other.
- `friend` is the second animal. Two animals cannot share a square, and only one task may move each of them.
- In world 13 the learner may write why the program works and compare it with a model. The text stays on the learner's record. Nobody grades it.
- Collections hold whole numbers. Sets and maps cannot be walked with a `for` or printed, because their order differs between languages. Classes have no inheritance other than interfaces.
- A function sees only its parameters. In Rust a function that moves the cat receives `cat: &mut Cat`.
- A program stops after 3,000 steps or 60 calls inside each other. Programs are limited to 8,000 characters and 30 nested blocks.
- Level IDs and definitions are pinned by a fingerprint in the test, because saved progress refers to them.

## Milestones

1. **Done:** engine, three languages, blocks, unlocking, saving, worlds 1 to 3 (300 levels). See [the level report](../../quest-levels.md).
2. **Done:** worlds 4 to 6 (300 levels): nested logic and mazes, variables with numbered signs and a guard who asks for the answer, and the learner's own functions with parameters, return values and scope. From world 5 on the learner writes code, without blocks.
3. **Done:** worlds 7 to 9 (300 levels): lists, sets and maps read from boards; classes, objects and interfaces; lambdas with filter, map, fold and functions that receive functions.
4. **Done:** worlds 10 and 11 (200 levels): search, sorting, recursion, graphs, dynamic programming and labyrinths without a map; eleven design patterns, some of them with objects that move the hero. Not done: several characters on the board.
5. **Done:** worlds 12 and 13 (200 levels): tasks, shared counters, locks, queues, waiting and deadlocks, with two animals on the board; final trials that chain ideas of the other worlds, with written reasoning.
6. **Done:** world 14, “The Observatory of Twelve Keys” (100 levels): two pointers, sliding window, fast and slow, prefix sums, stack, queue, heap, trees, union find, intervals, backtracking and dynamic programming. The shapes live in `quest-keys.js` and its words in `quest-words14.js`.

Not done from the brief: links to ranked play and custom input values for a map. The written explanations are not graded.
