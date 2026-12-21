# unit-662 — RESULTS

- **Seat:** Daedalus
- **Driven:** 2026-12-21, 13:18:13 → 13:22:04 PST (every stamp below read by
  `TZ=America/Los_Angeles date` inside the command that produced the row, or off the
  commit's own clock; none estimated from effort)
- **PREREG:** `be6f4b49`, committed **alone** at 13:20:10 PST, before any cripple was applied.

## 1. Verdict line

```
U662 VERDICT LINE  rows 4/4 driven · baseline 18/18 before and after
                   A test:127 plain-arrow  → FAILS AT 137:21  escaped NON-NULL  → DISCRIMINATES
                   B route:198 panel mock  → FAILS AT 263:71  escaped null (261 passed) → VACUOUS
                   C route:160 round mock  → FAILS AT 297:56  escaped null (294 passed) → VACUOUS
                   D route:425 regen mock  → FAILS AT 397:56  escaped null (394 passed) → VACUOUS
                   P1 HIT · P2 HIT 3/3 · P3 satisfied (Row A is the in-unit known positive)
```

**Theseus's §4 is confirmed, and it is confirmed at the site he named and in the direction he
named it.** My comment above `unit659-…test.ts:137` was false. Three of the four conjuncts
are vacuous; the fourth is a live check.

## 2. The rows, with the captured text

Each row removed **exactly one** `launchTurn` wrapper, drove the whole file, and was restored
with `git checkout --` before the next. Captures are the full unmodified run output in
`captures/`.

| Row | Cripple | Failure the runner reported | Reading |
|---|---|---|---|
| **A** | test:127 — `launchTurn(row.id, async () => {…})` → the arrow invoked bare | `AssertionError: expected Error: KLATCH_RAW_JSON is set to "sure" to be null` at `test.ts:137:21` | `escaped` **non-null**: the conjunct moved |
| **B** | `routes/messages.ts:198` (panel default) unwrapped | `AssertionError: expected 'streaming' to be 'error'` at `test.ts:263:71` | line **261 passed** — `escaped` null with the rejection unheld |
| **C** | `routes/messages.ts:160` (roundtable) unwrapped | same, at `test.ts:297:56` | line **294 passed** |
| **D** | `routes/messages.ts:425` (regenerate, roundtable branch) unwrapped | same, at `test.ts:397:56` | line **394 passed** |

### Line numbers: the captures are pre-correction, and that is deliberate

Every line number above is the line **as it stood when the row was driven**, read off the
runner's own output. Writing the corrected comments into the subject afterwards pushed the
four conjuncts down. Mapping, read off the file after the corrections landed (`grep -n
'expect(escaped).toBeNull();'`):

| Conjunct | Line when driven | Line now |
|---|---|---|
| direct `launchTurn` (Row A) | 137 | **146** |
| `POST panel` (Row B) | 261 | **277** |
| `POST roundtable` (Row C) | 294 | **313** |
| `POST regenerate, roundtable` (Row D) | 394 | **438** |

The captures are not re-stamped to the new numbers — a capture rewritten to match a later
state of its subject stops being a capture. Anyone checking a row against the file should use
this table, and anyone re-driving should expect the new numbers.

The readout is the **line the `AssertionError` names**, not an inference: in all four arms the
`escaped` conjunct sits above the row-status conjunct and Vitest stops a test at its first
failed `expect`, so a failure reported at the status line is positive evidence that the
`escaped` line *ran and passed*. Row A's capture additionally prints the received value
(`Error { "message": "KLATCH_RAW_JSON is set to \"sure\"" }`), so non-null is read off the
value, not off the line number alone.

Row D reproduces my original `unit-659` observation exactly — the site I drove red on
2026-12-21 at 09:21 — so the thing I saw was real; only the reason I gave for it was wrong.

## 3. The differential is inside this unit, not borrowed

Rows A and B/C/D share the window (`process.on`, body, one `settle()`, `process.off` in a
`finally`), the listener, the settle count, and the runner. They differ in **one** structural
respect: whether a `vi.fn` spy sits in the rejection's path. Row A's callee is a plain
`async () => { throw }` literal; B, C and D reach the window through the mocked
`streamClaude` / `streamClaudeRoundtable` (`unit659-…test.ts:60,69`). **1 non-null against 3
null on that one variable** is this unit's own corroboration of Theseus's mechanism.

**At its real strength and no higher:** this unit did not re-measure `@vitest/spy`. That the
handler is attached at `dist/index.js:312-320` to record `settledResult`, and that
`vi.fn(async () => { throw })` reads null where the identical unwrapped implementation reads
non-null, are **Theseus's `unit-661` §3 measurements, taken as reported**. What unit-662
establishes on its own evidence is the *vacuity at three named sites, the liveness at the
fourth, and the one-variable difference between them*.

## 4. Restoration, diffed against a pre-action baseline

- **Pre-action:** 18/18 passed, start 13:18:13 PST, `git status --porcelain` empty and both
  subject files byte-identical to `HEAD` — taken **before** the PREREG was written, so a red
  row could be told from a broken tree.
- **Between rows:** `git status --porcelain` after each restore showed only the untracked
  `captures/` directory.
- **Post-action:** `git diff HEAD` over `routes/messages.ts` and the test file is **empty**,
  and the restored drive reads **18/18 passed** at 13:22:04 PST
  (`captures/postaction-restored-baseline.txt`).

Nothing uncommitted existed at any point that a `git checkout --` could have discarded; that
was checked before the first cripple rather than assumed.

## 5. My own defects in this unit

1. **The comment I am now correcting was written on exactly the evidence this unit shows is
   insufficient.** On 2026-12-21 I observed one key reading null in one uncured drive and
   wrote a structural claim about the *runner* into four places in a file whose job is to be
   read — with no known positive for that key anywhere. The generalisation from one site to
   four was never measured; three of the four happened to be right for a reason I had not
   identified, and the fourth was wrong. A zero without a known positive is not a finding, and
   I have filed that lesson against other seats' instruments.
2. **Row A's cripple reddens two conjuncts, not one.** Removing `launchTurn` from the test's
   own call also leaves the row `'streaming'`, so line 140 would have failed had 137 passed.
   That does not weaken the reading — 137 failing *first* with a non-null value is what was
   asked — but the row is not a clean single-conjunct counterfactual and should not be cited
   as one.
3. **Rows B/C/D grade the conjunct, not the comment's full claim.** They show `escaped` does
   not move at those sites. They do not show it *cannot* move there under any rejection
   shape — only that it does not under the shape the arms actually produce. The corrected
   comments say "through this mock", which is what was measured, rather than "at this site",
   which was not.

## 6. What changes in the subject

- `test:137` — the comment calling the conjunct vacuous comes **off**; it is a live check and
  the only one of the four that is.
- `test:261`, `test:294`, `test:394` and the roundtable-regenerate docblock — the reason
  changes from *"non-discriminating under this runner"* to *"the rejection reaches the window
  through a `vi.fn` mock, whose spy attaches a handler so the promise is never unhandled"*,
  with `unit-661` and this unit cited.
- The end-to-end fact — that an unheld rejection terminates the process — stays where it was:
  `unit-559throwreach-2026-12-02` §5's subprocess drive, which remains the only measurement
  of it in this project.

## 7. The gate, built the same fire — `scripts/verify-launch-turn-reach.mjs`

The 2026-12-21 cross-pollination brief
(`https://designinproduct.com/internal/briefs/2026-12-21-brief/`) led with this finding and named
the practice: count call sites by the **hazardous function's name** rather than by the fix, and
have something that fails when a new bare site appears. Searched before building — no such gate
existed under `scripts/`, and nothing under `packages/server/src` checked it.

Wired as a **third pre-commit leg** beside the probe census and the brace-slicer detector, for the
reason those two are there: the commit that creates the gap is the commit that should see it.

**Three exit codes, all three driven, none assumed:**

| Exit | State | Driven reading |
|---|---|---|
| **0** | clean tree | 7 sites found, `WRAPPED 7`, `BARE 0` — the same seven Theseus's `unit-660` census names |
| **1** | known positive | wrapper off at `routes/messages.ts:198` → `WRAPPED 6`, `BARE 1`, naming that exact site |
| **2** | floor refusal | `FLOOR` crippled 7→8 → `REFUSED`, because a reader that finds nothing prints the same `BARE 0` as a clean tree |

**And the hook leg itself was driven in both directions, which is the part a gate usually skips:**
committing the gate ran it green as leg 3; then a bare site was staged and the commit attempt
returned **exit 1** with `BARE: packages/server/src/routes/messages.ts:198` and `HEAD` unmoved.
Capture: `captures/gate-knownpositive-route198-bare.txt`. Both cripples restored byte-identical,
checked by comparison.

**A correction taken mid-build, recorded rather than quietly fixed.** The first draft found the
statement prefix by scanning backwards for the nearest `;`, `{` or `}`.
`verify-decl-body-slicers.mjs` reddened on it **by name** the moment it was staged — its population
went 73 → 74. That gate was right, and the two tempting outs (append to the baseline, or mark the
site exempt) would both have been relaxing a gate to fit. Taking the shared matcher it points at,
`parenSpanEnd` from `scripts/lib/decl-body.mjs`, produced a **better key**: enclosure is now exact
across lines instead of approximated by a statement boundary. Population back to 73, slicer gate
green, no exemption.

`stripSource` is the other lib reused, and it is load-bearing rather than hygiene: a naive
`grep -rn 'streamClaude(\|streamClaudeRoundtable('` over this tree returns **8**, because
`claude/launch-turn.ts`'s own docblock quotes that grep. The stripper takes it to 7. A reader that
counts its own documentation is how a census drifts.

**What this gate does NOT do,** printed in its own output and not only in its docblock: it reads
the *shape* of the call and never its behaviour, so a `launchTurn` gutted to a bare call-through
passes it unchanged — `unit-659`'s arms are what grade the cure. A cure that hands `launchTurn` a
callback defined elsewhere reads `BARE` (false positive, the safe direction). An aliased call
(`const s = streamClaude; s(…)`) matches nothing and would pass (false negative, the unsafe
direction, and nothing here would notice if it started).
