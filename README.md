# Codepath

An exercise-first curriculum for Kotlin, Java and Rust. The curriculum includes 1,200 graded module challenges, 34 core lessons and 2,000 separate practice drills. The 34 core lessons cover algorithms, object-oriented and functional programming, concurrency, design patterns, SQL and Spring Boot. Three capstones include self-assessment rubrics.

## Project layout

This repository includes two independently deployable versions of Codepath.

| Target | Editable frontend | Backend and storage |
| --- | --- | --- |
| Self-hosted Node.js or Docker | [src/client](src/client/) | [server.cjs](server.cjs), [Google sign-in](auth.cjs), [SQLite progress](progress.mjs) |
| ChatGPT Sites | [hosted/public](hosted/public/) | [Worker](hosted/worker/), [schema](hosted/db/), [D1 migrations](hosted/drizzle/) |

For your own server, use the root project. For a managed deployment, see [the hosted project](hosted/README.md). The two targets have different identity providers and databases. Both use the same learning interface and progress format.

## Deploy on your server

**On a DigitalOcean droplet, with HTTPS and automatic updates from `main`: follow [deploy/README.md](deploy/README.md).** The steps below are for any other server.

```sh
git clone https://github.com/cmarin001/Codepath.git
cd Codepath
cp .env.example .env
```

