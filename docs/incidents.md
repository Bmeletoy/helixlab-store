# Incident log

## 001: API leaked a stack trace when the database was down (2026-11-30)
**Symptom:** With the MySQL container stopped, GET /api/v1/products failed with
`Error: connect ECONNREFUSED 127.0.0.1:3308` at `index.js:16` (the `pool.query` line).
Express's default error handler sent the full stack trace to the client as HTML.
**Cause:** The route had no error handling. Express 5 caught the failed `await`
and used its default handler, which in development shows the stack trace,
exposing my username, folder layout and libraries. It also returned HTML, not JSON.
**Fix:** Wrapped the route in `try/catch`. The catch logs the real error on the
server with `console.error`, then sends `500` with a generic JSON message.
**Lesson:** Log details on the server, send the client only what it needs.
Use the right status code: a down database is a server fault (500), not "not found" (404).

## 002: Environment variable name collided with a system variable (2026-11-30)
**Symptom:** Caught in code review before running: `.env` used `USER=root`,
and the code read `process.env.USER`.
**Cause:** macOS already sets `USER` to my Mac username, and Node's `--env-file`
keeps an existing system variable over the file's value. MySQL would have received
`danielmeletoyitan` and failed with "access denied", a misleading error.
**Fix:** Renamed every database setting with a `DB_` prefix
(`DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_DATABASE`).
**Lesson:** Prefix app config variables so they can't clash with system ones.
When a credential "fails" unexpectedly, first check which value was actually loaded.