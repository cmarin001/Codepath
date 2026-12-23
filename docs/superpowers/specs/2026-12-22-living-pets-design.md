# Living pets: design and build order

## Intent

The six companions become real animals that keep the learner company. A cat is a
cat, a fox is a fox. They use the whole screen as a playground and always have
something under their feet. The market sells what a pet really wears.

## Decided with the owner

- Real animal anatomy and gaits, not upright mascots.
- Modelled in Blender and integrated in Codepath.
- The market offers coats (skins), collars and other real pet accessories.
- Mango is finished first and judged in the app before the other five are made.

## Approaches considered

1. **Live 3D (chosen).** Blender exports one `.glb` per animal, drawn by three.js
   on a transparent canvas. Turns and blends smoothly, and any coat or accessory
   can be combined. Costs a lazy-loaded engine file.
2. Pre-rendered sprites. Simple to show, but every coat, accessory, direction and
   movement multiplies the images, and turns look stiff.
3. Better SVG. No new files, but it cannot turn in space and does not use Blender.

## Behaviour

- Ground is the bottom of the visible page area plus the top edges of visible
  cards and panels that are wide enough to stand on.
- A pet walks along an edge. To change surface it crouches, follows a ballistic
  arc and lands. Vesper is the only one that crosses open air, by flapping.
- If a surface scrolls away or disappears, the pet falls to the next one below.
- While the learner works, the pet rests on a surface. Large excursions keep the
  existing five-minute idle wait and stop on any input.
- The pet never intercepts clicks while roaming and moves away from the focused field.
- Moods, hints, piano, pause, hide, dialogs and reduced motion keep working.
- Without WebGL, or if a file fails to load, a still picture of the same animal remains.

## Market

Saved purchases refer to items by position, and outfits by slot key. Neither
changes. Each item keeps its position, slot key and price, and gets a pet name
and a 3D piece. New items are only appended.

| Slot key | Shown as | Items |
| --- | --- | --- |
| Skin | Coat | the 3 existing tints, plus appended natural coats per species |
| Hat | Hat | flower crown, star beanie, forest beret |
| Gem | Collar | heart tag, sea bell, amethyst tag |
| Cape | Bandana | sunset, peacock, midnight |
| Glasses | Harness | moon, storm |
| Relic | Toy | feather wand, bell ball, bamboo chew, wooden bone, yarn ball, toy mouse |

## Files

- `art/pets/*.py`: Blender sources. They regenerate every `.glb`.
- `hosted/public/pet-<name>.glb`: exported animals.
- `hosted/public/three-engine.js`: bundled three.js subset, loaded on demand.
- `hosted/public/pal3d.js`: renderer and surface movement.
- `hosted/public/realm.js`: connects the existing pet states and market to it.
- `scripts/build.mjs`, `scripts/site-parity.mjs`, `server.cjs`: serve binary models.

## Build order

1. Mango: model, coat, skeleton and movements. Check rendered stills from several angles.
2. Delivery: binary-safe build, parity check and server type, with a server test.
3. Movement: surfaces, walking, jumping, falling. Pure functions get node tests.
4. Market: pet items, 3D accessories and natural cat coats. Test old saves.
5. Run in a browser at desktop and phone size. **Owner reviews Mango here.**
6. Limón and Nova (cat variants), then Ember, Moss and Vesper.

## Failure cases to cover

- A model fails to download: the pet's still picture stays usable.
- The card under the pet disappears mid-walk: it falls, it does not hover.
- A page has no usable cards, or a phone keyboard is open: it uses the bottom edge.
- A save contains old purchases: they are still owned and still equipped.
- A learner opens a dialog mid-jump: the pet moves into it without errors.
