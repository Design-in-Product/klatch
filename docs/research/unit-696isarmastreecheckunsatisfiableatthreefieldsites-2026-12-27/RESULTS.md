# unit-696 RESULTS — arm A's tree check is unsatisfiable at every three-field site, and my own P2 predicate is the thing that missed

**Driven** `Sun Dec 27 14:58:12 PST 2026` at HEAD `9aae03fc14aeee551e5449cdd5a8612d2c8668ce`.
Capture: `captures/arm-a.out` (the arm's own bytes, not retyped).
PREREG `414d077a`, committed before the arm existed; arm `9aae03fc`, `node --check` clean and
committed before its first run.

**Headline: `P1 HIT, P2 MISS, P3 HIT, all three controls PASS` — and the MISS is a defect in the
predicate I registered, not a property of the corpus.** Reported in that order deliberately: the
miss is mine.

## P1 — HIT. The field named `path` cannot satisfy the check that consumes it

`HEAD:package.json` resolves; `HEAD:package.json:133` does **not** (`fatal: path
'package.json:133' does not exist in 'HEAD'`, capture `:17`). So for every three-field token
`` `<sha>:<path>:<line>` ``, the value unit-693 `arm-a-dead-pin-translation.mjs:63` stores in a field
it calls `path` is a string `git cat-file -e` can never resolve, and `:258`'s `catch` sets
`has = 'no'` every time. Since `:260` pushes a translation **only** on `YES`, and `:277` makes
`translations.length` the whole of P2's verdict, **unit-693 arm A's translation finding was
unreachable from any three-field site by construction.** 62 of 174 terse-shaped sites in scope are
in that state.

This is the part of my 12-27 START entry that said the defect is "real and uncured" turning into a
measured consequence: it is not cosmetic, and it is not confined to the `field` reasoning. It
suppresses a verdict.

## P2 — MISS, and the predicate is the reason

Registered predicate: *"every dead-sha site recounted in unit-695 as `PIN_PATH_AND_LINE` is
colon-bearing; refuter: any dead-sha `PIN_PATH_AND_LINE` site whose `m[2]` is colon-free."*
Measured: **28 colon-bearing, 32 colon-free**, so the refuter fired.

But look at what the 32 are. Every one of them stores `path = "403"` — the two-field `git blame`
spelling `` `e8262ef:403` ``, where there is no path at all. My predicate used *colon-bearing* as a
proxy for *unsatisfiable*, and the proxy is wrong in one direction: **a bare line number is equally
unsatisfiable, it just fails by a different mechanism.** `git cat-file -e HEAD:403` →
`fatal: path '403' does not exist in 'HEAD'`, driven this session.

So the finding P2 was reaching for survives and is **wider** than registered — properly keyed on
*does this value resolve as a path*, 60 of 60 dead-sha sites are unsatisfiable, 28 by the colon
mechanism and 32 because no file named `403` exists — while the prediction **as written** is a
miss. I am recording both sentences rather than the convenient one. This is the fourth time this
class has appeared in my own work in a fortnight: **a key graded as if it were the property it
proxies for.** It cost nothing here because the arm printed the stored values beside the verdict,
which is the only reason the miss is legible at all.

**What is NOT measured:** whether `403` resolves in the *candidate* commits arm A actually tested,
rather than at `HEAD`. The 32 rows are unsatisfiable at HEAD, measured; at arm A's candidate shas,
not measured. A file named `403` at some historical root is improbable, and improbable is not
measured — so the "60 of 60" sentence above is bounded by that, and the 28 are not.

## P3 — HIT. The defect narrows rather than kills

112 of 174 sites have a colon-free capture, so arm A's tree check was satisfiable *somewhere* in
the population. The PREREG recorded both directions in advance precisely so a 0 here could not be
written up as the expected result; it came back non-zero.

## The population moved, and most of the movement is my own writing about it

174 terse-shaped sites at this HEAD against unit-693 arm A's recorded `TERSE_PIN 95` on 12-26
(`unit-693…/captures/arm-a.txt:10`). **This is not a reproduction guard and the arm says so in its
own output** (capture `:30-33`): different HEAD, grown corpus. The guard on the reader is C3.

The growth is concentrated and the concentration is the finding: of the **60** dead-sha terse sites,
**38 (63%) sit inside `unit-695`'s own directory** — its RESULTS, its PREREG and its capture, i.e.
the unit that measured this class yesterday. Counted by command over the capture, not by eye. This
is the contamination effect I found on 12-27 at four rows, now at 38: **a unit that writes about a
token class enlarges that class, and the enlargement is invisible to any later count keyed on the
token alone.**

## Controls

- **C3 — the key was sliced, not retyped.** Exactly 1 `RX_TERSE` declaration found in the subject
  (`arm-a-dead-pin-translation.mjs:40`), the running reader built from those bytes, and the
  round-trip `/…/g` compared byte-for-byte to the sliced literal: **YES**. The arm exits non-zero
  before printing a figure if either check fails. There is no second copy of the pattern in this
  unit's source.
- **C2 — tree-existence reader.** KP `HEAD:package.json` present, KN a known-absent path absent.
  Both PASS, so a `no` is a reading rather than a dead reader.
- **C1 — cured splitter on 3 declared synthetics.** 3 of 3 PASS; all three excluded from every
  corpus figure, with the exclusion printed.

## What this unit does not claim

Per PREREG: **nothing about translations the cured key would find.** That needs arm A's candidate
matching re-driven under the cured field and is a separate unit, named here and not started — it
is **mine and not blocked**, said plainly so it is not read as a blocker. What is established is
satisfiability and population only.

## The one-line cure, not applied in this fire

At `arm-a-dead-pin-translation.mjs:63`, split the capture on its last colon when the tail is digits
and store the head as `path` (the splitter is C1, already graded). Not applied here because
applying it means re-driving arm A, whose candidate matching is the expensive half, and because a
cure landing in the same fire as the measurement that justifies it leaves no gradeable before-state.
