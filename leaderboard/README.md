# RikoWord weekly leaderboard

The Pages client talks to a separate Cloudflare Worker using a D1 binding named `DB`. The Worker imports the same word list as the client. Keep existing word indexes stable when adding vocabulary and deploy the Worker first.

From the repository root, run `npm ci` and then `./node_modules/.bin/esbuild leaderboard/worker.ts --bundle --format=esm --outfile=worker.mjs`. Apply `leaderboard/schema.sql` to the D1 database on first setup. Deploy the module as `rikoword-leaderboard` with the database bound as `DB`. Configure the allowed origin in the Worker and the service URL in `src/league.ts` if either location changes. The Worker bundle is independent of `npm run build`.

## Scoring

Only opted-in browsers submit first guesses for missing letters. The API checks each letter and credits 10 XP at most once per player, word and UTC day. Scores reset Monday at midnight UTC. Equal scores share a place. The board shows the top 50 plus the viewer’s own standing. Attempt records older than the current and previous weeks are pruned on the next submission.

A generated bearer token stays in browser storage. The database uses its digest as a pseudonymous identifier. There is no account recovery. Leaving removes both weeks of standings and attempts for that player. This is a casual board. The server restricts duplicate credits, but browser identities and client-reported attempts cannot prove human play.
