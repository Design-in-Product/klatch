/**
 * Keeps the server reachable only from xian's own machine (outside-review item K1,
 * `docs/operations/outside-review-klatch-response-2026-12-08.md`; xian's yes,
 * relayed by Claude Duet, 2026-12-25).
 *
 * Two parts:
 *
 * - **`LISTEN_HOST`.** The server listens on the loopback address only, so other
 *   machines on the same network cannot connect. Before this change `serve()` got
 *   no hostname, and Node listens on every interface when none is given.
 *
 * - **`allowLocalOrigin`.** Browsers only let a page from another site read
 *   Klatch's replies when the reply names that page's origin. Before this change
 *   `cors()` named every origin (`*`). Now only pages served from this machine
 *   (`localhost` or `127.0.0.1`, any port) are named. The app itself is not
 *   affected: it calls the relative path `/api` through Vite's proxy, so its
 *   requests come from the same origin and never need this header.
 *
 * What this does not cover: a page on another site can still *send* a simple
 * request to `127.0.0.1` from xian's own browser, it just can't read the reply.
 * The per-install access key in the K1 plan is the part that would close that,
 * and it waits on xian's word.
 */
export const LISTEN_HOST = '127.0.0.1';

const LOCAL_ORIGIN = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;

export function allowLocalOrigin(origin: string): string | null {
  return LOCAL_ORIGIN.test(origin) ? origin : null;
}
