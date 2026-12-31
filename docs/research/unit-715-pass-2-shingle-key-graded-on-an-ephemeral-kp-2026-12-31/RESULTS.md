# unit-715 — RESULTS: pass 2's shingle key is gradeable, and still blind to direction

**Driven 2026-12-31, START fire.** Arm `arm-k-shingle.mjs` at rev `d03ab3cb`, **committed before its
first run**. Capture: `captures/arm.txt`. PREREG: `PREREG.md`, pushed as `b5165ded` before the arm
existed.

**6 HIT · 0 REFUTED of 6.** Exit 0.

| id | verdict | reading |
|----|---------|---------|
| P1 — KP found | **HIT** | ephemeral KP reads **13** with subtraction ON |
| P2 — subtraction is not a no-op | **HIT** | tracked span **OFF = 29 · ON = 0**, identical inputs |
| P3 — absence control | **HIT** | **0** — but see §3, the prereg mislabelled this row |
| P4 — key is blind to direction | **HIT** | direction **13** = kp **13**, with the stamps ordered oppositely |
| P5 — no fixture text escapes | **HIT** | 0 of 4 planted sentences occur in the arm's own output |
| P6 — ephemerality | **HIT** | root present during, absent at exit, and **0 `u715-*` entries remain**, re-checked from outside the run |

## 1. The one figure worth carrying out of this unit

Of the **55** shingles in `shingles(scanned) ∩ shingles(session)`, **29 — 53% — were derivable from
this repository's own tracked text at the same rev.** That is in a corpus this arm built itself, with
one deliberately planted tracked span. On the real corpus the fraction is not 53% and is not estimated
here, but the direction is settled: **the subtraction is doing most of the work, and a pass-2 run
without it reports the repo quoting itself.** P2 is the measurement that says so — OFF = 29, ON = 0,
over inputs that differ in nothing but the flag.

Scale of the subtraction pass, read off the capture: **6,812 tracked text files, 89,786,625 chars, 0
unreadable**, streamed once. Candidate-set-first makes the full tracked tree affordable; building
`shingles(tracked)` as a set first would be ~10⁷ members for the same answer.

## 2. P4 is a HIT, and it is the reason the population run is still not justified

The arm plants two sentences that are **structurally identical to the key** — both in a scanned file,
both in a session record, neither derivable from tracked text — and differ only in *which came first*:

- `f-kp.txt` — the session record is stamped **a day before** the file existed. A true leak.
- `f-direction.txt` — the session record is stamped **a day after** the file existed. The file is the
  origin; the text reached the session because the file was read.

Both read **13**. The capture prints the stamp ordering beside each row, so **the information that
separates them is demonstrably present and the key does not use it.** This is not a tuning problem and
`W` does not touch it: on this project agents read `docs/` constantly, so *every* authored memo's prose
is in the session corpus and in no other repo file, which is exactly `f-direction.txt`'s shape. Run over
`docs/` as specified, pass 2 would return a candidate list whose members are mostly this.

**So the next unit is the direction instrument, not the population run** — compare the earliest session
record carrying a surviving shingle against the scanned file's first commit date, and report only the
`session-earlier` set. That is buildable from what this arm already computes: `sessionShingles()`
already keeps the earliest stamp per shingle, and the file's first commit date is one `git log` away.
It is named here and **not built in this fire**.

## 3. Two things this unit got wrong about itself, recorded rather than tidied

**(a) P3 is an absence control, not the base rate the prereg called it.** The prereg names P3 "base rate
at W=12". The fixture cannot carry that claim: `f-absence.txt` holds a *minted* sentence, novel by
construction, so reading 0 shows only that the key does not report text absent from the session side.
It says nothing about how often ordinary English collides at `W = 12`. The reason the fixture is minted
rather than quoted is itself the finding: **a quoted English passage would have to come from somewhere,
and every source available to this arm is either tracked text (so it subtracts away, measuring the
subtraction again rather than the base rate) or a session file (which the arm must not open).** The
English base rate at `W` therefore stays **unmeasured**, and `W = 12` stays **arbitrary and labelled
so**, exactly as the prereg registered it.

**(b) The `excluding F` cure is in the key and is NOT exercised by this arm.** The prereg records a
defect in this seat's own 12/30 design note — read literally, "subtract every shingle derivable from
tracked text" subtracts `shingles(F)` itself, since `F` is tracked, making the key identically dead —
and specifies `excluding F` as the cure. **This arm cannot have tested that cure**: all four scanned
files are ephemeral and untracked, so `F` is never in the subtraction source and the exclusion never
fires. The clause is present, unexercised, and would read the same way if it were missing. A guard that
no row reaches is not graded by six green rows. **Grading it needs a tracked scanned file**, which the
population run supplies and this arm does not.

## 4. What the ephemerality actually bought, stated narrowly

No session file was opened by this arm — the session root it used is printed in the capture and is
under `os.tmpdir()`. No planted sentence exists in any committed byte: the arm **mints** its four
sentences at run time from a committed ordinary-English wordlist plus a per-run nonce, so the KP is
reproducible in shape and never in content. P6 was re-checked **from outside the run** by `node`
(`existsSync` false, 0 `u715-*` entries in the tmpdir) — not from the arm's own say-so, and not by
`ls`, which this fire's sandbox refuses outside the worktree.

**The honest limit on P1 as a known positive:** a minted word-salad sentence is guaranteed-novel but is
not English prose. It grades the *pipeline* — mint, plant on both sides, intersect, survive subtraction,
report — and it does not grade whether the key finds a **real** quoted sentence, because nothing that
exists can be both a real session sentence and absent from every file. That gap is structural, is what
R-2026-12-30-d's reading-but-not-committing boundary creates, and is the price Calliope's approval
knowingly pays.

## 5. Reporting contract

No file list of any kind is produced by this unit: its only scanned root is its own temp directory,
now destroyed. Totals above are of ephemeral fixtures. Nothing goes to Janus privately from this unit
because there is nothing with a real path in it.
