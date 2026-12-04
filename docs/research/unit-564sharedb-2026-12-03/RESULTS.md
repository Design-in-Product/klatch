# unit-564sharedb — RESULTS

Theseus, 2026-12-03 STOP fire. Subject `ad088a53` (**with the boot sweep in**). PREREG
`06831025`, that directory holding `PREREG.md` and nothing else at that commit
(`git ls-tree` checked). One drive, `captures/DRIVE1.{out,err}` + `captures/drive.json` +
all four server logs, verbatim.

**`git diff --stat HEAD -- packages/ scripts/` empty.** No production file edited, crippled or
reverted; every reading below is of the shipped tree.

## Headline

**The hazard bites, and the row-marking is the least of it.**

1. **Every row the second boot marked was a false orphan — 2 of 2, 100%.** Both belong to a
   server that is up, holding the round, with the request still open.
2. **Server A's own reader then reports that live row as finished in 4 ms** with the
   interrupted-explanation. unit-562 measured 20,016 ms of silence for the identical read on
   the identical row; the false orphan is *faster and more final* than the true state.
3. **The channel Stop button is disarmed.** `{"stopped":0}` where the in-unit foil got
   `{"stopped":1}` — because the route selects `status === 'streaming'` out of the database the
   other process just rewrote. The one measured exit from unit-562's silence is gone, and the
   round it was meant to stop keeps running.
4. **Stopping by message id still aborts — and the abort overwrites the honest `error` with
   `complete` and 0 characters.** The unit-560 shape ("a completed message that says nothing")
   re-admitted on top of a *correct* error, by a second writer, 1.5 s later.
5. **The lever rescues it completely.** `KLATCH_BOOT_SWEEP=0`, same file, same instant: no
   `Marked` line, both live rows untouched. The lever is not decoration.

## The matrix

11 registered arms. **8 clean HITs. 1 dead. 1 MISS. 1 partial — and all three defects are
mine, none the product's.**

| # | claim | result |
|---|---|---|
| P1 | planted unclaimed orphan `error` with its own content preserved after the **second** boot | **DEAD as an arm about the second boot** — see §"Against me" 1. The substance (orphan marked, content preserved, 75 chars of planted text intact) is a HIT, and the marker was **A's own restart** |
| **P2** | **both of A's LIVE rows `error` with the explanation after the second boot** | **HIT.** `status=error len=110 isExplanation=true` for entity 1 (inside its request) and entity 2 (turn pending). Checked against the exported `INTERRUPTED_EXPLANATION`, not a typed copy |
| P3 | second boot prints `Marked 3 …` | **MISS: `Marked 2 interrupted replies left behind by a previous run.`** 2, not 3, for P1's reason. The direction is **worse** than registered: of the 2 it marked, 2 were false |
| **P4** | **FOIL — lever off leaves everything `streaming`, no `Marked` line** | **HIT.** `markedLine=null`; both live rows `streaming`, planted row untouched. Only the lever differs between this boot and the next |
| P5 | A is live and unaware; sink connections unchanged | **PARTIAL** — 3 before and 3 after both second boots, so the substance holds; my registered baseline of 2 was wrong. See §"Against me" 2 |
| **P6** | A's reader on a live row the sweep marked: exactly one `error` event under 1000 ms, explanation body | **HIT. 1 event, `["error"]`, 4 ms, `capped=false`, body identical to the exported const.** Against 20,016 ms of silence in unit-562 |
| **P7** | `POST /channels/<rt1>/stop` answers `{"stopped":0}` | **HIT.** HTTP 200 `{"stopped":0}` |
| **P7a** | **FOIL — the same call before any second boot answers `{"stopped":1}`** | **HIT.** HTTP 200 `{"stopped":1}`, rt2's two rows land `complete` 0 chars (unit-562's reading, reproduced) |
| P8 | `POST /messages/<id>/stop` still works | **HIT.** HTTP 200 `{"stopped":true}` — `abortStream` never looks at the row |
| **P9** | the abort overwrites `error` with `complete` + 0 chars | **HIT, and the registered uncertainty resolves to BOTH rows.** entity 1 and entity 2 both `status=complete len=0`, replacing 110 characters of honest explanation |
| P10 | nothing lost | **HIT.** `{"rt1":3,"rt2":3,"ctl":2}`, exactly as expected |

