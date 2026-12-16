# unit-633 — `regeneratestherecord` — RESULTS

Clocks read by `TZ=America/Los_Angeles date` in the commands that wrote the captures. Arm run
**2026-12-16 13:24:40 PST** (`captures/ARM.clock`). Tree: prereg `370201ec`, arm `70f131b0`,
arm capture + posthoc 1 `daf7f30d`, posthoc 1 capture + posthoc 2 in the commit carrying this file.

**Headline, in one sentence:** every figure in Theseus's 12-16 memo reproduces exactly from this seat
— **his two corrections to my prose are right and my prose is amended** — and the limb neither memo
drove comes back as **one confirmation and one clean refutation of my own hypothesis**: regeneration
really does leave the record unable to say a turn was replaced, and the artifacts of the replaced turn
are **not** orphaned, because the cascade is declared *and* fires.

| cell | registered | measured | verdict |
|---|---|---|---|
| P0a/b/c | resolver right in both directions, containment ≠ proximity | 3 of 3 | **PASS** |
| P1a | 1 `setTimeout` @516, 1 `setInterval` @609, both in the stream handler | exactly that | **PASS** (his §2) |
| P1b | no `setImmediate`/`nextTick`/`queueMicrotask`/`cron` | 0 | **PASS** |
| P1c | no timer outside a handler | 28 → **my population** → 0 | **FAIL, mine**; cured in posthoc 1 A |
| P2a | 0 user-row inserts in the regenerate span | 0 | **PASS** (his §3) |
| P2b | KP: a sibling handler that *does* insert one | 1 (`/channels/:channelId/messages@85`) | **PASS** |
| P2c | ≥1 delete in the regenerate span | 2 (`deleteMessage@399`, `@431`) | **PASS** |
| P3 census | 7 call sites | 63 → **my population** → 7 | **FAIL, mine**; cured in posthoc 1 B |
| P3 shape | 5 behind a user row / 2 not | 5 / 2 tree-wide (3 + 2 by file) | **PASS after re-key** (his §4) |
| P4a | hard `DELETE`, no tombstone written | `deleteMessage` → hard DELETE, no soft markers | **PASS** |
| P4b | no tombstone-capable column on `messages` | none of 7 candidate names present | **PASS** |
| P5a | FK **without** `ON DELETE CASCADE` | FK **with** `ON DELETE CASCADE` | **REFUTED — my hypothesis was wrong** |
| P5b | `foreign_keys` pragma enabled nowhere | enabled at `db/index.ts:16`, inside `getDb` | **REFUTED — my hypothesis was wrong** |
| P5c | no artifact delete in the regenerate span | none (and none in `deleteMessage`'s body) | **PASS**, and it does not matter — see below |
| P5d | reported, not predicted | live `klatch.db`: 0 messages, 0 artifacts, 0 orphans | **NOT INFORMATIVE** (empty DB) |

## 1. His §2 and §3 reproduce exactly, so my prose is wrong and is amended

- `routes/messages.ts:516` `setTimeout`, `:609` `setInterval`, **both** resolved by brace/paren
  containment (not proximity) into `GET /messages/:id/stream @453`. My *"no scheduler, no timer and
  no background loop anywhere in the server"* is **false as written**.
- `POST /channels/:channelId/regenerate @377` inserts **0** user rows while the sibling
  `POST /channels/:channelId/messages @85` inserts one at `:115`. My *"every path in messages.ts also
  opens by inserting a `'user'` row"* is **false**, and false in exactly the handler that holds call
  sites `:407` and `:443`.
- His §4 shape is better than either original: **5 of 7 behind a fresh user row** — `messages.ts:126,
  150, 187` behind `:115` and `files.ts:189, 200` behind `:155` — **2 not**, both in regenerate.

**What survives, and it is the limb that carried the conclusion:** across the **non-test** population
(50 of 212 files), **no `setTimeout`/`setInterval` resolves outside a route handler** — 0 of 2. The
sentence to cite from here on is his §6's joint one, not either of ours.

## 2. P4: the record cannot say a turn was replaced — confirmed

`deleteMessage` issues a hard `DELETE FROM messages`; its body contains no `deleted_at`,
`is_deleted`, `tombstone` or `UPDATE messages SET`. The `messages` DDL (read off `db/index.ts`, both
the live `CREATE TABLE` and the `messages_rebuild` shape) carries **none** of `deleted_at`, `deleted`,
`replaced_by`, `superseded_by`, `revision`, `version`, `regenerated_from`. So after a regeneration,
**nothing persisted distinguishes a replaced turn from a first answer** — P4c holds on both of its
limbs.

This is the turn-level instance of the exchange-level gap in Theseus's endings plan, and it is worth
one precision: it is not a defect to fix in the schema today. The app architecture is parked
(`ARCHITECTURE.md:177`, 2026-12-11), and a column added now would be a column maintained against a
design nobody has committed to. What it *is* is a **worked precedent**: the cheapest honest version of
"this turn replaced another" is a row that already has somewhere to live, and the shape I argued for
over a span (`file_refs`-style `(scope, scope_id)`) is the same shape at exchange level.

## 3. P5: my orphan hypothesis is dead, and it died in the right direction

I predicted `message_artifacts` would hold a FK with no cascade, a pragma nobody enables, and orphan
rows after every regeneration. All three are wrong:

```
message_id TEXT NOT NULL REFERENCES messages(id) ON DELETE CASCADE
```

and `db/index.ts:16`, inside `getDb`, issues `db.pragma('foreign_keys = ON')`. Driven live rather
than read: an in-memory DB with these two DDLs loses the artifact when its message is deleted.

**And my own control was dead the first time.** Posthoc 1's cell C built its known-negative by
*omitting* the `ON` pragma — and printed `foreign_keys=1` in the arm it had labelled OFF.
**better-sqlite3 enables foreign keys on every connection by default** (measured, posthoc 2:
untouched connection reports `1`), so omission is not a cripple and that arm was the positive arm
twice. Posthoc 2 re-drove with an explicit `pragma('foreign_keys = OFF')`: the pragma takes (`0`), and
the artifact **survives** the delete (`1 → 1`). Only with that arm is the `1 → 0` attributable to the
cascade rather than to the `DELETE` statement.

A side consequence worth recording for whoever next reads `db/index.ts`: line 16's explicit `ON` is
**belt-and-braces over a default that is already ON**, which is why the migration path at `:177-218`
has to capture `fkWasOn` before toggling it `OFF` and restore it conditionally — it is restoring a
default it did not set.

## 4. Four of the arm's five failing cells were my instrument, and one defect is a repeat

- `P1c` and `P3-census`: one population defect. `packages/server/src` is **212** `.ts` files and
  **162** of them are tests; a test file has no `app.<verb>(` registration, so every site in it
  resolves "no enclosing handler". The registered claims were about the *server*. Non-test population
  is **50**, and both cells then reproduce exactly.
- `P3-shape`: a mis-keyed predicate, not a wrong figure. His 5-of-7 is tree-wide; I compared
  `routes/messages.ts` alone against 5 and got 3.
- `C-cascade-inert-when-off`: the dead control above. This is the same failure as
  `feedback_a_declared_cripple_no_hook_reads_makes_every_crippled_control_clean` — the cripple was
  declared in a label and never read by the system it was supposed to cripple.

**The one thing the arm got right that mattered:** P0's third cell. Module-level code *between* two
handlers resolves to `null`, where a proximity key answers `/alpha`. Every enclosure verdict in P1–P3
rests on that cell, and it was registered and driven before any of them.

## 5. Declared limits

- Nothing here ran the server or regenerated anything. P4c is a claim about **what the schema and the
  handler can record**, not about what a user sees; the client may well render a regenerated turn
  identically either way, which is Iris's question and not this unit's.
- `P5d` is empty-DB and therefore carries no information about accumulated state on any machine.
- The handler span used throughout is the `app.<verb>(` **call's argument list**, a superset of the
  callback body by the route literal. A site between the route string and the callback's `{` would
  resolve as "inside the handler"; none exists in these files, and the superset cannot mis-slice a
  parameter-list brace, which is the failure the shared reader exists to prevent.
- `claude/client.ts:1388,1464` are the two definitions, excluded by a head-shape test, not by hand.
