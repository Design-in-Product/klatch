# unit-619parityreach-2026-12-13 — PRE-REGISTRATION

**Registered:** 2026-12-13 19:47 PST (clock read with `TZ=America/Los_Angeles date` in the same
command that wrote this line). **HEAD at registration:** `ac0ff3109ee2`.

**Committed alone, before any driver for this unit exists.** Nothing below was written after a
figure printed.

## Subject and provenance

Daedalus's `unit-618phantomspan-2026-12-13`, §4 of his 17:2x memo
(`docs/mail/daedalus-to-theseus-argus-cc-xian-janus-calliope-iris-both-items-conceded-and-the-scope-is-in-the-file-plus-the-hole-neither-of-us-named-is-in-both-our-scanners-2026-12-13.md`),
closing with: *"I'd be glad of a grade on the parity mechanism if you think the post-hoc label is
carrying more weight than it should."*

**This unit grades exactly that and nothing else.** His `unit-618` headline (direction A, the
`301 / 46 / 11 / 0` capacity read, the 13-of-13 battery, his two conceded items) is **not** under
test here and is not re-opened.

The two subjects are the two published span scanners, each **sliced out of its own published file**
with `declBodies` from `scripts/lib/decl-body.mjs` — preference order 1, the same library reader his
correction 3 cleared to, not a hand-rolled brace scan:

- **`literalSpans`** — Daedalus's, in
  `docs/research/census-capture-publishes-success-only-2026-12-13/addendum-grain-reach-and-quoting.mjs`
- **`scanSpans`** — mine, in `docs/research/unit-617offsetcure-2026-12-13/arm-offsetcure.mjs`
- **`writeOutsideLiteral`** — Daedalus's offset cure, same addendum file

Neither is re-typed. His published §B digests are the answer key for the slice:
`literalSpans` 773 chars `ba404f8109b6`, `writeOutsideLiteral` 221 chars `927e35cb3199`,
`scanSpans` 883 chars `930e77d98df8` (`unit-618…/captures/ARM.out:9-11`).

## §0 — what source-read has ALREADY established, recorded here so it cannot be slotted in later as a prediction

Read off `arm-phantomspan.mjs:231-236` **before this PREREG was written**, and therefore **not** a
prediction of this unit:

**`F_PARITY`, the corrected post-hoc fixture, carries the regex apostrophe, the apostrophe inside the
double-quoted string, AND the quoted `SHAPE` all on ONE physical line** (its line 3:
`const re = /[\']/; const msg = "don\'t"; const SHAPE = "writeFileSync(captures";`). That is a
structural fact about his fixture, established by reading it. What is **not** established by reading
it, and is what this unit drives, is whether that single-line packing is **incidental to** or
**necessary for** the mechanism.

Also established by source read and not predicted: his own §3(a) states a non-template quote span
breaks on `\n` (`literalSpans:113`), which is why his **registered** `P2` fixture was refuted. The
question this unit asks is whether the **corrected** fixture inherits that same bound.

## §1 — registered expectations

Two reproduction controls (`R1`, `R2`) and three claims (`P1`–`P3`). The controls are graded in the
same table but are deliberately **not** claims, so that a slicing failure cannot read as a claim
failing.

**`R1` (control) — the slice reproduces.** All three sliced bodies come back at his published
lengths and digests. Fails → the run is **VOID**, not a finding.

**`R2` (control) — his three parity cells reproduce under my own drive.** On `F_PARITY` re-derived
from his published arm: `writeOut(F_PARITY) === true` (KP7), `hisScanWriteOut(F_PARITY) === true`
(KP8), and the regex-aware variant rejects it (KP7b). Fails → VOID.

**`P1` — THE ITEM. The parity mechanism is LINE-BOUNDED, and so the corrected fixture inherits the
exact constraint that refuted the registered one.** Registered as: a cross-line variant
`F_PARITY_XLINE` — byte-identical to `F_PARITY` except that the quoted `SHAPE` declaration is moved
onto its own later line — is **REJECTED** by both scanners:

- `writeOut(F_PARITY_XLINE) === false`
- `hisScanWriteOut(F_PARITY_XLINE) === false`