Set `APP_ORIGIN` to your HTTPS origin, authorize that origin in the [Google client](#configure-google-registration) and set `ALLOWED_EMAILS` privately before starting. List the experienced learner first and the beginner second. An empty list allows any verified Google user to register. The server needs only the public Google client ID. Keep secrets outside the repository.

```sh
docker compose up -d --build
docker compose ps
curl -fsS http://127.0.0.1:8080/healthz
```

Expect `ok`. Forward your domain to the loopback port with HTTPS. Keep the named SQLite volume between releases. See [Node.js](#nodejs) for a deployment without Docker.

The site is open to everybody. Without an account, people can use the first part of each course and game, and their work stays in the browser. An account opens the rest and saves progress. [members.js](hosted/public/members.js) is the only list of what is free. It guides visitors and is not a security barrier: the content is public in this repository. An empty account can import local work with the learner's permission. Only signed-in accounts can use server saves. Existing ChatGPT Sites records stay in the hosted database.

Smoke-test both `/` and `/learn.html`. Try `/#generics`, `/#roadmaps`, `/#ide` and `/#realm`. Sign in, save a draft, reload and check the draft. Sign out and verify the other account has its own workspace.

## Development

Use Node.js 24 in the repository root. Copy `.env.example` to `.env` and configure [Google registration](#configure-google-registration) before signing in. The root build and test suite run without account credentials.

```sh
npm ci
npm run build
npm test
npm start
```

Make shared UI changes in `hosted/public/`, keeping both HTML entry points identical. Run `npm run sync:site` to regenerate `src/client/`, `progress.mjs` and `dist/`. This overwrites local edits to those files. The [adapter](scripts/site-parity.mjs) adds Google session handling, account storage prefixes and guest import support. Keep standalone session code in [learner-session.js](scripts/learner-session.js).

Run `npm run check` to detect drift from the checked-in hosted source and stale build outputs. Docker builds directly from the standalone source. The [tests](tests/) cover the curriculum, IDE, labs, ranked play, account isolation and synchronization.

- [Curriculum](src/client/data.js), [graded exercises](src/client/course.js) and [coding drills](src/client/drills.js)
- [IDE](src/client/ide.js), [Kotlin interpreter](src/client/kotlin.js) and [visualizer](src/client/viewer.js)
- [Architecture](src/client/architecture.js), [messaging](src/client/messaging.js) and [terminal](src/client/terminal.js)
- [Ranks and characters](src/client/ranked.js) and [account sync](src/client/sync.js)

## Ranked play

Open `/#ranked` and choose a character. Start at level 1 in Wood V. Nine distinct module or drill passes unlock ranked play at level 10. Existing passes count. Returning players with ranked wins retain access. Old ranks map by name, with Master II, Master I and Legend mapped to Master, Grandmaster and Sovereign.

Wood has five divisions. Iron, Bronze, Silver, Gold, Platinum, Emerald and Diamond have four each. Master, Grandmaster, Challenger and Sovereign have one each. Each of 36 promotions needs five Rank Marks in the displayed difficulty mix plus today's challenge. A matching daily win fills one slot (20%). Wood II to Wood I takes two Easy, two Medium and one Hard. Gold I to Platinum IV takes three Medium and two Hard.

The daily refreshes at local midnight with one promotion allowed per day. The first failed daily submission can remove the last mark in the current division. Each distinct mark grants 20 Fortitude, capped at 200. Each 100 absorbs one loss automatically. Reclaiming a lost mark does not duplicate rewards. At Master and above a separate daily Hard problem awards a Legendary star.

Calendar quarters reset rank to Wood V and clear seasonal marks, stars, shields and daily progress. The season archive, player level, earned titles, character and coursework sync to the signed-in learner account. Ranked play is single-player.

Run `node tests/ranked.cjs` to check the climb through Sovereign.

## Living companions

Companions with a 3D model walk on the page. The bottom of the screen and the top edges of visible cards are ground. [pal3d.js](src/client/pal3d.js) holds the movement and the renderer, loaded only when a companion is shown. Without WebGL the page shows still pictures of the same animals.

Models are generated by the Blender 5.3 scripts in [art/pets](art/pets/). `mammals.py` makes `mango`, `limon`, `nova`, `ember` and `moss`. `owl.py` makes `vesper`. Rebuild from the repository root, then run `npm run sync:site`.

```sh
blender -b --factory-startup -P art/pets/mammals.py -- mango hosted/public/pet-mango.glb
```

The six companions use [painted portraits](art/pets/portraits.md) in the picker and when resting without equipment. On the page the resting portrait is alive: [painting.js](src/client/painting.js) makes it breathe, blink and follow the pointer, and at rest it is the picture, pixel for pixel. When an animal walks, runs or jumps, the page plays `pet-*-moves.webp`: its Blender body filmed with a full coat and a painted finish. Rebuild those pictures with `node art/studio/studio.mjs strides`. The 3D models handle tricks, outfits and piano performances. To preview the models in Chrome, install `playwright-core` and run `node art/pets/stills.mjs ember moss vesper nova mango limon`. The script writes previews to a temporary folder to preserve the illustrations.

Add a preview folder as a third argument to render stills instead. Market items are saved by position, so only append to `gear`. `three-engine.js` is three.js 0.188.0 (MIT), bundled from `art/pets/three-entry.js` with `npx esbuild art/pets/three-entry.js --bundle --minify --format=esm --legal-comments=inline`.

## Designing the New Era

A system design game inside the Archive (`#era`). The learner draws a system with real components, runs a deterministic simulation and repairs what fails. Worlds 1 to 15 have 100 levels each, and world 16 (APIs, microservices, regions and brokers) is open with its first 40. World 8 and the page `#era-cross` use a second engine (`era-cross.js`) that tries every order in which the steps of several people can mix. World 10 adds a third engine (`era-deal.js`) that shares requests and data among doors and counts what each one receives. World 11 adds a fourth (`era-drill.js`) that rehearses disasters, retry storms and votes among copies. World 12 adds a fifth (`era-seal.js`) that tests permissions, sessions, passwords and the doors between rooms. World 13 adds a sixth (`era-yard.js`) for container images, launches, machines, automatic growth and alarms. World 14 adds a seventh (`era-city.js`) for slow tails, versions, gossip, late events and stores on disk. World 15 adds an eighth (`era-globe.js`) for several continents. It also has a free laboratory, an album of designs, and eight real laboratories (`#era-real`, `era-real.js`) that run on the same Linux inside the browser tab as the security academy. Architecture has no section of its own: its first missions and laboratories open here.

Model, files and how to add a world: [design notes](docs/superpowers/specs/2026-12-23-new-era-design.md). Check it with `node tests/era.cjs` and, for the real laboratories, `node range/real.mjs`.

To see how far a published site is behind this folder, run `npm run sync:site` and then `node scripts/live.mjs https://your-site`. It only reads.

## The Fractured Timeline

A cybersecurity academy inside the Archive (`#rift`). Missions run on a real Linux inside the browser tab, without a network card or disk: see the [training computer](range/README.md). Worlds 1 (first missions) and 2 (Linux and Windows) have 100 levels each. World 3 (networks) is open with its first 20. Worlds 4 to 20 are planned.

Coverage, files and how to add a world: [design notes](docs/superpowers/specs/2026-12-24-fractured-timeline-design.md). Check it with `node tests/rift.cjs`, `node range/play.mjs 1 all 6` (also with `2` and `3`) and `node range/tools.mjs`.

## Core concepts

`hosted/public/concepts.js` lists 85 core concepts in seven groups: data structures and algorithms, system design, SQL, APIs, microservices, computer networks and Linux. Each line names its roadmap topics and the game levels that practise it. The roadmap and the topic guides show those levels as buttons. `node tests/concepts.cjs` fails if a concept has no topic, no source or no level that exists.

## The Erased Archive

Open `/#archive` for ten SQL story cases. Night shift adds 1,500 playable investigations across 15 chapters. Browse them at `/#case-levels` or open a file directly, for example `/#case-level-1200`. Any level is available from the start.

Each night file has four suspects, three clues and four SQL questions. In chapters 13 and 14 the questions change data or tables, inside a transaction that is always undone. Identify the duty roster and establish three alibis before making an accusation. The generator combines chapter-specific question templates with a stable set of people and readings for each file. Chapter 11 uses the Oracle translator, and chapter 15 its cursors. The level browser tracks closed cases and lets you resume unfinished ones. Replaying keeps your completion credit.

| File in `hosted/public` | Holds |
|---|---|
| `detective-cases.js` | Story, clues, data, questions and answers. Every text is `English\|Español`. |
| `detective-levels.js` | Night shift chapters, seeded evidence, witness questions and alternate data for answer checks |
| `detective-repairs.js` | Chapters 13 to 15: changing data, looking after a database, cursors |
| `detective-scenes.js` | One drawing per case and the position of its clues |
| `detective.js`, `detective.css` | Screens and animations |
| `detective-db.js` | The database worker and the answer checker |
| `detective-oracle.js` | Oracle syntax translated to PostgreSQL for cases 6, 7 and 10 |
| `pglite.js`, `pglite-*.bin` | PostgreSQL for the browser: PGlite 0.6.4 (Apache-2.0), loaded only when a case opens |

Answers are checked by their result. A question is asked again on slightly different data, so a typed constant does not pass. Run `node tests/detective.cjs` after editing a case. It solves every question on the real engine.

The test generates all 1,500 night files and runs a sample from every chapter on PostgreSQL. Set `CODEPATH_ALL_LEVELS=1` to run every night question and check each against a copied result. Keep level IDs and generation order stable because the saved proofs refer to those IDs.

To update PGlite, bundle `export {PGlite} from '@electric-sql/pglite'` with esbuild (`--bundle --minify --format=esm`), replace the two top-level imports of `fs` and `path` with empty variables, and gzip `pglite.wasm`, `initdb.wasm` and `pglite.data` as `pglite-engine.bin`, `pglite-init.bin` and `pglite-files.bin`.

## The tutor

Open `/#tutor`. The learner meets six companions, watches a one-minute film about the life of each, and chooses one. That companion then gives the tour, always shows the exact next step, and answers questions in English or Spanish. It does not quiz.

Answers come from the site itself: 932 topic guides, 17 extra answers and the roadmap. `hosted/public/tutor-answers.js` finds them with plain rules, so there is no language model, no key and no cost. A sentence such as “I want to build an API” becomes a goal with its own path. When there is no answer the companion says so. **Search the web** sends the question to Wikipedia and Stack Overflow, only when the learner presses it.

To add an answer, add an entry to `extras` and a phrase to `direct` in that file, then a question to `tests/tutor.cjs`.

## MOTIFF: the coding adventure

Open `/#motiff`. Learners write programs with blocks, Kotlin, Java or Rust, and Mango or Limón follows them. The first world opens after passing the lessons on logic and control flow. All 14 worlds are playable (1,400 levels). World 14 practises the twelve patterns that most algorithm problems use. See the [design and status](docs/superpowers/specs/2026-12-23-motiff-adventure-design.md) and the [level report](docs/quest-levels.md).

Programs run in the page on a runner for the part of each language that the levels teach. `node tests/quest.cjs` checks every level, shared among four processes. `node hosted/tests/quest-real.mjs` compares the runner with the real Kotlin and Java compilers. After changing levels, run `node scripts/quest-report.mjs` and update the fingerprints in the test.

### The Mouse in the Moonlit Garden

Open `/#motiff-garden`. A one-minute anime short, *The Sixth Note*, leads into three missions in 3D, where the mouse reacts to the learner's program. Each mission has four maps, and **+ New garden** grows more. It is open from the start, and saves to the same progress as the worlds.

Every animal, garden piece, film frame and sound is made by scripts. One command rebuilds them, on Windows or Linux, and skips what did not change:

```sh
npm --prefix art/studio install
node art/studio/studio.mjs all
npm run sync:site
```

See [the studio](docs/studio/README.md) for each step, the reference sheets, the measurements and the known defects. Run `node tests/garden.cjs` after changing the garden.

## Module progression

Open `/#module-1` to begin or `/#module-7` for the pattern atlas. Each of the 12 modules contains 100 challenges. A correct concept answer and passing code tests earn one distinct pass. Approval requires 50 passes in that module. Completing 100 earns Sharper. Core lessons, practice drills and repeat completions do not contribute extra credit. Navigation stays open for independent study.

The challenges combine topic guides with reusable tasks, from debugging one result to analyzing runs across batches. The browser grades simplified Kotlin models of observable behavior. Language excerpts and the complete Kotlin pattern implementations are for study in their native tools. Progress syncs after sign-in.

The pattern module has four passes through the 23 GoF patterns and eight comparison scenarios. Print page references use the original Addison-Wesley edition of *Design Patterns* (ISBN 9780201633610). Guides link to the [Refactoring.Guru catalog](https://refactoring.guru/design-patterns/catalog) entries where available. Interpreter is included separately.

## Language and appearance

The menu lets you choose English (default) or Español, a system, light or dark theme, and living or still scenery. The system setting tracks your device. These preferences are local to this browser and origin. Changing languages keeps your current session and progress.

Spanish covers navigation, exercise prompts, concept questions, terminal missions and lab controls. Some technical explanations and additional reading tasks still use the English fallback. Code, command output, book names and user notes stay in their original language.

The Spanish catalog lives in `src/client/es.js`. Use English source text as the key. Keep identifiers and form values stable across locales. Mark verbatim content with `translate="no"`. Run `node tests/i18n.cjs` when changing prompts.

## Deploy on a server

The site runs independently of ChatGPT. Clone it once on your server.

```sh
git clone https://github.com/cmarin001/Codepath.git
cd Codepath
```

### Configure Google registration

1. In [Google Auth Platform](https://console.cloud.google.com/auth/clients), configure branding and audience. Add your test users if required. Create a **Web application** OAuth client.
2. Add your exact public origin to **Authorized JavaScript origins**, for example `https://learn.example.com`. For local development add `http://localhost` and `http://localhost:8080`. Use the same port in the browser. The popup uses a JavaScript callback, so there is no redirect URI or client secret to configure.
3. Copy `.env.example` to `.env`. The template includes the public Codepath client ID. For an independent deployment, replace `GOOGLE_CLIENT_ID` with your own Web client ID. Set `APP_ORIGIN` to the exact browser origin with no trailing slash. Production requires HTTPS. For a private instance set `ALLOWED_EMAILS` to a comma-separated list before launch. **Leaving it empty lets any verified Google account register.** Restart after configuration changes.

Google Identity Services returns a signed ID token. The server checks Google's public signing keys, issuer, audience, expiry, verified email and a single-use challenge. First login registers the learner by Google subject and fills a profile with their name and photo. They can change both with the button that shows their name: the photo, or one of the six companions. Returning logins reuse that account. The app checks access on each request for protected assets. Sign out revokes the current eight-hour session. Guest mode also permits anonymous access to the static app.

SQLite stores accounts, profiles, sessions and per-user progress. Back up the volume privately. Set ALLOWED_EMAILS to the two verified addresses in your private environment, experienced learner first and beginner second. The second account opens First steps by default. Both can switch. Keep real addresses out of source control.

Open the app first on the device with your previous work and choose Import my progress if offered. Save now flushes pending changes. Wait for Saved to account before switching devices. Stale revisions are rejected. Download the pending copy before loading another device’s version if you need to recover edits. A request larger than 1.5 MB cannot sync. Unsynced changes and pre-upgrade browser data can remain on the device. Use separate browser profiles on shared computers. Never enter real credentials in practice code.

The hosted Site uses ChatGPT identity and a separate database. The Google deployment here syncs only across devices connected to this server.

### Docker Compose

After configuring `.env`, run

```sh
docker compose up -d --build
docker compose ps
curl -fsS http://127.0.0.1:8080/healthz
```

Expect `ok`. Open [local Codepath](http://localhost:8080) or place an HTTPS reverse proxy in front of the loopback port. Forward the original Origin header and disable shared caching. The accounts volume persists at `/data`. Update with `git pull --ff-only && docker compose up -d --build`. Stop with `docker compose down`.

### Node.js

With Node.js 24 run `npm start`. No npm packages are needed. The server accepts HOST, PORT and CODEPATH_DB (default `codepath.sqlite` in the working directory). Allow outbound HTTPS to Google's signing key service. Serve every route through Node. Publishing `dist/` alone bypasses authentication. This server configuration applies only to the self-hosted application.

## Labs

- [Reading path](src/client/reading.js) pairs lessons with book sections. You can match local PDFs for the current session. Translate shows the open page in Spanish below the original. It runs on the device and needs a recent desktop Chrome. No books are bundled.
- `/#architecture` opens drag-and-drop system design missions.
- `/#workflow` models capacity, circuit breakers and sagas.
- `/#messages` shows simulated Kafka, Core NATS, JetStream and RabbitMQ delivery.
- `/#terminal` offers 15 missions and a free practice shell. Try `grep ERROR /var/log/api.log | wc -l` and inspect the command trace. Commands operate on simulated files and services inside the browser. They cannot administer the server.

Keep the accounts volume when redeploying so that progress persists.

## Design system

All colours, type, spacing and motion come from `hosted/public/tokens.css`. The rules are in [docs/design-system.md](docs/design-system.md), and the reasons and measurements are in [docs/design-audit.md](docs/design-audit.md). Open `/catalog.html` on a running server to see the components.

`node --test tests/design.cjs` checks the rules. `npm run visual` compares 26 screens with saved pictures. It needs Edge or Chrome. After a change you intended, save new pictures with `node tests/visual.mjs --write`.

## Verify

Run all suites with Node.js 24 in a POSIX shell.

```sh
npm run verify
npm --prefix hosted ci
npm run build:hosted
```

## Live Kotlin IDE

Each core lesson has an embedded editor. Seven include direct Kotlin examples and 27 use Kotlin models of the target concepts. Use the full target toolchain for the original language or framework tasks. Open `/#ide` for standalone practice. Live mode reruns on edits. Use Ctrl+Enter or Cmd+Enter for an immediate run. Give `readln()` one input per line. Choose a test card to replay its input. Tests run independently of the curriculum checklist.

In Binary search, change `a[mid] < target` to `a[mid] <= target` and compare the first duplicate test. Click a line number to set a breakpoint, choose Play and step back to inspect the previous bounds. The debugger replays the actual trace of the latest local run. Breakpoints pause playback. They do not interrupt execution.

The interpreter handles a small Kotlin subset including functions, integer math, simple strings, lists, branches and loops. It uses safe JavaScript integers, simplified scopes and partial syntax checks. It cannot validate JVM types or run libraries, coroutines, Java, SQL or Rust. Execution is limited to 500 trace events and 16,000 evaluation steps. The site never sends your code to a compilation service. Drafts, input and breakpoint lines are saved per example in your account. Download Main.kt to continue with the Kotlin toolchain.

## Coding drills

Open `/#practice` to filter 2,000 generated Kotlin drills by topic, number and progress. Start at `/#drill-1`. Each combines one of 50 calculations, one of five row filters and one of eight reports. Read the row count followed by x, y and tag for each row, one integer per line. Run the visible cases as you edit. Submit to run extra checks, record progress and schedule reviews. Drills have independent drafts and progress, separate from the core checklist. All checks run locally and are intended for self-study.

`tests/drills.cjs` runs all reference solutions against independent expected results, rejects incomplete starters, checks distinct behavior across shared inputs and verifies editor coverage for the core lessons.

## Practice

Start with Kotlin fundamentals. Run programming test cases in your IDE, record your results, then answer the concept check. Missed answers lead to focused retries. Scheduled reviews follow intervals of 1, 3, 7, 14 and 30 days. Notes and progress sync with your account.

Select **Visualizer** or **Visualize execution** to step through examples. Try editing the binary search inputs, comparing concurrent and sequential lookups, or switching from lost updates to atomic increments. These are instructional simulations with simulated timing. The browser does not compile user code.

## Kingdoms of the Lost Sun

Open `/#realm` for the campaign or use the Kingdom, Market and Career paths shortcuts. A first visit to the homepage plays the opening. Story replays the active hero’s prologue. The illustrated scenes use SVG and CSS animation with reduced-motion support.

- Choose one of six heroes. Each keeps an independent story and outfit. A chapter unlocks after beating the previous boss and reaching its league at least once. Start a battle from Kingdom, then pass the assigned module exercise to advance. Victories also use the regular grading rules.
- Each player starts with 60 coins. First clears pay 10, 15 or 25 by difficulty. Core lessons give 10. Boss rewards start at 40 and increase by five per league. The Night Bazaar has 20 cosmetic items. Gear is shared across compatible heroes. No money or external payment system is involved.
- Diamond IV unlocks six optional orders. Each has three engineering decisions and graded Kotlin simulations. Legendary Master combines all 18 trials. Changing orders keeps completed trials. Select Leagues only to pause specialization.
- The profile saves campaign progress separately from seasonal rank. Coins are self-study rewards computed by the client. They have no cash value or competitive verification.

Run `node tests/realm.cjs` after building to verify encounters, equipment, reward limits and career exercises.
