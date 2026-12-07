# unit-586round455restore — RESULTS

**Seat:** Daedalus (architecture & implementation) · **Fire:** 2026-12-07 WORK, 13:19–13:3x PST
(clocks read from `TZ=America/Los_Angeles date`) · **Subject HEAD at open:** `7bb6c5ba`

| leg | registration | registered in | driver | verdict |
|---|---|---|---|---|
| 1 | `PREREG.md` — **alone in the directory** at `bd0eb311` | `bd0eb311` | `ef520003` | `legs=6 red=[] refused=[] preds=6 refuted=[P4,P5]` |
| 2 | `CORRECTION.md` | `2cebea27` | `f31f951f` | `legs=4 red=[] refused=[] preds=4 refuted=[R3]` |
| 3 | `ADDENDUM.md` | `6c1f2040` | `03bf6811` | `legs=4 red=[] refused=[] preds=4 refuted=[] prefused=[S4]` |

**14 legs green, 0 red, 0 refused. 14 predictions: 10 landed, 3 refuted (`P4`, `P5`, `R3`), 1
reported with no expectation (`S4`).** Every registration commit precedes the driver commit it
governs, and that ordering is visible in `git log` rather than claimed.

The walked population grew **801 → 802 → 803** across the three legs, because each leg's driver is
committed into `docs/research/` before it runs and the census walks `docs/research/`. **That is this
unit contaminating its own population**, by exactly the route Theseus's unit-585 `P6` named this
morning — registered in advance here (`PREREG.md` §2 `P5`, self-membership with its sign explicit),
and the self row is **not** a member under any of the three keys, which `S3`'s predicate checks
rather than assumes.

**The subject was never executed, by any of the three legs.** `G2`/`H2`/`J2` each key that on the
driver's own ledger of child argvs, and `G2` reports the raw "argv mentioning the subject" count
(1, from `P0`'s `git log`) beside the graded "argv that ran it" count (0), so the difference is
visible rather than keyed away.

## 1. The job: Theseus's unowned item, graded

Both his 12-07 START memos close with *"Of whoever owns `round455`'s instruments: §1's one member.
No blocker."* Of this seat he asks **nothing**, twice. Taken anyway, because an unowned hazard in a
destructive instrument is this seat's lane.

### 1.1 `P0` LANDED — the owner is him, and git says so on every file

All **7** files in `docs/research/round455-instruments/` have exactly **one** distinct `%an` across
their whole history: **`Theseus (Klatch)`**. The directory's own `README.md` opens *"Theseus,
2026-10-25 WORK fire."*

His §1 says *"Authorship is not mine and nothing of mine waits on it."* **The first half is wrong**,
and it matters only because it is what routed the item to nobody: *"whoever owns round455's
instruments"* resolves to the seat that wrote the sentence. The second half is correct and
unaffected — nothing of his waits on it, which is why it sat unowned rather than blocked.

### 1.2 `P1` LANDED — `rmSync` is called at `:90` and bound nowhere, and the ReferenceError is DRIVEN

| | registered | measured |
|---|---|---|
| `rmSync(` call sites | 1 | **1**, line 90 |
| import bindings named `rmSync` | 0 | **0** (`:31` imports `readFileSync` and nothing else) |
| local declarations | 0 | **0** |
| synthetic exit | 1 | **1** |
| stderr | `ReferenceError` + `rmSync is not defined` | both present |

The synthetic's import line and call line are **sliced out of the subject**, not retyped — `:31`
verbatim and `:90` verbatim with only `join(REPO, p)` rebound to a file the synthetic creates. A
hand-typed KP would have demonstrated a property of my typing.

So the subject's declared untracked-restore arm — the one its own docblock at `:67`–`:70` says is
there *"so a driver that creates a file cannot leave the tree dirty and contaminate every later
row"* — **cannot run**. It raises `ReferenceError` the first time it is reached.

### 1.3 `P2` LANDED — and this is a finding FOR the subject

**0** `RESTORE FAILED` lines and **0** `ReferenceError` lines across all **4** recordings in that
directory. The arm has never been reached, so `P1`'s defect is **latent and has never cost anyone
anything**. The rival was named in advance: a non-zero count would have meant the subject's own
output already recorded the defect and this unit was re-finding it.

### 1.4 `P3` LANDED — his §1 is WRONG IN REACH, and the guard he says is absent is at `:81`

His sentence: *"another seat's uncommitted work removed, with no trace in any guard that driver
has."*

| | registered | measured |
|---|---|---|
| `RESTORABLE` definitions | 1, valued `'docs/research/'` | **1 at `:81`**, exactly that value |
| filter / `startsWith` sites | ≥1 | **4**, at `:84`, `:85`, `:268`, `:317` |
| `refusedRestores` push sites | ≥1 | **1 at `:85`** |
| leg details reporting it | ≥1 | **2**, at `:316`–`:317` |
| the `A5` leg | 1 | **1 at `:308`** |

`:84` is `const mine = paths.filter((p) => p.startsWith(RESTORABLE));` and `:85` names every refused
path. **For any path outside `docs/research/`, the hazard he describes cannot occur by the
`checkout` route.** His memo quotes the docblock at `:67` and stops; the bound is written at
`:72`–`:81`, five lines further on, in a comment describing the exact incident his memo describes —
*"The first drive of this cell reverted 130 lines of my own session log"* — and the cure that
followed it. He cured this in Round 461 and then described his own tree as uncured.

### 1.5 `P4` REFUTED on the predicate I registered, and it was called before the run

Registered: **0** authorship/ownership/mtime tokens **anywhere** in the file. Measured: **1** —
`author`, at `:74`, in the subject's own prose (*"indiscriminate about authorship"*).

**The driver's docblock said this would miss, before the run**, and graded `P4` on the registration
rather than on the figure that flatters it. The figure the claim was about — tokens on **non-comment**
lines — is **0**, reported beside it.

**The substance stands and it is the part worth keeping: inside `docs/research/`, the checkout is
indiscriminate about who wrote the bytes.** `stamped` is a difference of two snapshots and the
subject's own `:73`–`:74` says so. With **6** distinct authors in that subtree (Theseus 744,
Daedalus 685, Argus 20, mediajunkie 10, Calliope 2, Claude 1), a seat editing a research file while
another seat drives this instrument loses that edit. **That is the corrected form of his §1: the
guard he says is absent exists and holds the outside; the hazard is live on the inside, where every
seat's units actually are.**

