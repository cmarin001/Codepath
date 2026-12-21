# Codepath

An English-language, exercise-first curriculum for Kotlin, Java and Rust. The 34 exercises cover algorithms, object-oriented and functional programming, concurrency, design patterns, SQL and Spring Boot. Three capstones include self-assessment rubrics.

## Run locally

From the repository root, run `python3 -m http.server 8000 --bind 127.0.0.1 --directory dist` and open http://127.0.0.1:8000 in a browser. No build or dependencies are required.

## Practice

Start with Kotlin fundamentals. Run programming test cases in your IDE, record your results, then answer the concept check. Missed answers lead to focused retries. Scheduled reviews follow intervals of 1, 3, 7, 14 and 30 days. Notes and progress are stored in the current browser for the current origin.

Select **Visualizer** or **Visualize execution** to step through examples. Try editing the binary search inputs, comparing concurrent and sequential lookups, or switching from lost updates to atomic increments. These are instructional simulations with simulated timing. The browser does not compile user code.

## Source

- `dist/index.html`, `style.css` and `land.js` provide the interface and pixel landscape.
- `dist/data.js` contains the curriculum, references, tests, prompts and rubrics.
- `dist/app.js` manages practice, review and progress.
- `dist/traces.js` builds execution steps. `dist/viewer.js` displays them.
- `.openai/hosting.json` describes the original Sites deployment. Local use does not require hosting credentials.

Run `node tests/traces.cjs` with Node.js 18 or newer to check the examples and search algorithms.
