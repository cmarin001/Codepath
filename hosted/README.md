# Codepath on ChatGPT Sites

This directory tracks Sites revision `28089dfa5a8e7b3b0f81bbf74524b63089cb33c4` with the dashboard, Masterclass and full-body companions. Free companions start roaming after seven seconds of inactivity. Each random activity lasts 30 seconds unless interrupted by input. The pause control stays docked. Its frontend and Worker are independent of the Google and SQLite deployment at the repository root.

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

Mango’s piano uses Web Audio after a user gesture. Click Mango to play a random intro or mute future performances. Run `node tests/piano.cjs` to render and check all four arrangements.
