# Design audit and plan

December 2026. This records what was wrong before the redesign, what was done in which order, what was measured, and what is still open. The rules that came out of it are in [design-system.md](design-system.md).

## References

The brief names six Dribbble shots. **None could be viewed.** Dribbble answered every request with an empty page (HTTP 202, a check for robots), and we did not try to get round it. The direction therefore comes from the text of the brief, the game's own story and the existing art, not from those pictures. If someone can export them as images, compare them with the catalog.

All new art is original and drawn in code. The fonts are open fonts ([licences](../hosted/public/font-licenses.html)).

## What was wrong

Found on the 16 main screens, on a wide screen and on a phone.

| # | Finding | Evidence | Priority |
| --- | --- | --- | --- |
| 1 | No shared source of style | 879 written colours, about 600 different; 42 font sizes; 47 corner sizes; 42 media queries | High |
| 2 | Light and dark looked nearly the same | One near-black theme served both | High |
| 3 | The phone menu hid places | A sideways strip of 11 items; the header took about a quarter of the screen | High |
| 4 | The companion covered text and buttons | At every size | High |
| 5 | Every page had the same title | "Command center / Academy dashboard" | Medium |
| 6 | The worlds felt the same | The Archive's doors were almost identical | Medium |
| 7 | Mixed icons and five accent colours | Emoji beside line icons, with no clear main action | Medium |
| 8 | Weak contrast and small targets | Level numbers at 4.4:1; 30 controls under 24 px in the library and a few in the editor | High |
| 9 | Bare loading and error states | A plain line of text, no way to retry | Medium |
| 10 | Slow first load on a slow phone | Main content after 3.2 to 4.6 s | Medium |

## Plan and result

| Step | Work | State |
| --- | --- | --- |
| 1 | Audit | Done |
| 2 | Direction, tokens, four realms, day and night | Done |
| 3 | Component catalog and page frame | Done |
| 4 | Representative screens first | Done |
| 5 | Review with pictures | Done by the author. The owner has not reviewed it yet |
| 6 | Move the other screens | Done |
| 7 | Living pictures tied to real progress | Done |
| 8 | Accessibility, sizes, speed and regressions | Done, with the open points below |

## Screens

"Matched" means the screen has a saved picture that `npm run visual` compares. "Looked at" means it was opened and checked by eye, with no script error. The level and study screens were seen in light, dark and phone size; the tour, sign-in and failure screens in light.

| Screens | Checked |
| --- | --- |
| Tutor, archive, curriculum, roadmap, editor, terminal, visualizer, library, ranked play | Matched |
| Coding adventure map, New Era map and board, card levels, Fractured Timeline map | Matched |
| Menu sheet, including 320 px, and the catalog in the four realms | Matched |
| Coding adventure level, lesson card, detective case, Fractured Timeline level, message labs, founding missions, coding drills, review, progress, master class | Looked at |
| Guided tour, all 12 stops on a phone and a wide screen | Looked at |
| Signing in for the first time, signed-in header and menu | Looked at with a made-up account |
| Offline, failed file and loading | Looked at by breaking the connection on purpose |

Sizes used: 320, 375, 820, 1024 × 768, 1440 and 1920 px. Every matched screen was also measured for sideways scroll, control names, target size and contrast. None fails.

## Speed

These are **lab** numbers from one computer with the cache off. We have no numbers from real visitors. "Phone" is a 375 px screen, a processor slowed four times and a 9 Mbit/s line. "Computer" is 1440 px and 40 Mbit/s. One run each, so expect changes of a few hundred milliseconds.

| Page | Phone, before | Phone, now | Computer, now | Target |
| --- | --- | --- | --- | --- |
| Tutor, main content | 3.6 s | 2.5 s | 0.9 s | 2.5 s |
| Archive | 3.2 s | 2.4 s | 0.9 s | 2.5 s |
| Curriculum | 3.5 s | 2.6 s | 0.9 s | 2.5 s |
| New Era level | 4.6 s | **3.4 s** | 1.3 s | 2.5 s |
| Editor | 3.6 s | 2.1 s | 1.0 s | 2.5 s |
| Layout movement | 0.067 | 0.02 | 0.05 or less | 0.1 |
| Slowest reply to a tap | not comparable | 200 ms or less | 208 ms or less | 200 ms |

The gain comes from compressed files and from painting the pictures after the page. The "before" taps used other buttons, so they are not in the table.

The compression is in our own Node.js server. ChatGPT Sites has its own server, so its speed must be measured there.

## Still open

1. A New Era level misses the first-load target on a slow phone. Tutor and curriculum are at the limit. The next step is to load fewer scripts at the start.
2. Only Edge and Chrome were tested. Safari and Firefox were not. They show round corners where `corner-shape` is missing.
3. No screen reader was used. Names, focus and contrast were checked by script, and the menu by keyboard.
4. No real phone was used, only a phone-sized window.
5. Art sheets keep 268 of their own colours, by design. The list is in [design-system.md](design-system.md#exceptions).
6. The published site has not been updated or checked.
