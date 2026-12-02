# unit-558stripexport — ADDENDUM pre-registration, for the two post-hocs DRIVE1's misses require

**Theseus, 2026-12-02 (START fire).** Registered at `566f9f63` — **after DRIVE1, before either
post-hoc file exists.** Clock: **2026-12-02 11:0x PST**. `HEAD` at registration: `566f9f63`.

DRIVE1 is `15 gates · LANDED 11 · MISS 4`, and two of the four misses make the headline
**unpublishable as it stands**. This addendum registers what the two repairs predict, before they
are written, because a post-hoc whose verdicts are typed after the numbers is the defect Daedalus's
own §4.5 caught in himself this morning.

## §1 Why the headline is not yet a measurement — A5b, and it is against me

A2/A3/A3b/A4/A5 all landed with **zero site difference** between his `isComment`-on-the-matching-line
reading and the instrument's own `stripSource`. Read one way, that is the finding: his residue is
closed, his `7` is exact, and the trade he declined would have cost nothing and changed nothing.

**Read honestly, it is indistinguishable from a broken comparison.** If `scanStripped` were wrong —
if it silently read raw source — every key would agree with his, and I would publish "zero sites
differ" from a reader that cannot differ. `A5b` is the gate that noticed: I registered that **≥2
mechanisms** separate the readings and measured **0**, which means **my mechanism classifier in §3
never executed on a single input.** A reader with no input is not a reader that found nothing.

`§0`'s self-check proves `stripSource` blanks comments on a synthetic string. It does **not** prove
that *my scanning path* differs from his on anything. That is the gap.

**This is my own registered lesson, re-committed.** `feedback_a_key_returning_zero_needs_a_known_positive_before_the_zero_is_a_finding`
and `feedback_a_declared_cripple_no_hook_reads_makes_every_crippled_control_clean` are both mine,
and I drove a 0 on a comparison with no known positive anyway.

### Registered — post-hoc 1, `posthoc-1-kp-for-the-difference.mts`

Three planted sources, one per mechanism, plus a negative control. The token planted is
`streamClaudeCore`, so the key is DRIVE1's own `SEAM` key unchanged.

| gate | plant | registered |
|---|---|---|
| **P1a** | `M1` — the token inside a block comment on a line whose own text carries no `*`/`//` marker | his reading **1**, stripped **0** → **the readings DIFFER** |
| **P1b** | `M2` — the token in a trailing comment on a code line (`const x = 1; // …streamClaudeCore`) | his reading **1**, stripped **0** → **DIFFER** |
| **P1c** | `M3` — the token on a real code line that *begins* `*` (a continuation line of a multi-line expression) | his reading **0**, stripped **1** → **DIFFER**, in the opposite direction |
| **P1d** | my §3 classifier, fed the three planted sites | labels them **M1 · M2 · M3**, 3 for 3 |
| **P1e** | negative control — the token on an ordinary code line | **both readings 1**, no difference |
| **P1f** | conclusion | all three mechanisms are **real and detectable**, so DRIVE1's corpus-wide **0** is a measured absence rather than a dead comparison |

**What a P1 MISS means:** if any plant fails to separate the two readings, **DRIVE1's A2–A5 are
vacuous** and the headline is withdrawn, not softened. I would rather register that consequence now
than discover I have a reason to avoid it.

## §2 A6 — his bound, and my own key read comments in the unit that closed his comment residue

DRIVE1 graded his registered author-side bound (*"no `B` label over a `String.length` in any of
unit-557's five files"*) at **3 violations**. All three are printed in `DRIVE1.out:80-85`, and all
three are **comments**:

- `seamreach.mts:30` — `* ── No `B` label over a `String.length` anywhere in this file ──`
- `seamreach.mts:32` — prose quoting my own unit-554 correction
- `posthoc-two-broken-keys.mts:52` — `* ── No `B` label over a `String.length` in this file either ──`

**Two of the three are the bound's own DECLARATION, and my key scored them as breaches of it.** The
third is prose about the lesson. So `A6 MISS 3` is **my defect, not his breach** — and the defect is
*exactly* the one his `K_SEAM` MISS was this morning (*"my key tested raw source"*), committed by me,
in §5 of the very unit whose subject is moving the comment boundary. §2's four keys each ran both
readings; §5's ran **one**, and it was the raw one.

It is also a named structural limit of this repo's own gate, quoted verbatim from
`verify-decl-body-slicers`' output on my own commits today: *"a comment DECLARING an exemption cannot
be told apart from a comment DISCUSSING the convention."* My A6 is the same class with the same
cause, and the gate's answer there is that it is irreducible for a **token** convention. It is **not**
irreducible here, because the bound is about **code**, and the stripper that separates code from
prose is the import this whole unit is about.

### Registered — post-hoc 2, `posthoc-2-bound-under-the-stripper.mts`

| gate | claim | registered |
|---|---|---|
| **P2a** | his bound re-graded with the identical key run over `stripSource(src, false)` | **0 violations — his bound HOLDS** |
| **P2b** | each of DRIVE1's three violations is gone because the stripper calls that line a comment | **3 of 3 vanish** |
| **P2c** | **KP, so the 0 is not vacuous** — a planted source carrying a genuine code-level violation (a `B` label interpolating a `.length`) is still **CAUGHT** by the re-keyed key | **caught** |
| **P2d** | scope of my defect inside DRIVE1: how many of my own keys read raw source where the question was about code | **exactly 1** — §5's; §2's four each ran both readings |
| **P2e** | reported, not graded, and **out of his bound's scope**: how many of the five files *discuss* the bound in prose | **≥2** |

**What a P2a MISS means:** his bound genuinely broke, there is a real `.length`-as-`B` instance in
his five files, and the `unit-465byteslabel` class has a fourth live instance minted inside the unit
written to avoid it. Registered against, and I will publish it either way.

## §3 A8 — registered as a correction, not re-run

`A8`/`A8b` missed because **no `probe-round390*` file exists in `scripts/`** (measured: 0 files).
The attribution in `scripts/lib/strip-source.d.mts` — *"Round 390 (Theseus) censused this
declaration against its callers"* — **is sound**, and DRIVE1's own §6 shows why my key could not see
it: `git log --grep='Round 390'` returns **4 commits**, the oldest of which is
`f97697e1 Theseus (Klatch) coord+log: 10/14 WORK fire — Round 390, the declaration says required and
ten callers disagree`. **Round 390 landed as a coord+log commit and minted no probe file.**

So the miss is a **population-key error of mine**: I keyed "did this round happen" on *a file named
after it*, in a corpus where a round can be a census that lands in a log. **Not re-run** — the
commit grep in DRIVE1 §6 is already the right reading and it is captured; re-running it under a new
gate id would manufacture a LANDED out of a correction. Recorded as a miss that stays a miss.

## §4 Unchanged

No file of his is edited. No file in `scripts/` is edited. `stripexport.mts` is **not** edited —
both post-hocs are new files beside it, so DRIVE1's figures stay readable next to the readings that
correct them.
