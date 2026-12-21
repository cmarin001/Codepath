# Codepath

An English-language, exercise-first curriculum for Kotlin, Java and Rust. The 34 exercises cover algorithms, object-oriented and functional programming, concurrency, design patterns, SQL and Spring Boot. Three capstones include self-assessment rubrics.

## Deploy on a server

The site runs independently of ChatGPT. Clone it once on your server.

```sh
git clone https://github.com/cmarin001/Codepath.git
cd Codepath
```

### Docker Compose

With Docker Engine and the Compose plugin installed, run these commands from the repository root.

```sh
docker compose up -d --build
docker compose ps
curl -fsS http://127.0.0.1:8080/healthz
```

Expect `ok`. The default port is bound to loopback. To change it, set `CODEPATH_PORT=8181` in a local `.env` file and adjust the URLs below. For private access, run this on your laptop, replacing the SSH destination with your own.

```sh
ssh -N -L 8080:127.0.0.1:8080 user@your-server
```

Open [Codepath](http://127.0.0.1:8080/) on your laptop. For a domain, point an existing HTTPS reverse proxy on the host at `http://127.0.0.1:8080`. The application has no sign-in. Configure access control at the proxy for a private instance.

Update with `git pull --ff-only && docker compose up -d --build`. Stop with `docker compose down`.

### Node.js or static hosting

With Node.js 24, run `node server.cjs`. No npm packages are needed. The server accepts HOST and PORT environment variables and loads assets into memory on startup. Restart it after updates. The default address is http://127.0.0.1:8080/.

For an existing static web server, publish only the contents of `dist/` as the document root with `index.html` as the index. No compilation or route rewrites are required. The health endpoint is specific to the included Node server.

## Labs

- [Reading path](dist/reading.js) pairs lessons with book sections. You can match local PDFs for the current session. No books are bundled.
- `/#architecture` opens drag-and-drop system design missions.
- `/#workflow` models capacity, circuit breakers and sagas.
- `/#messages` shows simulated Kafka, Core NATS, JetStream and RabbitMQ delivery.
- `/#terminal` offers 15 missions and a free practice shell. Try `grep ERROR /var/log/api.log | wc -l` and inspect the command trace. Commands operate on simulated files and services inside the browser. They cannot administer the server.

Progress is stored per browser and origin. A new deployment starts with fresh progress. No database, broker or API key is required.

## Verify

Run all suites with Node.js 24 in a POSIX shell.

```sh
for test in tests/*.cjs; do node "$test" || exit 1; done
```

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
