# Reference study

Five sites, opened in a real browser (Chromium with Playwright) on 25 December 2026, at 1280 × 800 and 390 × 844, with and without reduced motion. We looked at one or two lessons in each. We copied no drawing, text or code. The screenshots are not in this repository, because the work belongs to its authors.

## Access

| Website | Accessible | Animations verified | Interactions verified | Issues |
|---|---|---|---|---|
| [CS Lab](https://cs-lab-by-mridul.vercel.app) | Yes | Yes: variables | Next, arrow keys, address for each step | A drawing was still moving in our test, so the effect of Pause was not proven |
| [Designed to Scale](https://designed-to-scale.vercel.app) | Yes, 40 lessons | Yes: load balancing | Back, Next, Replay, Pause, shortcuts | After Pause, and with reduced motion, the drawing still moved |
| [Byte-sized Algorithms](https://byte-sized-algorithms.vercel.app) | Yes, 86 lessons | Yes: Big O, merge sort | Steps, keyboard, step rail | No Pause button. Practice says "coming soon" |
| [Well-Structured Queries](https://well-structured-queries.vercel.app) | Yes. The first address answers 404, and the app then works | Yes: inner join | Autoplay, replay, zoom, pan, fit | Practice says "coming soon" |
| [Well-Kept Secrets](https://well-kept-secrets.vercel.app) | Yes, 80 lessons | Yes: TLS handshake | Replay, Pause, shortcuts | With reduced motion, the drawing still moved. Sandbox says "coming soon" |

No page error appeared. No site was behind a login.

## What each one teaches us

| Question | CS Lab | Designed to Scale | Byte-sized Algorithms | Well-Structured Queries | Well-Kept Secrets | Codepath now |
|---|---|---|---|---|---|---|
| One idea per step | Yes | Yes, 12 steps | Yes, 6 or 7 | Yes, 5 | Yes, 13 | Yes, one per frame |
| Code beside the drawing | Yes, line lit | No | Yes, pseudocode | Yes, SQL | Not seen | Yes, line lit |
| Numbers that change | Output | Four live metrics | Step counters | Rows | Not seen | Two or three facts |
| Go back to the same state | Not proven | Yes | Yes | Yes | Yes | Yes, tested |
| Learner changes the data | Not seen | Not seen | Not seen | Not seen | Not seen | **Yes, all six** |
| Learner predicts first | Not seen | Quick checks in another area | Not seen | Not seen | Not seen | **Yes, and Play waits for the answer** |
| Checked challenge | Not seen | Quick checks | Coming soon | Coming soon | Coming soon | **Yes, all six** |
| Reduced motion respected | Yes | No | Yes | Yes | No | Yes |
| Phone without sideways scroll | Yes | Yes | Yes | Yes | Yes | Yes |

"Not seen" means not seen in the lessons that we opened.

We kept these ideas: one idea per step, the drawing first on a phone, a rail with the names of the parts, an address for each lesson, live numbers, and words that change with the drawing. The gap in the lessons we opened was the learner's own hands, so our lessons add editable data, a prediction and a checked task.

## Technology

| Site | Seen | Uncertain |
|---|---|---|
| All five | SVG, 35 to 170 elements; CSS animation; no canvas; one JavaScript bundle | The framework. No global name of React, Vue, GSAP or Three.js was visible, and that proves nothing |

Nothing pointed to a game engine or WebGL.

| Option for Codepath | Good for | Result |
|---|---|---|
| SVG and CSS | Words, few pieces, keyboard, themes | **Chosen.** Already in the site |
| Canvas | Thousands of pieces | Not needed today |
| Three.js | Space in three dimensions | In the site for the companions; not needed here |
| Godot | Games | Too heavy for a diagram |
| Animation library | Long choreography | A dependency for one movement |

## What Codepath already had

| Part | State | What we did |
|---|---|---|
| Visualizer: 34 traces with play and speed | Works. Most traces are written by hand | Left as it is |
| Kotlin interpreter with recorded steps | Real, but could not write in an array | Extended |
| Live IDE with checks | Works | Reused for four challenges |
| PostgreSQL in a worker | Works | Reused, unchanged |
| Journey: 13-step lessons, checks, recall | Works | Its checks, recall and record are reused |
| Companions and their voices | Works | Reused |
| Design tokens and picture tests | Works | Reused. Five chart colours added |