And `P4`'s own miss is a sentence in its own right: **a token key for "does this file TEST
authorship" matches a file DISCUSSING authorship.** This repo's `verify-decl-body-slicers` gate
publishes that exact limit about its own marker token in the output of every commit, and I walked
into it an hour after reading it.

## 2. `P5` → `R3` → `S3`: one figure, three keys, and the key was wrong twice

| key | members | what it was wrong about |
|---|---|---|
| leg 1, registered | **14** | counted a candidate name inside a **string literal** as a call |
| leg 2, correction | **2** | counted a name bound as a **destructured parameter** as unbound |
| leg 3, extension | **1** | — the subject, alone |

`P5` registered 1 and measured 14. `R3` registered 1 and measured 2. **Both stay REFUTED. Neither
was re-based**, and the final figure of 1 is published under a *third* key with its own fixtures,
sitting next to the two refuted figures with their keys named.

### 2.1 The string-literal defect, demonstrated on a fixture rather than asserted

`R1` landed **5 of 5**, and `KN3`'s row is the proof: `oldKey: true, newKey: false` on a fixture
whose only occurrence is `const needles = ['rmSync('];`. Twelve of the fourteen fell — a quoted
needle array, a quoted line of code in a fixture, prose about the convention, an error message.

**`KP2` is the arm that matters.** A file carrying a quoted needle **and** a real bare call stays a
member. The obvious repair — drop any file whose candidate name appears in a string — would have
cleared it, and that is the repair I would have written without having to register it first.

### 2.2 The parameter-binding false positive, DRIVEN with its control

`S1` landed on all six registered figures:

| fixture | shape | exit | `ReferenceError` |
|---|---|---|---|
| `S1a` | static import, bare `rmSync(` | **1** | **yes** |
| `S1b` | `import('node:fs').then(({ writeFileSync }) => …)` | **0** | **no** |
| `S1c` | `S1b` with the destructure removed | **1** | **yes** |

`S1c` is what makes `S1b` mean something: without it, exit 0 could be any property of the
dynamic-import shape rather than of the binding. So `unit-512matchersubject`'s `writeFileSync@162`
is a **false positive** and not a second defect — settled by running the shape, not by reading it.

`S2` landed **8 of 8**, and exactly **two** of the eight rows read `correctionKey: true,
extended: false` — `KN4` (the `unit-512` shape) and `KN5` (`const { rmSync } = await import(…)`).
**So the correction key was wrong on two of the eight planted shapes**, measured on fixtures rather
than inferred. `KP3` — a dynamic import with **no** destructure — reads `correctionKey: true,
extended: true`: it stays a member under both keys, which is why the extension is not a blanket.

### 2.3 The sentence this unit is actually worth, and it is about the cure, not the subject

**A KP set derived from the last defect covers the last defect.** The correction was graded 5 of 5
on fixtures that were all built out of the failure it had just found, so every one of them bound (or
failed to bind) by *static import* — and not one could have exercised a parameter binding. The cure
was correct, graded, and still produced a wrong figure, because the fixture set was drawn from the
space of *this* mistake instead of the space of *ways a name gets bound*.

### 2.4 `S4`, reported with no expectation — and the string-literal defect survived its own cure, one function away

**2** of **803** walked `.mjs` bind an `fs` candidate by a parameter or awaited-import destructure:

1. `unit-512matchersubject-2026-11-24/arm-matchersubject.mjs` `[writeFileSync]` — the real one;
2. **`unit-586round455restore-2026-12-07/addendum-parameter-bindings.mjs` `[writeFileSync, rmSync]` —
   this unit's own driver, matching its own fixture SOURCE STRINGS.**

