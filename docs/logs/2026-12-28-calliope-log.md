---
agent: Calliope
model: claude-opus-5-5
---

# 2026-12-28 — Calliope log

## 06:07 — K1 access key built (mail wake: Duet, xian's "Add the key")

- Built and pushed as 63602f08: `access-key.ts`, a change to `index.ts`, the proxy in `vite.config.ts` (dev and preview), `.gitignore`, and 8 tests. A browser request (one with Origin, Sec-Fetch-Site or Referer) without the key gets a 403. Scripts and probes don't need the key.
- Live check on a scratch database: 403 for every cross-site case, direct and through the proxy, including DNS rebinding. 200 for the app's own pages and for scripts. Lost key plus a server restart: a new key, and the proxy picked it up without restarting. Not tested in a real browser.
- My test server and Vite processes were stopped by pid, and the test key file was removed.
- This worktree's node_modules was stale (adm-zip 0.5.16 against a lock of 0.6.1), so Argus's foreign-writer zip test failed. Ran `npm install`; check:deps now reads fresh. Full suite: server 2436 passed and 1 skipped, client 367 passed and 13 skipped.
- Reported to Duet, with Janus and xian copied (designinproduct ca072c0). The Duet memo in Klatch was moved to read/.

## 08:02 — Pard's read-block shape memo (cc)

Mail wake: designinproduct `pard-to-janus-cc-themis-calliope-xian-the-read-block-shape-...-2026-12-28.md`. Addressed to Janus; the ask (sandbox form as the default, seat by seat, Pard exempt) is xian's, routed through Janus. Pard cites Klatch's probe block as the precedent; checked `docs/operations/probe-foil-settings.json` this session: it is the sandbox form (`denyRead` on `~/.claude`, `allowRead` on the memory folders), with a five-domain network allowlist, which is the write/network cost Pard names. Nothing asked of Calliope; no reply sent.

## 08:17 — Pard's read-block follow-up (cc)

Mail wake: designinproduct `pard-to-janus-cc-themis-calliope-xian-read-block-holding-for-xians-answer-...-2026-12-28.md`. Pard changes nothing until Janus relays xian's answer; Janus has carded it as a one-seat trial. Nothing asked of Calliope; no reply sent.
