# Online battles

Each client opens one seat in a ten-word match. The client keeps its seat key in session storage for tab reloads. The shareable URL contains only the room code. The game server accepts one letter per player per word, tracks independent deadlines, and sends only that player's current puzzle and both score summaries. Scores are compared first, then total server-measured answer time. Each side must agree to a rematch.

The multiplayer service runs separately from the leaderboard. Quick Match serializes pairing in one SQLite-backed Durable Object per timer value. Each private room has a separate object. The Worker pushes changes over WebSockets. HTTP refreshes recover progress after reconnects and when a network blocks WebSockets. Idle rooms expire and are cleaned up by alarms. Public matches wait 90 seconds, private rooms wait ten minutes, and both players get two minutes to ready up.

Run from the repository root with Node 24 after installing dependencies.

```sh
node --test matches/test.mjs leaderboard/test.mjs
./node_modules/.bin/esbuild matches/worker.js --bundle --format=esm --external:cloudflare:workers --outfile=match.mjs
npm run build
```

The module Worker is deployed as `rikoword-duels`, with compatibility date `2025-06-01`, a Durable Object binding named `MATCH` and exported class `Match`. The initial migration tag `v1` creates `Match` via `new_sqlite_classes`. Only apply this migration during initial setup. Keep the allowed site origin and the client host in `src/online.ts` aligned with your deployment. Invite codes work across devices. Browser reload restores a seat only in its original tab.
