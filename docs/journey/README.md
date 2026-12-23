# From zero to backend engineer: audit and status

Status on 2026-12-23. The topic-by-topic list is in [traceability.md](traceability.md), which is generated from the curriculum the site uses.

## What the audit found

| Area | Finding |
|---|---|
| Curriculum | 34 original lessons in 12 modules. No stage before code, no prerequisites between modules, nothing on how the internet works. |
| Original lessons | The live editor opens with an answer that already passes. Running it proves nothing, and learners tick the test boxes themselves. The placement check uses module challenges instead, because their starters fail. |
| Challenges | 1,200 entries cover 132 topics. They come from 319 distinct solution programs. The rest are variants with other wording or inputs. |
| Drills | 2,000 generated drills combine 50 calculations, 5 filters and 8 reports. They are parameterised practice, not 2,000 separate objectives. |
| Execution | The browser runs a small subset of Kotlin. It does not compile Java or Rust, and it is not the JVM. The site says so. |
| Accounts | Self-hosted: Google sign-in and SQLite. Hosted: ChatGPT sign-in and D1. Both use the same progress endpoint with revision checks. |
| Books | Six commercial PDFs are tracked in `hosted/`. Publishing the repository redistributes them. The owner has to decide what happens to them. |

## What works now

- The first visit goes in this order: welcome, companion, five questions, explained roadmap, optional tour, first mission.
- The map has 16 stages and 87 modules (68 required, 19 optional) with prerequisites, seven states, estimated hours, reasons and links.
- It combines twelve roadmap.sh maps: Backend, System Design, Java, Kotlin, Backend Performance, Computer Science, Software Design and Architecture, API Design, TypeScript, Node.js, Shell and Bash, and Design System. Their 1,471 entries become 892 different topics, because names with the same meaning are merged. The merge list is at the top of `scripts/roadmap-refresh.mjs`.
- Every topic shows which maps it comes from and one to four links that answered. The page can show one map at a time and find a topic by name.
- Every topic has a guide in both languages: what it is, why a backend needs it, a common mistake and one question. Most have an example. The 289 Kotlin and Java examples that need no library are compiled and run, and their output is compared. The page marks the others as illustrations.
- 39 modules have guides and no lesson or lab of their own. Answering the guides moves the route forward. They never block another module and never count as mastered. A missed question comes back for review.
- The Java modules are part of the required road for everybody. Rust stays optional unless the learner chooses it.
- Experienced learners can show what they know, module by module. That counts as "shown", never as "mastered".
- Stage Zero has nine lessons without code. Two more explain names, hosting, DNS, browsers and HTTP. Each has 13 steps, a model to step through and both languages.
- Passing a lesson needs every check, a written reflection and one new case solved at the first try without hints. Recall follows after 1, 3, 7, 14 and 30 days.
- Repeated misses bring hints, then the model and an everyday example, then the earlier lesson and the reasoning.
- The Driver.js tour can go forward and back, pause, resume after a reload, be skipped and be replayed.

## What is missing

- 13-step lessons for stages 1 to 4 and 6 to 15. Existing lessons and labs are linked, but not rewritten.
- Exercises for the 686 topics marked **Guide**. One question is not practice. The largest groups are Git, authentication, web security, indexes and ORMs, CI/CD, AI tools, load balancers and CDNs, cloud and messaging patterns, and the Java tools.
- Animated models for memory, call stacks, map/filter/reduce, SQL joins, and threads.
- 50 to 100 different exercises per module.
- Java and Rust versions of exercises, and real compilers for any language.
- Chapter references. The map links documentation by page. The older reading routes keep their chapter names, which were not checked again.
- The published site. See below.

## Files

| File | Job |
|---|---|
| `hosted/public/curriculum.js` | Modules, prerequisites, states and routing. No page, storage or characters. |
| `hosted/public/mindset.js` | Lesson content and models |
| `hosted/public/journey.js` | Lesson player, checks, mastery and recall |
| `hosted/public/roadmap.js` | Map, evidence from the other labs, and placement |
| `hosted/public/tour.js` | Tour stops. `driver.js` and `driver.css` are Driver.js 1.14.0, unmodified, MIT. |
| `content/guides/*.md` | Source of the topic guides. The format is explained in `scripts/guides.mjs`. |
| `hosted/public/guides.js` | Guide page and its review record |
| `hosted/public/guides-data.js` | Generated from `content/guides`, loaded when a guide is opened |
| `hosted/public/resources.js` | Generated catalogue of links that answered |

After changing a Kotlin or Java example, run `node scripts/verify-snippets.mjs`. It needs a JDK and the Kotlin compiler, so `npm run check` does not include it.

Run `node scripts/roadmap-refresh.mjs` to read the twelve maps again and check every link. Links that answered in the last week are not asked again. The free freeCodeCamp courses and handbooks are listed by hand in that file. Then run `npm run sync:site` and `node scripts/traceability.mjs`. `npm run check` fails when the matrix is out of date.

## Publishing

`hosted/` is published through ChatGPT Sites, and a push to GitHub does not publish it. Publish `hosted/public` and `hosted/worker` together. The new page saves under `codepath-journey-v1`, and an older worker rejects the whole save when it sees that key.