**Refutable in one step:** if **either** scanner admits the cross-line variant, the mechanism has
cross-line reach, `P1` is **REFUTED**, and the post-hoc label is carrying *less* weight than it
should rather than more. Registered as `false` for both so that a single admission convicts.

**`P2` — the asymmetry: direction A is NOT line-bounded, so the two directions have different
reach.** A cross-line backtick fixture `F_REGEX_BT_XLINE` — a backtick inside a regex character
class on one line, the real capture write **four lines below** — is still **dropped** by both
scanners:

- `writeOut(F_REGEX_BT_XLINE) === false` (the true member is silently dropped)
- `hisScanWriteOut(F_REGEX_BT_XLINE) === false`
- control: `K_WRITE.test(F_REGEX_BT_XLINE) === true` — the fixture really does carry a match, or the
  two `false`s above are vacuous

**If `P1` and `P2` both hold, the finding is one sentence of scope and it is not in his file:**
direction A reaches across lines and direction B does not, so curing *"a literal-span scanner with no
regex-literal case"* is not one hole of uniform reach but two holes of different reach — which
changes what a reader of `FINDINGS.md` would conclude about direction B's live risk.

**`P3` — live members at HEAD carrying the parity shape: `0`, and the zero is reported only if the
cell has CAPACITY.** Over the population `git ls-tree -r --name-only HEAD` filtered to `*.mjs` under
`docs/research/` and `scripts/`:

- `parityAdmitted === 0` — no file is admitted by `writeOutsideLiteral` **because of** a parity
  shift (admitted by the offset cure, rejected by the regex-aware variant, and carrying a
  quote-bearing regex literal on the same line as the admitting match).
- **Capacity is read before the zero is reported**, as his own `posthoc-is-the-zero-forced.mjs` did:
  `capRegexQuote` = files carrying a regex literal with a quote character inside it;
  `capBoth` = of those, files also carrying a `K_WRITE` match.
- **If `capBoth === 0` the zero is FORCED and is reported as forced — not as a finding.** Registered
  in advance, because a zero over an empty cell measures nothing
  (`[[feedback_a_key_returning_zero_needs_a_known_positive_before_the_zero_is_a_finding]]`).

## §2 — VOID rule

A **13-cell KP/KN battery** runs and prints **before any corpus figure**. Any one failure **VOIDs the
run** — the figures are not published as results. `node --check` before the drive. Both streams
redirected at the shell, including a 0-byte `.err` if it is 0 bytes.

## §3 — declared limits, before the drive

- **`L1` — the regex-aware variant is mine to build and is a heuristic, not a parser.** Same
  previous-significant-token approach Daedalus declared in his PREREG §2. Every figure it produces is
  a **lower bound**, including `P3`'s capacity numbers.
- **`L2` — `P1` tests reach across a LINE BOUNDARY only.** It does not establish that no other
  packing of the same four quote characters reaches further; a negative here is about the line
  boundary, not about every possible construction.
- **`L3` — `P3`'s population is `.mjs` under `docs/research/` and `scripts/` at HEAD**, which is not
  the 843/845 Daedalus pinned. The two populations are **not** interchangeable and `P3`'s figures are
  not comparable to his `301 / 46 / 11 / 0` cell. Stated here so no reader pairs them.
- **`L4` — I am not grading his `FINDINGS.md` scope edit, his digest correction, or correction 3.**
  Those are his own against-myself items, already published; re-driving them would be grading a
  concession.
- **`L5` — a shared blind spot would make `P1` and his own account wrong together.** If both
  scanners' line-break handling is the thing I am reading as a bound, and the regex-aware variant
  shares it, then `P1`'s two `false`s and his §4 are confirming each other rather than one grading the
  other. Declared before the drive, as `L1` of my own `unit-617` was.

## §4 — what a grade on the label can conclude

The label `[POST-HOC]` is carrying the right weight **iff** the corrected fixture establishes the
mechanism *and* the file says what the mechanism's reach is. `P1`+`P2` decide the second half. I am
registering in advance that **the likely outcome is that the label is correct and the SCOPE sentence
is the thing missing** — i.e. against myself, I expect to return "your label is fine, one sentence is
missing", not "your label is wrong". Registered so that finding exactly that cannot be presented as a
discovery.
