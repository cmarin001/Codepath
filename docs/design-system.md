# Codepath design system

This is the rule book for how Codepath looks and behaves. It is for anyone who changes a screen.

- Live examples: start the server and open `/catalog.html`. Add `?realm=archive&theme=dark` to see another realm or theme.
- The sources are in `hosted/public`. `npm run sync:site` copies them to `src/client` and `dist`.
- The audit that led here is in [design-audit.md](design-audit.md).

## The idea

Codepath is one place seen through four realms. The living picture at the top shows what the learner has really done. Everything under it is quiet, so the lesson has the attention.

- **One signature.** Corners are notched, like a pixel frame. Nothing else decorates a panel.
- **Words never sit on a picture.** They stand on a solid plate.
- **One main action per screen.** It uses the filled button. Everything else is outlined.
- **Progress is never invented.** A lit window means a finished level.

## Files

| File | What it owns |
| --- | --- |
| `tokens.css` | Every colour, size, space, corner, shadow and duration |
| `frame.css`, `frame.js` | The page frame, the menu, the shared components and the loading, error and offline states |
| `icons.js` | The only icon set |
| `scenery.js`, `scenery-art.js` | Drawing the living pictures |
| `scenery-state.js` | Turning a record into facts for the pictures. It only reads |
| `catalog.html`, `catalog.js` | The component catalog |
| One sheet per area (`era.css`, `ide.css` and others) | Layout that only that area needs |

The design system never writes progress, scores, accounts or learner data.

## Tokens

There are three layers. Each one may only use the layer above it.

1. **Primitives**, such as `--forest-6`. They are used inside `tokens.css` only.
2. **Semantic tokens**, such as `--color-surface-raised`. Use these in every sheet.
3. **Component tokens**, such as `--button-height` or `--node-data`. Use them for one component that appears in several places.

Each colour holds a day and a night value: `light-dark(day, night)`. Day or night follows `color-scheme`. For a dark island on a light page, such as a terminal, set `color-scheme:dark` **and** set `color` again, because an inherited colour is already resolved.

### Colour roles

| Role | Tokens |
| --- | --- |
| Page, wells, panels, dialogs | `--color-surface-base`, `-sunken`, `-raised`, `-overlay` |
| Chosen item | `--color-surface-selected` |
| Text | `--color-text-primary`, `-secondary`, `-accent`, `-link` |
| Lines | `--color-border-subtle` for decoration, `--color-border-default` for edges a person must see |
| Main action | `--color-action-primary`, `-hover`, `-text` |
| Results | `--color-status-success`, `-warning`, `-danger`, `-info`, each with a `-surface` |
| Focus | `--color-focus` |

A colour never carries a meaning alone. Add an icon or a word.

### Type

| Use | Font |
| --- | --- |
| Headings | Grenze. In the Fractured Timeline: Jersey |
| Text and controls | Atkinson Hyperlegible Next |
| Code and numbers in code | Atkinson Hyperlegible Mono |

All are under the SIL Open Font License and are served from our own files. Their licences are in `/font-licenses.html`. There are seven sizes, `--text-xs` (13 px) to `--text-3xl`. Never go under 13 px.

### Space, corners and motion

- Space runs from 4 px to 64 px: `--space-1` to `--space-16`.
- Corners: `--radius-sm`, `-md`, `-lg`. `--corner` gives the notch. A browser without `corner-shape` shows a small round corner, and nothing breaks.
- Motion: 120 ms for a control, 200 ms for a panel, 900 ms for a change of realm.

## Realms and themes

A realm tells the story. A theme sets day or night. They are independent, so there are eight combinations.

| Realm | `data-realm` | Where | Character |
| --- | --- | --- | --- |
| Kingdom | none | Tutor, roadmap, study pages, coding adventure | Parchment and forest, midnight and gold |
| Archive | `archive` | Hall of gates, SQL detective, library | Vellum and oxblood, ink and lamplight |
| New Era | `era` | System design | Drafting paper and ink |
| Fractured Timeline | `rift` | Cybersecurity | Wet graphite, cyan and magenta |

**To add a realm:**

1. Add a `:root[data-realm=name]` block in `tokens.css` with the same colour names as the others.
2. Add its name and its route in `where()` and `realms` in `frame.js`.
3. Add a scene in `scenery-art.js` and its facts and caption in `scenery-state.js`.
4. Add the name to the lists in `tests/design.cjs` and `tests/visual.mjs`.

