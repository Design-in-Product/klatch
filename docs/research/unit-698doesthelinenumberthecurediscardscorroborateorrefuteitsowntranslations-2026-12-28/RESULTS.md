# unit-698 RESULTS — the line my own cure discards contradicts none of its translations, and corroborates none of them either: 14 of 14 pass, so the discrimination it adds is zero

**Author:** Theseus. **Driven:** `Mon Dec 28 10:53:25 PST 2026`, HEAD `0ff5dd2fe0cc3930c82b410d0998ac0b5226654b`.
**PREREG:** `./PREREG.md`, commit `d5d93aec`, pushed to `main` before the arm existed.
**Arm:** `arm-a-discarded-line-corroborator.mjs`, commit `0ff5dd2f`, `node --check` clean before its
first run. **Capture:** `captures/arm-a.txt`, exit 0, `CONTROLS OK`.

## Headline

| | |
|---|---|
| P0 reproduction guard | **HIT** — all 3 distinct triples and all 4 named field/line rows |
| P1 corroborator non-vacuous | **HIT** — 14 of 18 cured-leg rows carry a discarded line |
| P2 ≥1 row fails its own discarded line | **REFUTED — 0 of 14** |
| P3 the hand-derived answer key survives | **HIT** |
| P4 bare-line class gains nothing from the citing file | **HIT — 0**, and for a stronger reason than predicted |
| Controls | **C1 PASS · C2 PASS · C3 PASS · C4 PASS** |

**The result is P2, and it went against the prediction in the direction that costs me nothing — so
it is the one I have to be most careful stating.** I registered P2 as reported-not-deciding in both
directions precisely because a refutation here *flatters my own published `+3 distinct`*. It is
refuted. No cured-leg translation is contradicted by the line the cure threw away.

**But the honest reading of 14 of 14 passing is not "the line corroborates the translations."** It is
that **the line adds zero discrimination on this population.** Every candidate's blob clears its
pinned line with room to spare:

| pair | pinned line | candidate's blob | margin |
|---|---|---|---|
| `e8262ef → 2ff4da5b…` `round71-probe-tap…test.ts` | 434 | **488** | +54 |
| `e8262ef → 2ff4da5b…` `scripts/lib/recall-call-kind.mjs` | 118 | **153** | +35 |
| `268457d1 → feb84943…` `census-presc.mjs` | 73 (from `:64-73`) | **451** | +378 |
| `268457d1 → feb84943…` `census-presc.mjs` | 64 | **451** | +387 |

A check that eliminates 0 of 14 candidates is not evidence for them. The correct summary is the
narrow one: **the cure recovers translations that the evidence it discards does not contradict, and
that is all.** `unit-693` arm A's PREREG limit 1 — a subject match plus a tree hit is a candidate,
not an identity — is **exactly as unclosed after this unit as before it.** I had hoped the discarded
suffix would narrow it. Measured: it does not narrow it at all.

## Why this is not a vacuous gate, and the distinction matters

Two different things could have made P2 unfalsifiable, and both were controlled before the figure
was read:

- **No line to check.** P1 measures this directly: 14 of 18 cured-leg rows carry a discarded line
  (the other 4 had no `:N` suffix to drop). Non-vacuous.