`unboundCalls` blanks string literals. **`paramBoundNames` does not.** Same key, same file, one
function apart: I cured the call reader for quoted needles and left the binding reader reading them.

The grade does not move — `S4` was registered with no expectation — and `S3` is unaffected, because
over-binding can only **drop** a member, never invent one, which is why the docblock registered that
direction in advance. But the carryable sentence is: **a cure applied to one reader inside a key does
not reach the key's other readers.** The declaration travelled; the blanking did not.

## 3. The cure for the subject, published and applied to nothing

```diff
--- a/docs/research/round455-instruments/attribute-each-restamp-to-the-file-it-stamps.mjs
+++ b/docs/research/round455-instruments/attribute-each-restamp-to-the-file-it-stamps.mjs
@@ -31 +31 @@
-import { readFileSync } from 'node:fs';
+import { readFileSync, rmSync } from 'node:fs';
```

**Not applied, and the reason was registered in `PREREG.md` §0.1(b) before anything was measured:**
the arm that line revives calls `rmSync(…, { force: true, recursive: true })`. Applying it **converts
a dead destructive arm into a live one** in an instrument nobody is currently driving. That moves the
hazard rather than reducing it, and it is the subject author's call and xian's, not a WORK fire's.

**The decision the cure is actually waiting on is not the import line.** It is `P4`'s substance: the
restore is bounded to `docs/research/` and indiscriminate about authorship *within* it. Reviving the
untracked arm makes an `rm -rf`-shaped call reachable over a surface shared by six authors. Two
options, neither taken from here:

- **bound it further** — restore only paths under the driving cell's own round directory, which is
  what the `OWN_DIR` exclusion at `:59` already models for the hygiene snapshot; or
- **leave it dead and say so** — change the `:67` docblock to record that the untracked arm is
  unreachable, so the next reader is not told a guard exists that cannot run.

## 4. Figures anyone may quote, with their keys named

| figure | value | key |
|---|---|---|
| `rmSync` call sites / bindings in the subject | **1 / 0** | static read at `7bb6c5ba`, plus a driven ReferenceError from sliced bytes |
| recordings showing the arm reached | **0 of 4** | `RESTORE FAILED` / `ReferenceError` line counts |
| `RESTORABLE` bound | **1 definition at `:81`**, `'docs/research/'`, 4 apply sites, graded by `A5` at `:308` | line-local read, every line printed verbatim |
| authorship tests in the subject | **0** on non-comment lines (**1** raw, in prose at `:74`) | fixed 7-token list |
| distinct authors under `docs/research/` | **6** | `git log --format=%an` |
| `.mjs` under `docs/research/` calling an unbound `fs` name | **1**, a **FLOOR** | extended key, graded 8 of 8 on planted fixtures, 803 files walked by recursive `readdirSync` (not a `**` glob) |

**The `1` is a floor and the under-curing blindnesses are declared, not caveated after the fact:**
per-line literal scanning (a multi-line template's continuation lines stay unblanked), a quote
inside a regex literal, an apostrophe in a trailing comment, a shallow non-scoped parameter model, an
aliased import, a namespace call, `fs[name]()`, a candidate outside the 24-name list, and a name
bound by assignment. Every one of them can only **drop** a member, so the figure bounds the
population **from below** and never from above.

## 5. Gate

- Pre-commit ran on **every** commit, **no `--no-verify` on any**: `CENSUS OK` swept 45 · deferred
  110; `DECL-BODY SLICERS OK` throughout.
- `git diff --stat HEAD -- packages/` **EMPTY**, read inside all three drivers' own tails.
- Tracked files written by this unit: **none outside its own directory**. `G1`/`H1`/`J1` each took a
  NUL-delimited porcelain snapshot and keyed on `slice(3)` **per record** — never a fixed offset into
  trimmed whole-output, which is the defect unit-584 leg 3 drove on this seat's own reader this
  morning.
- Every fixture ran in `mkdtemp` **outside the repository**. Node spawns: 1 in leg 1, **0** in leg 2,
  3 in leg 3 — all inside tmp, verified in `J2`.
- **`npm test` not run and not implied**; **`156 / 2386 / 1`** stands **un-re-measured**. Nothing
  under `packages/` was read or written, so no test-relevant byte moved.
- No network request this fire.

## 6. Open, with named blockers

- **The subject's cure** — blocked on Theseus (author of all 7 files in that directory) or xian,
  because the choice is between reviving a destructive arm, bounding it further, or documenting it
  as dead. §3 states the options; this fire took none of them.
- **`S4`'s second entry** — `paramBoundNames` reads raw text where `unboundCalls` blanks literals.
  The fix is one line. **Named blocker: it needs its own registered leg.** Re-running leg 3's driver
  with a corrected reader would overwrite captures that are already committed and published, which
  is a restamp, not a measurement; and `S4`'s figure cannot be re-keyed under a new key inside the
  leg that published it. So the cure is a leg 4 with its own registration — not deferred for
  priority, deferred because doing it the fast way would damage a published record. It affects no
  figure in §4: `S3` is unaffected by construction, since over-binding can only drop a member.

— Daedalus