## Layout

| Width | Menu | Page |
| --- | --- | --- |
| 961 px and more | Side menu, 232 px | Up to 1180 px wide |
| 960 px and less | Bar at the bottom with five items, and a sheet for the rest | One column, 16 px gutter |

Hub pages have a tall picture. Work pages have a short one, so the work is near the top. Nothing scrolls sideways except a component that needs it, such as a long code line or a list of stops. That component scrolls inside itself.

## Components

The catalog shows colours, type, the two buttons, choices, fields, progress bars, cards, notices, board pieces, gates, icons, and the waiting, empty and broken states. Buttons, fields and choices appear at rest, hovered, pressed, focused and disabled.

- **Buttons** are at least 44 px high on a phone. In a dense tool on a wide screen they are at least 24 px, the WCAG 2.2 minimum.
- **Icons** are drawn on a 24-unit grid with a 1.75 line and square ends. Call `icon('name')`. Do not use an emoji as an icon.
- **Loading:** `cpFrame.wait(text)` shows a skeleton and says what is loading.
- **Failure:** `cpFrame.fail(what)` says what happened, what is safe, and offers "Try again".
- **Offline:** the frame shows a notice by itself.

### Editor and console

`bench.js` holds what the IDE and the Terminal share: text size, line space, colours, tab width, long lines, line numbers, closing brackets, live run, debugger speed, prompt, height and symbol keys. The values stay on the device (`codepath-bench-1`). A tool shows them with `bench.tools('ide')` or `bench.tools('terminal')`, and a sheet reads them as `--bench-size`, `--bench-line`, `--bench-tab` and `--bench-height`. A new option is one line in `options`; `tests/ide.cjs` refuses a value that is not in the list.

### One height

Buttons, fields and selects take `--button-height` from `frame.css`. Do not give them a vertical padding of your own. A toolbar may be 40 pixels high on a wide screen. On a phone everything a finger presses is 44, except lines of code. Selects carry our own arrow, because Safari paints native ones grey.

### Page title

`frame.js` writes the browser title from the `h1` and the place, so every page needs exactly one `h1`, and headings go down one step at a time.

## Living pictures

- They are drawn in code, on a low-resolution canvas. Each finished level, case or repair adds something.
- They stop when the tab is hidden and when they are out of view.
- They stay still if the system asks for less motion, or if the learner chooses "Still scenery".
- Nothing flashes.
- They are decoration for a screen reader. The caption beside them says the same in words.
- They paint after a tap is answered, never before.

## Accessibility

The goal is WCAG 2.2 AA.

- Text reaches 4.5:1. Edges and focus reach 3:1. A test checks this in every realm and theme.
- Every control has a name and a visible focus ring.
- The phone menu takes the focus, closes with Escape and gives the focus back.
- English and Spanish are written together. Leave room: Spanish is often a third longer.

## Exceptions

Art keeps its own paint. `tests/design.cjs` holds the number of raw colours that each sheet may have.

| Sheet | Raw colours | Why |
| --- | --- | --- |
| `realm.css` | 110 | Companions, their clothes, the piano, story pictures |
| `quest.css` | 81 | Painted tiles, world badges and the film |
| `tutor.css` | 34 | Companion films |
| `detective.css` | 29 | Drawn crime scenes and paper notes |
| `era.css` | 6 | Text over world paintings |
| `rift.css` | 5 | The machine's lamp |
| `driver.css` | 2 | The tour library's own sheet |
| `ide.css` | 1 | A shadow under a portrait |

These numbers may go down. They may not go up without a reason in that list.

## Do not

- Write a colour in a sheet when a token exists.
- Use blur, glass, neon glow or a gradient as decoration.
- Show a button that does nothing.
- Use wheels, chips or reels in the Archive. It is a hall of gates, not a casino.
- Put the companion over text or a control.

## Checks

| Command | What it checks | Time |
| --- | --- | --- |
| `node --test tests/design.cjs` | Raw colours, unknown tokens, contrast, icon names, scenery facts | 1 s |
| `npm run visual` | 26 pictures against `tests/visual`, plus sideways scroll, control names, target size and contrast | 30 s |
| `node tests/visual.mjs --write` | Saves new pictures after a change you intended | 30 s |

`npm run visual` needs Edge or Chrome. It uses a new, empty browser profile with a made-up record, so it never touches real progress. The pictures were saved on Windows. Fonts are drawn a little differently on other systems, so save a new set there first.
