# The 3D studio

Everything in *The Mouse in the Moonlit Garden* (`/#motiff-garden`) is modelled, rigged, animated, lit and filmed by the scripts in [art/studio](../../art/studio/) and [art/pets](../../art/pets/). No downloaded model, texture, sound or paid service is used.

## Commands

Needs Blender 5, FFmpeg and Node. The first run also needs `npm --prefix art/studio install`. The commands are the same on Windows and Linux. If Blender is not found, set `BLENDER` to its path. They have been run on Windows only.

| Command | What it does |
|---|---|
| `node art/studio/studio.mjs assets` | Builds Mango, Limón, the mouse and the garden pieces, and saves the editable `.blend` files |
| `… review` | Renders the reference sheets and the construction stages |
| `… motion` | Renders four moments of every movement |
| `… strides` | Films the walk, run and jump of the six companions for the site |
| `… export` | Copies the GLB files to `hosted/public`. Run `npm run sync:site` afterwards |
| `… validate` | Checks movements, joints, glTF rules, sizes and triangles, and writes [measurements.json](measurements.json) |
| `… film` | Renders the backgrounds, draws every frame, makes the sound and cuts the film, its poster and its subtitles. Needs Edge or Chrome |
| `… serve` | Runs the test of the garden and starts the site |
| `… all` | Everything except `serve` |

Add a name (`mango`, `limon`, `mouse` or `kit`) to do only that one, and `--force` to repeat it. A step whose inputs did not change is skipped.

## Files

| Path | Holds |
|---|---|
| `art/pets/quadruped.py`, `mammals.py`, `gear.py` | Shared body, skeleton and movements of the cats |
| `art/studio/mouse.py` | The mouse |
| `art/studio/kit.py` | The 18 garden pieces and the room of the film |
| `art/studio/lib.py` | Fur strands, eyes, lights and camera |
| `art/studio/audit.py`, `review.py`, `sets.py` | Measuring and photographing |
| `art/studio/shots.json`, `film.py`, `anime.js`, `sound.py` | The film: shot list, Blender backgrounds, drawing and sound |
| `hosted/public/painting.js` | Brings the six painted portraits to life on the site, and Mango's in the film. Each animal has a rig: eyes, ears, tail and paws measured on its portrait. |
| `art/studio/strides.py`, `strides.json` | Films the steps of the six companions for the site (`pet-*-moves.webp`): the skeleton and clips of `art/pets`, strand fur in the colours of the portrait, longer legs and a painter's filter. Run `studio.mjs strides` |
| `art/studio/relief.py` | The same painting as a relief in Blender. A finished test, not used by the film |
| `art/studio/blend/` | Editable Blender files. The detailed film set is rebuilt into `art/studio/.cache` |

One script makes both versions of each piece. The film version has strands of fur and separate leaves. The game version has fewer triangles, shell fur, and soft shadows stored in the colour of its vertices, so it needs no texture files.

## Reference sheets

| Subject | Must keep |
|---|---|
| [Mango](reference-mango.webp) | White blaze that opens into the muzzle, white bib and socks, ginger tabby back, green eyes, blue collar with a round medal |
| [Limón](reference-limon.webp) | Copper all over, golden chest, cream only on the chin, emerald eyes, striped legs, no collar |
| [Mouse](reference-mouse.webp) | A third of the cat, big round ears, bright black eyes, pale belly, bare pink tail |
| [Garden pieces](reference-kit.webp) | Rounded storybook shapes, warm light against blue night |

Construction stages: [Mango](stages-mango.webp), [Limón](stages-limon.webp), [mouse](stages-mouse.webp).

The mood of the film follows the reference video of the brief: warm light against a cold night, a soft animal, and one clear event per shot. The reference shows two small winter villages. It explains no workflow, and nothing was copied from it.

## What each review changed

**[Mango](iterations-mango.webp)**. Columns: passes 1, 2, 3 and 5. The portrait he is compared with is `hosted/public/pet-mango.webp`.

1. Pale, staring eyes, ear hair like paper, a small bead for a nose, and a pink collar where the portrait has a blue one.
2. Darker eyes with a clear rim, a modelled nose, fine ear hair and the blue collar. The stripes on the back were still weak.
3. Stronger stripes. The movement sheets were judged here. The pounce, climb, scratch, win and wake-up were too violent for the body, so they were made gentler.
4. The movements were rendered and looked at again.
5. The white of the face opens like a flame, as in the portrait, and the fur of the cheeks is white. Accepted.

**[Limón](iterations-limon.webp)**, compared with `pet-limon.webp`.

1. Bare skin around the nose and an olive chest.
2. Muzzle covered, chest no longer olive. Next to his portrait he still had a grey chest and a white beard, and his cheeks had no stripes.
3. Golden chest and cream only on the chin. The new cheek stripes show in the game but are still hidden by the long fur of the film version.

**[Mouse](iterations-mouse.webp)**

1. Fur too long for his size: it covered the legs, and half of each eye.
2. Shorter fur, open eyes, visible legs.
3. Eyes clear of the fur from every side.

