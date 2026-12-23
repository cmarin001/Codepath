# Codepath on ChatGPT Sites

This directory tracks Sites revision `bd05c0fb5a67b114d83e343eee649dfd607e50ff` with the dashboard, Masterclass and full-body companions. Free companions start roaming after five minutes of inactivity. Each random activity lasts 30 seconds unless interrupted by input. The pause control stays docked. Its frontend and Worker are independent of the Google and SQLite deployment at the repository root.

## Build locally

From this directory with Node.js 24, run

```sh
npm ci
npm run build
node tests/progress.mjs
node tests/ranked.cjs
```

For a new local database, apply the initial migration once before running the local Worker.

```sh
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_far_jocasta.sql
npm start
```

Use the URL printed by the local server. Local anonymous practice uses browser storage. The authenticated path depends on the trusted Sites gateway. Never expose this Worker directly to untrusted callers who can supply identity headers. Use the [self-hosted project](../README.md) for a standalone deployment.

## Application files

- `public/` holds the curriculum, live IDE, simulator, ranking code and login UI. Keep `index.html` and `learn.html` aligned.
- `app/` contains the framework shell. `worker/index.ts` dispatches progress requests to `worker/access.mjs`. `worker/progress.mjs` checks the signed-in account and save revision.
- `db/schema.ts` defines D1 tables. Run `npm run db:generate` after schema changes and commit the new SQL and metadata under `drizzle/`. Keep existing migrations intact.
- `.openai/hosting.json` identifies the original project and its DB binding. Configure your own project identity for a separate deployment. Set the private runtime secret `LEARNERS` to the two comma-separated email addresses, experienced learner first and beginner second. Never commit these addresses or authentication credentials.

Publishing requires access to the Sites project and a separate deployment. GitHub pushes do not automatically publish this copy. No learner records, runtime secrets or database backups are included.

Click Mango to choose a song or play a random selection. Each instrumental arrangement runs through the chorus. Open Mango’s controls again during playback to stop the music or adjust the piano, guitar, bass, drums and trumpet in the mixer. The browser remembers the levels and mute setting. Only piano notes animate the keyboard. Run `node tests/piano.cjs` to render and check all four arrangements.


## Embedded reader

Library → My PDFs associates a local PDF with a book. Open a lesson and use Read in book. The reader tries PDF outline destinations or printed page labels where available. Set section start overrides the destination for your edition. Search requires a text layer and returns the first 50 matching pages. Companion guidance comes from curriculum explanations and reading prompts.

Signed-in users keep files, page locations and annotations in account-scoped IndexedDB on the current browser and origin. Guest files are tab memory only. No PDF data travels to the progress endpoint. Browser data can be cleared or evicted. Use separate browser profiles on shared devices. Removing a book from the reader also removes its local notes and marks.

The local ES modules pdf-engine.js and pdf-worker.js are unmodified pdf.min.mjs and pdf.worker.min.mjs from pdfjs-dist 5.4.624 under Apache 2.0. See PDFJS-LICENSE.txt. Both modules load on demand.
