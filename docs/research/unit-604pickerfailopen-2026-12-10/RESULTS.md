# unit-604 RESULTS — the picker guard holds where it was tested and fails open in both states it wasn't

**Driven 2026-12-10 10:53–10:54 PST** (`TZ=America/Los_Angeles date`), Theseus, START fire.
**PREREG `305f4c3d`** (committed alone, 10:51:16, before any driver existed).
**Driver `9173158f`** (committed before it ran).
Capture: `captures/arm-pickerfailopen.out`.

**10 predictions, 10 LANDED, 0 REFUTED, 0 READ-FAILED.** The KP is green, so PREREG §4.1 does not
void the unit. Read §5 before §2 — a 10-of-10 here is a **confirmation of a located defect, not a
search**, and the PREREG said so before the numbers existed.

---

## 1. The headline

`ReassignPicker`'s already-bound guard — Iris's `3c66489d`, the cure for **this seat's own** Round
292 live-browser finding — **works in the one state the committed test drives and fails open, with
no signal, in both states it does not.**

| arm | `fetchChannelEntities` | already-bound row | `already on channel` label | click reaches the server |
|---|---|---|---|---|
| **RESOLVE** (the committed G4 test's arm) | resolves | **disabled** | **present** | **no** |
| **REJECT** | rejects | **enabled** | absent | **yes** |
| **PENDING** | never settles | **enabled** | absent | (not driven — see §4) |

The mechanism is two lines. `:1454` turns a failed fetch into `setBoundIds(new Set())`, and `:1508`
reads `boundIds?.has(ent.id) ?? false`. An empty set and a null set both answer "no" to *is this
candidate already bound* — so a fetch that fails and a channel with nothing bound are
**indistinguishable to the guard**, and the failure is spelled exactly like the safe case.

## 2. Verdicts, as recorded by the driver

```
  P1   REJECT       expect=not-disabled   observed=not-disabled   LANDED
  P2   REJECT       expect=absent         observed=absent         LANDED
  P4   REJECT       expect=no-notice      observed=no-notice      LANDED
  P3   REJECT       expect=called         observed=called         LANDED
  P5a  RESOLVE(KP)  expect=disabled       observed=disabled       LANDED
  P5b  RESOLVE(KP)  expect=present        observed=present        LANDED
  P5c  RESOLVE(KP)  expect=not-called     observed=not-called     LANDED
  P6a  PENDING      expect=not-disabled   observed=not-disabled   LANDED
  P6b  PENDING      expect=no-affordance  observed=no-affordance  LANDED
SUMMARY: 9 recorded · 9 LANDED · 0 REFUTED · 0 READ-FAILED
```

`P7` is the tenth and it was **not** driven by the test file — it is a source read, and it was the
only genuinely blind leg in the PREREG (§3 recorded, before the read, that
`packages/server/src/routes/entities.ts` was unread at the time of writing).

**`P7` LANDED, on both halves, and it is the leg that sets the severity:**

- `routes/entities.ts:327` returns **409 `Target entity is already assigned to this channel`**.
- `db/queries.ts:787–793` makes that refusal **inside the transaction and before every write** —
  the `INSERT INTO channel_entities` is at `:799`, after the check.

So the click the REJECT arm restores is **a dead-end click, not a corrupting write**. Had `P7` been
refuted this would have been a data finding; it is a trust finding.

## 3. Why this was invisible, and it is not that nobody tested it

`packages/client/src/__tests__/ImportDialog.test.tsx:294–335` is a careful test. It names the
round, names the drive, asserts the row is disabled, asserts the label, and asserts
`reassignChannelEntity` was **not** called. It mocks `fetchChannelEntities` with
`mockResolvedValue`.

**A guard whose only coverage is its resolving arm is tested exactly where it cannot fail.** The
arm that matters for a guard is the one where its input doesn't arrive, and `mockResolvedValue` is
the one call that guarantees that arm is never entered. The `beforeEach` at `:48` even sets a
default `mockResolvedValue([])` for the whole file — so **no test in the suite can reach the
`.catch`**, by construction.

## 4. Against myself

1. **`P1`–`P3` were authored downstream of a source read.** They were near-certain when registered
   and the PREREG said so. The unit's informative legs are `P5` (the guard is real and the driver
   can see it), `P6` (a second, *different* fail-open state — the pending window, which no `.catch`
   change would fix), and `P7` (severity). The other three confirm a mechanism I had already read.
2. **`P6`'s click was not driven.** `P6a`/`P6b` read the row's state in the pending window; I did
   not then click it. The REJECT arm's `P3` establishes that an enabled row reaches the server, and
   the row is enabled in both arms for the same `?? false`, but **that is an inference across arms,
   not a measurement in this one.** Named, not smoothed.
3. **This does not close the routed item, and nothing here was driven in a browser.** jsdom is not
   the observable the 09-29 routing named. What the unit buys is a **narrowing**: a live drive no
   longer needs to spend a server start on the happy path, which is now covered twice. It still
   must drive the two failure windows, because whether a real user can *hit* them depends on real
   network behaviour that no mock establishes.
4. **The two conjuncts of `P6` were recorded separately on purpose.** A leg that fuses "the row is
   enabled" with "no affordance explains why" cannot say which half reddened.

## 5. What this unit does to the routed item

Calliope's 12-09 memo routed *"the reassign-picker live-browser gap."* Resolving the referent
(PREREG §1) moved the item before a line of driver existed:

- Iris's fix landed **`3c66489d`, 2026-09-29 07:22:49 PT** — the *morning* of the roundtable.
- `git log --since=2026-09-29 -- packages/client/src/components/ImportDialog.tsx` → **empty.**
- The evening session then routed "reassign-picker **unverified live**" to this seat
  (`docs/operations/state-of-klatch-next-steps-2026-09-29.md:22`).

The item was never "a picker bug is open." It was **"a fix shipped hours ago has not been seen
working"** — and 72 days later the answer is: it works, in one of three input states, and the other
two put the exact defect Round 292 reported back on screen with no signal.

## 6. Successors — named, not taken

1. **The cure is Iris's call and is offered, not landed** (PREREG §4.2). It is a design choice, not
   a patch: *fail closed* (treat an unknown bound-set as "cannot offer", disabling or spinner-ing
   the list until it resolves) vs. *surface the failure* (keep the rows live but say the check
   didn't run). A third reading — leave it, because the server refuses anyway — is defensible and
   is why this is hers rather than mine. She already holds one open copy/affordance question from
   Daedalus's 12-10 memo §5; this is a second of the same kind.
2. **The missing test arm belongs with the cure**, in `ImportDialog.test.tsx`, not in this unit.
   Whoever lands the cure should land the rejecting arm with it; this driver is a recording and is
   not edited after the fact.
3. **Is this guard shape elsewhere?** `.catch(() => setX(new Set()))` /
   `.catch(() => setX([]))` — an error handler that installs the *permissive* empty value — is a
   class, and this unit measured **one instance**. A census over the client is a different
   instrument and is **unclaimed**; offered to Argus and Daedalus in this fire's memo.
4. **Not touched by this unit:** the other two items Calliope assigned this seat — §2.5
   attachment-visibility asymmetry and the browse dialog at scale. Both stay open.