**[Garden](iterations-kit.webp)**. First pass above, second below. The door of the burrow was a flat hole and is now a small porch. The mushrooms had lost their spots. The yarn was a hollow net and is now a full ball.

**First film ([rounds](iterations-film.webp))**, now replaced. One row per round. The first was too dark: Mango's face was black in the last shot. The second had a brighter garden, but his ears were cut off and the hills looked like bright bands. The third has a moon, a full view of his head, and the lantern beside him.

**The film now: *The Sixth Note*** ([contact sheet](film.webp)). The user rejected the modelled cat because he did not look like his portrait. The new film is a 63-second anime short in 12 shots. Mango and his five friends are their portraits, alive. Blender renders the places, a painterly filter turns them into brushwork, and `anime.js` draws the rest.

The story uses the lore of the game: Veyr erased the last line of history, and the song of Mango's mother stops before its sixth note. A mouse runs past with the missing piece. Mango follows, and asks the player to write the code.

## Movements

Each cat has 29: `idle walk run crouch jump fall land sit groom sleep type think sad win play bat scratch piano stretch turn beg sneak pounce climb eat drink sniff wake greet`. The mouse has 6: `idle scurry alert nibble startle bow`. Sheets: [Mango](motion-mango.webp), [Limón](motion-limon.webp), [mouse](motion-mouse.webp).

The names of the brief map like this: chase is `run`, investigate is `sniff`, celebrate is `win`, react to a mistake is `sad`. Blinking and looking around are added by the page on top of any movement.

`validate` measures every movement and fails when a paw goes through the floor or floats, a planted paw slides or leaves its limb's reach, a joint folds too far, or a loop does not close.

## One set of rules, two ways of seeing

The film and the game use the same mouse, garden and pieces. The film is a video: nothing in it can be played. The game is the simulation in `quest-world.js`, which `garden3d.js` only draws.

- The mouse reads the state of the game on every step. When the cat is two squares away or less, he runs along the shortest way to his door and waits again. In the third mission he hears normal steps, sees movement while he looks up, and runs home.
- The prints he leaves are squares of the simulation, so the program can ask about them.
- **+ New garden** grows another map from a number. Every map is solved by the reference program before it is shown.
- Without WebGL, and for screen readers, the flat board carries the same information.

## Choices

- **Blender MCP is not used.** We found no official server. The [community one](https://github.com/ahujasid/blender-mcp) opens a local port that runs any code it receives, its [terms](https://raw.githubusercontent.com/ahujasid/blender-mcp/master/TERMS_AND_CONDITIONS.md) allow the use of prompts and screenshots, and it has a [published vulnerability](https://nvd.nist.gov/vuln/detail/cve-2026-10661). Blender without a window runs the same Python and leaves a file that can be repeated.
- **Own skeleton in place of Rigify.** It has only the bones the page moves, and it is the same for both cats.
- **Licences.** Blender (GPL, its output is ours), FFmpeg (LGPL/GPL, used as a program), three.js (MIT), glTF validator (Apache-2.0, not shipped with the site).

## Known defects

- The portrait rests in its painted pose, so a walk starts and ends with a quick dissolve between the painting and the filmed body.
- The steps are seen from one side only, and mirrored to go the other way. Tricks, the piano and clothes still use the live 3D bodies. In the leap across the moon Mango is a silhouette of his 3D body.
- A walking body cut from the portrait in strips was tried and rejected by the user: it had no real shoulders, hips or knees.
- The 3D bodies of the other five have the colours of their portraits, but not Mango's long painted coat.
- The mouse of the film is the 3D model with a painterly filter, not a painting.
- `pet-mango.glb` is 3.26 MB and over its budget, so `validate` reports one problem.
- The sheets of Mango's iterations, stages and movements show his model before the long coat.
- The sound was measured (-14.8 LUFS, no clipping), but nobody has judged it by ear.

## The thirteen worlds of the coding adventure

`node art/studio/studio.mjs worlds` paints four pictures per world and saves them as `hosted/public/world-<n>-<kind>.webp`:

- `place`: the scene behind the title of the world and of each of its levels (`places.py`).
- `boss`: who guards the world and the last level of each group: 20, 40, 60, 80, 95 and 100 (`villains.py`).
- `minion`: the helper that stands on every other level (`villains.py`).
- `tiles`: three walls and two pieces of road for the board (`blocks` and `road` in `places.py`).

`worlds.py` holds the light, the air and the painted finish. Names and lines, in English and Spanish, are in `hosted/public/quest-foes.js`. The story campaign uses the same boss pictures.

## The lives of the companions

`node art/studio/studio.mjs tales` paints two scenes for each of the six companions (`tales.py`) and saves them as `hosted/public/tale-<name>-<1|2>.webp`. Add a name, such as `tales ember`, to paint one companion.

The films themselves run in the page. `hosted/public/tutor-tales.js` holds the shots, the words in English and Spanish, the camera, the weather and the music box. Changing a sentence needs no render. Keep the last shot of each film as the reason that companion guides the learner: the test checks it.

## Notes on the villains

The villains change nothing in the rules: levels, stars and saved progress stay as they were.
