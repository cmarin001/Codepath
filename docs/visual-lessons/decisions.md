# Decisions

All taken on 25 December 2026.

## 1. SVG and the browser's own animation, without a new library

**Why.** The drawings have 10 to 60 pieces with words in them. SVG keeps the words sharp, readable by a screen reader, and coloured by our tokens. CSS moves the pieces, and the browser can pause them.
**Not chosen.** Canvas and WebGL lose the words and the focus of the keyboard. Godot adds megabytes for flat boxes. An animation library would be a new dependency for one kind of movement.
**Change it when** a lesson needs more than about 500 moving pieces, or real space in three dimensions. Three.js is already in the site for the companions.

## 2. Every frame is a complete state

**Why.** Play, step, back and jump must agree. With complete frames, going back is only drawing another frame.
**Cost.** All the frames stay in memory. The longest run today is well under 1,000 frames.

## 3. Real when it is cheap, a clear label when it is not

Kotlin runs in the interpreter of the site. Signatures use WebCrypto. SQL runs in the PostgreSQL that the site already carries. Payments over a network are a model with fixed rules, and the page says so.

## 4. The interpreter learned to write in arrays

It could not run `a[i] = x`, so no real sort could run. It now has `a[i] = x`, `+=` and `++` on a position, `IntArray(n)`, `copyOf` and `copyOfRange`. The stack and the heap are recorded only when a lesson asks. The IDE gains the same syntax.

## 5. Only on the Roadmap

The owner decided this during the work. No file of the Archive or its games changed. The join lesson uses the worker `detective-db.js` as it is.

## 6. No new kind of progress

Records sit beside the guides, in the journey record. A visual lesson is extra evidence on a topic, never a new requirement.

## 7. The Visualizer stays

It has 34 traces and its own place in the menu. Moving them to the new player is in the backlog, one at a time, when a topic gets a full lesson.

## 8. Living diagrams that take the learner's hand

**Why.** The owner looked at the first version and was not satisfied: correct, but flat, and the learner could only fill in a form. The reference was DSA Lab.
**What changed.** Pieces are solid blocks on a table. A move is a jump with a landing, wires carry signals, and shapes change in place. In the experiments and in some challenges the learner drags, drops and presses the drawing itself, and the program runs again on what they made.
**Our own look.** Blocks are seen from the front, with a top and a side. We did not take the drawings, the angle or the layout of the reference.
**Cost.** Each lesson writes two small functions for the hands, and a form control for each thing that they can do.

## 9. Trees and routes joined the first six

They are the two shapes where a drawing teaches most, and they prove that the kit works for structures that change shape. The rest of the list in [reference-study.md](reference-study.md) waits until the owner accepts this look.

## 10. Short lessons on one kit

**Why.** The owner asked for every topic of two courses with 227 lessons, explained as well or better. A lesson like the first eight needs its own model, drawing and challenge. That is too much for one idea such as "what a subnet mask is".
**What we do.** One kit draws graphs, rows, bars and planes in the same solid style. A lesson only says what happens. Related topics share a lesson, so 166 lessons cover the 227 topics. Seven more are our own.
**Cost.** Scenes share a look. A topic that deserves more can still become a long lesson.

## 11. Our own words and pictures

From the two courses we took the names of topics and the list of ideas, nothing else. The drawings, comparisons, numbers and sentences are ours.

## 12. A library in groups, closed

181 cards at once would bury the road. The groups are closed, sit side by side, and a search finds a lesson by its topic.
