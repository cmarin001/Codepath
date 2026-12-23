# The Mouse in the Moonlit Garden: design

The first complete slice of MOTIFF in 3D. It exists to answer one question before more levels are made this way: do film-quality animals, real movement and a learner's program work together in the browser?

## What it must do

- Teach conditions, loops and questions about a world that changes while the program runs.
- Use the same animals and pieces in the film and in the game.
- Rebuild everything from scripts.
- Leave the 1,300 existing levels and saved progress as they are.

## Approaches

| Approach | For | Against |
|---|---|---|
| Draw the existing simulation in 3D (chosen) | Timeline, single steps, hints, three languages and saved progress already work. The rules stay testable without a screen | The animals move from square to square |
| A free 3D world with physics | More open movement | A program would stop giving the same result twice, so it could not be checked or replayed |
| Play video clips for each action | Highest picture quality | Cannot answer a program the learner has just written |

## Parts

| File in `hosted/public` | Job |
|---|---|
| `quest-world.js` | Rules of the mouse, his prints, the yarn and the burrow |
| `garden-levels.js` | The three missions, their texts, and the gardens grown from a number |
| `garden3d.js` | The 3D board, with the same functions as the flat one |
| `garden-film.js` | Written by the studio: length and subtitles of the film |

The words of the garden (`sneak`, `greet`, `play` and seven questions) join the language when the garden opens and leave with it. The fingerprints of the older levels did not change.

## The missions

1. **Follow the mouse.** He runs ahead and waits. Loop until his door, asking about the path, the food and the water.
2. **Three doors in the hedge.** Several ways are open and only one has prints. A free path is not always the right path.
3. **Quiet paws.** Push the yarn to make him curious, then move only while he nibbles. The program waits for a condition instead of counting.

One program must solve all four maps, and a memorized route fails.

## Not made yet

- Six of the seven film sequences in the brief.
- A playable room. The interior appears only in the film.
- Film versions for the other animals.
- The remaining levels, on purpose, until this slice is accepted.