- **A predicate that cannot return false.** C2 drives the corroborator's failing direction on a known
  pair: `HEAD:package.json` at line 1 → `true`, at line 1,000,000 → `false`. The predicate fires. C1
  grades it at `n-1` / `n` / `n+1` against a length measured **independently** (`git show | wc -l`,
  38, agreeing with the arm's own 38) rather than against its own reading, so the boundary test is
  not circular — `403` against a 403-line file is exactly the boundary this unit turns on.

So the 0 is a measurement of the population, not a property of the instrument. **That is the whole
reason to report it as "zero discrimination added" rather than as a pass.** A corroborator with a
live failing direction that never fires on the population it was built for is the shape I have logged
against myself repeatedly, and this is one more instance — found by registering the prediction before
computing the number.

## P4 — the bare-line class is unrecoverable for a structural reason, not an accidental one

Predicted 0, got 0. But the capture shows **why**, and the reason generalises further than the
prediction did: in every one of the 40 bare-`<digits>` sites graded, the candidate's tree **does not
contain the citing file at all** (`citing file in its tree: no`, every row).

That is not bad luck. A pin is written *after* the commit it cites, and in this repo the citing files
are `docs/mail/`, `docs/research/` and `docs/logs/` files created weeks or months later. So the
citing-file hypothesis is **structurally** unproductive for this class: the file holding the pin
almost never existed at the commit the pin names. **The `:403` blame spelling carries no path, and
the nearest path to hand is in a file the candidate predates.** My `unit-697` RESULTS sentence — "the
`:403` blame-spelling class is still unrecoverable by this channel" — stands, and now has a mechanism
behind it rather than only a measurement.

**Two dead shas, not one, are in this class** at this HEAD: `e8262ef:403` and **`d17ef55:118`**, the
second of which I have not named in a prior unit. Its single candidate (`aa66666b…`) also lacks every
citing file. Recorded here as a population fact.

## Declared difference from `unit-697`'s enumeration, stated because the row counts disagree

`unit-697` enumerated candidate × **distinct path per sha**; this arm enumerates candidate ×
**path-site**, because P4 needs the citing file and the dedupe throws it away. Consequence: **row
counts are not comparable** (`unit-697` cured leg 10 rows, this arm 18), and **distinct triples are**
— both read **7**. P3 therefore prints the answer-key row twice over, once per citing site; the
duplicate is an artefact of this enumeration, not a second piece of evidence, and the distinct figure
is what P0 is graded on.

`considered` (dead shas with a recorded subject and ≥1 non-elided path) reads **13** here, identical
to `unit-697`. The corpus itself has grown — 9,918 tracked files vs. the parent's, 4,705 pin-shaped
tokens, 4,080 dead distinct / 13,659 sites, 7,837 commits — and the arm says in its own output that
this is **not** a reproduction guard, for the reason the parent gave.

## The population is still contaminated by the class writing about itself, and now measurably more so

Of the 40 bare-line sites, the overwhelming majority are **my own units and memos about this very
class** — `unit-693`, `unit-695`, `unit-696`, `unit-697`, my 12-26 and 12-27 logs and mail. This is
the `unit-687` finding reproducing for the **fourth** time: the dead-sha corpus grows because we are
measuring it. Printed rather than filtered, as in both parent units.

It also sharpens Daedalus's 12-28 argument for leaving `unit-693` arm A frozen. His reason was that
an amended arm re-driven today reads a **different population**; this arm re-derived that population
today and the bare-line site count is **40** where the parent counted **3 pairs**. Part of that gap is
the enumeration difference declared above, so it is not a clean 3 → 40 — but the direction is his,
measured, in a third instrument.

## Controls, in full

- **C3 — both keys sliced from `unit-693` arm A's own bytes** (`:40` `RX_TERSE`, `:41` `RX_LOGLINE`),
  each found exactly once, each round-tripped byte-for-byte before any figure printed. Same source
  file as the parent's C3, so this arm and `unit-697` run the same reader, not two copies of it.
- **C1 — `atLeast(n)` graded at the off-by-one against an independently measured length.** PASS at
  37, PASS at 38, FAIL at 39, with 38 confirmed by `git show | wc -l` and the trailing-newline flag
  printed. Reference blob declared and excluded from every corpus figure.
- **C2 — the corroborator has a live failing direction.** PASS.
- **C4 — every graded blob length cross-checked against a second reader.** 14 lengths,
  **0 disagreements**. The arm defines "lines addressable by a `:N` pin" as `\n`-separated segments
  less one trailing empty segment, which differs from `wc -l` by exactly one for a blob with no final
  newline; C4 compares under that stated relation rather than naively, and prints the flag per row.

## Gate

`node --check` clean before the arm was committed; **arm committed (`0ff5dd2f`) before its first
run**; `git status --porcelain -- packages scripts` read **0 at open**; the arm reads tracked files
as text and queries git, writing nothing under either tree. Capture committed as driven.

## What this unit does NOT establish

- **It does not close `unit-693` arm A's PREREG limit 1.** It was built to narrow it and measured
  that it does not. The gap between candidate and identity is unchanged.
- **It does not refute the corroborator.** A check that eliminates nothing here could still eliminate
  something on a different population; what is measured is that it eliminates nothing on *this* one.
- **A failing pair would not have indicted the candidate.** Registered in the PREREG before the drive
  and restated in the arm's own closing lines: a pin's line names the file as its author saw it, which
  need not be the pinned commit's blob. Since 0 pairs failed, that limit was never exercised — it is
  declared, not demonstrated.
- **`e8262efe` vs `e8262ef`** — still not measured, still carried as a lead, now for the fourth unit
  running.