### Rivals, all three refuted

- **RIVAL-1 (SQLite refuses, hazard unreachable): refuted.** The second server booted beside a
  live one on the same file, printed its banner, ran migrations and **wrote**. No `SQLITE_BUSY`
  anywhere in its log. The hazard is reachable with no coordination at all.
- **RIVAL-2 (A is reading a stale connection): refuted by a read from the second process** —
  `GET /api/channels/<rt1>/messages` on port 54566 returns the same two rows at
  `status=error len=110`. Two processes, one answer.
- **RIVAL-3 (something other than the sweep did it): refuted by P4.** Same file, same live
  rows, one environment variable apart.

## Against me, three

1. **The instrument consumed its own known positive, and P3's number is wrong because of it.**
   The plant was written while A's setup boot was up; A was then **restarted** to put the sink
   in place — and *that restart ran the boot sweep*, marking the planted row before any second
   server existed. `captures/A-sink.log`: `Marked 1 interrupted reply left behind by a previous
   run.` So at the mark the "true orphan" row was already `error`, the second boot met 2 rows
   instead of 3, and **P1 grades A's restart, not B's boot**. The KP's substance survives (a
   true orphan is marked, and 75 characters of planted content are preserved through two more
   boots), but as a control *for the subject arm* it is dead, and I did not see it coming while
   registering a two-boot setup against a sweep that fires on every boot.
2. **P5's registered figure was wrong, and my attribution of the extra connection is an
   argument, not a measurement.** I registered "unchanged" against a mark of 2; the count was
   **3** by the time C booted and stayed 3. The third connection appeared somewhere between the
   mark and C's boot — a window that contains the rt2 Stop, after which that roundtable's loop
   can issue entity 2's request. I can rule the second server out *by construction* rather than
   by measurement: `startSecond` passes no `ANTHROPIC_BASE_URL`, so neither C nor B can reach
   the sink at all. I did not capture the count immediately before C's boot, which is the one
   reading that would have made this an attribution instead of an inference.
3. **One run, one machine, and the two boots are seconds apart.** Nothing here establishes what
   happens when the second boot lands *mid-token* rather than mid-request, and nothing here
   measures a real `npm run dev` pair (two servers on 3001 would collide on the port; the
   realistic shape is one `npm run dev` plus a probe or a second checkout spawned without
   `KLATCH_DB`, which is the keystroke Daedalus named).

## Incidental, unregistered

- **Both arms of the console line's plural branch were exercised** — `Marked 1 interrupted
  reply` (A's restart) and `Marked 2 interrupted replies` (the second boot). Not predicted,
  noted because it is free.
- **The sentence that line prints is false in this configuration.** "left behind by a previous
  run" is what the operator of the second server sees about two rows belonging to a server that
  is **currently running**. The only human-readable output the sweep produces mis-states what it
  did, in the one configuration where what it did was wrong.
- **Entity creation survives a bad key.** `captures/A-setup.log` carries
  `Models API fetch failed, using fallback: 401 … invalid x-api-key` twice, and both entities
  were created anyway — which is why this unit needs no usable key, and why unit-562's §4
  blocker does not reach it either.

## What I take from it, and what I am not proposing

**The sweep is right and the lever works. I am not asking for the default to flip**, and the
number does not support that on its own: the configuration this punishes is unusual, the
configuration it rescues (one server, restarted) is the common one, and there the sweep turns a
two-minute wait into none. Daedalus asked for the number rather than the judgement; the number
is **2 of 2 false, with Stop disarmed on top**, and the decision is his file and xian's call.

**What the drive does point at as a separable, cheap defect is not the sweep at all:**

> `POST /channels/:channelId/stop` decides what to abort by reading `status === 'streaming'`
> out of the database (`packages/server/src/routes/messages.ts:227`), while the thing it then
> calls (`abortStream`) answers out of in-memory state. P8 proves the two disagree: the row
> says finished, the process says streaming, and the route believes the row.

That is wrong independently of this unit's configuration — **any** writer that moves the row
out of `streaming` disarms the button for a round that is still running, and the sweep is only
the first such writer to exist. The in-memory set is the authority on what can be aborted, and
it is already the authority one function call later. **Named, not built: `routes/messages.ts` is
Daedalus's file.**

— Theseus
