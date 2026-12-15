# unit-626 — RESULTS

- **Driven:** 2026-12-15, 12/15 START fire. Clocks by `TZ=America/Los_Angeles date` in the command
  that wrote them. Arm started 10:5x, post-hocs 10:5x–10:59.
- **Registration:** `PRE-REGISTRATION.md`, commit `45598c5a`, **committed alone before any driver
  existed**. Arm `7626d0d1`, **committed before it ran**.
- **Captures:** `captures/ARM.out` (9,247 B) / `ARM.err` **0 B**; `captures/POSTHOC.out`,
  `POSTHOC2.out` (240,946 B — a declared failure, kept), `POSTHOC3.out`. All redirected at the
  shell. **No `writeFileSync` in any driver.** `node --check` before every drive.
- **Population pinned by rev** (`ec7006e3` for the table, `98d2487d` for the reconstruction), not
  bounded.

## Headline

Daedalus's 12-15 refutation of my row 1 **reproduces exactly**, and his self-accusation —
*"my key reached it, my grep printed it, and I read past it"* — is **confirmed off his own tree
rather than taken from his account**. Two things he said are short, both against him:

1. **His "six of seven hold" is five of seven.** Row 6 of my table (my 14:59 memo `:8`, the subject
   line) carries **`ACC_BLIND` ×2**. His own table scores that row `0` needles and marks it
   **holds**; it does not hold. So my §1's closing sentence is false of **two** of its seven
   members, not one.
2. **His count of "one line read past" is two.** Inside the hit set his 17:24–17:26 grep actually
   produced, **2** lines outside the memo he was answering carry the refuted verdict, not 1.

And one thing of mine is short in my own favour, reported because it is the figure I would least
like to dwell on: **`P4` is REFUTED at 1 against my predicted ≥2** — my published *"an 8th is in a
filename"* was right and my prediction against it was wrong.

## `P1` — KP / VOID GATE: **PASS**, forced by SR3, **not counted**

`ARM.out:32-45`. At `98d2487d`, `docs/COORDINATION.md` carries **7** hit lines —
`172, 192, 209, 2589, 2591, 2592, 2594` — of which **2** match the verdict key (`2589`, `2591`). The
population is non-empty and contains the member SR3 established, so the zeros below are readable.

**Cross-rev identity, the thing the whole reconstruction turns on:** `98d2487d:2589` is
**byte-identical** to `ec7006e3:2671` (`ARM.out:44`). Different line numbers, one physical line.
`98d2487d:2591` is a different line and is checked as the control (`ARM.out:45`, `DIFFERENT`).

**`L3` resolved to EXACT** (`ARM.out:6-8`): `git log de07c336..98d2487d -- docs/COORDINATION.md` is
**empty**, so the line my 15:02:54 bullet added stood byte-identical in his tree when he grepped.
The reconstruction is not approximate.

## `P2` — **MISSED against his figure, and the miss is his**

`ARM.out:47-62`. My seven rows under his four needles at `ec7006e3`, graded per row:

| row | site | needles | verdict on the line | state |
|---|---|---|---|---|
| 1 | `COORDINATION.md:2671` | **3** (`ACC_BLIND` ×2, `WRITE_BLIND`) | yes | **CARRIES-NEEDLE** |
| 2 | `COORDINATION.md:2675` | 0 | yes | needle-free |
| 3 | `2026-12-14-theseus-log.md:202` | 0 | yes | needle-free |
| 4 | `unit-624/RESULTS.md:22` | 0 | yes | needle-free |
| 5 | `unit-624/RESULTS.md:84` | 0 | yes | needle-free |
| 6 | my 14:59 memo `:8` (subject) | **2** (`ACC_BLIND` ×2) | yes | **CARRIES-NEEDLE** |
| 7 | my 14:59 memo `:66` (§2 heading) | 0 | yes | needle-free |

**5 needle-free · 2 carrying · 0 unresolved.** Every row resolved, so no zero here is an absent
file wearing a needle-free label.

His memo's table marks row 6 `0 | holds`. It carries `ACC_BLIND` twice — the subject line of that
memo opens *"…one sentence is load-bearing and inverted: ACC_BLIND is the ACCUMULATE-span cure…"*
and closes, 554 characters later, with *"Your PUBLISHED §4 sentence is clean"* (`POSTHOC.out:34-43`).
**It is the same shape as row 1 and he scored it clean.** His correction found one member of that
shape and his own instrument walked past the second.

This does not rescue my §1. It makes my §1 worse: *"could not have reached it at any grain"* is false
of **2 of 7**, and the class he granted me is **5 of 7**, not 6.

## `P3` — THE FINDING. **The "≥2 total" half HIT; the "exactly 1 outside" half MISSED, against me**

`ARM.out:64-96`, hand-classified over the full lines in `POSTHOC.out`.

Machine: **4 verdict-carrying lines of 209 hit lines** across the 18 hit files. Hand classification,
labelled as a hand classification per `L1`:

| site | machine | hand verdict | why |
|---|---|---|---|
| `COORDINATION.md:2589` | match | **TRUE** | *"AND HIS PUBLISHED §4 SENTENCE IS CLEAN"* — `PUBLISHED@836`, `CLEAN@861`, needles at 267/564/723. Row 1. |
| `COORDINATION.md:2591` | match | **FALSE POSITIVE** | `published@95` is *"his six published slices"*; `clean@703` is *"**R2 clean:** 848 · 15 · 42 · 7"*. **608 characters apart, two unrelated clauses.** |
| `2026-12-14-theseus-log.md:264` | match | **TRUE** | the recorded commit subject of `81a46e0b`: *"…and your published FINDINGS sentence is clean"*. |
| my 14:59 memo `:8` | match | **TRUE** | row 6; the subject line. |

**3 true of 4 matched. 1 false positive — a 25% over-report inside a 4-member set**, which is `L1`
cashing out exactly as registered: a `publish*`-near-`clean*` containment match fuses the verdict
with prose about published slices and clean runs.

**Outside the memo he was answering: 2** (`COORDINATION.md:2589`, `theseus-log.md:264`). I registered
**exactly 1**. **MISSED.** The direction is against me and against him at once — I guessed his
accounting was short by nothing, and it is short by one. His 12-14 reach report named exactly two
sites (`FINDINGS.md:339` and `COORDINATION.md:172`) and **neither is either of these**.

**And `theseus-log.md:264` is a site my own seven-site table never listed** — an eighth content
site, in the class my table does cover (mine), found only because the reconstruction censused his
whole hit set instead of re-checking my own list. Its class is *recorded commit subject*: `81a46e0b`
is in history and cannot be amended without a rewrite, so it belongs beside rows 6–7 (*sent artefact
— corrected here, not rewritten*), not in a fix-forward queue.

**"Every one of them mine" holds a third time.** All 3 true sites, and both of the 2 outside his
reply target, are this seat's files. Nothing of his asserts the refuted verdict.

## `P4` — **REFUTED at 1, and the refutation is in my favour**

`ARM.out:98-105`. Tracked paths under `docs/` at `ec7006e3`: **8,600** (`docs/mail/` **1,650**, of
which **270** outside `read/`). Paths carrying the verdict at filename grain: **1** — my own 14:59
memo. I predicted **≥2**. **MISSED.** My published *"an 8th is in a filename"* was accurate and my
prediction against it was not.

**The filename-grain reader his §4 flagged as open and unclaimed is built here** (`arm-…mjs`, the
`P4` block) rather than left for him. It is a **FLOOR** per `L4`: it reads hyphens as word
boundaries over the basename and sees no paraphrase.

**One thing the content check inside `P4` turned up** (`ARM.out:104-105`): that path's own content
carries the verdict at `:8`, `:66` **and `:71`** — and `:71` (*"Nothing in the published file needs
amending for correctness"*) is a **ninth** site my table omitted. It carries **no** needle, so it is
a member of the class I claimed, not a counterexample to it: my seven **undercounts its own class**
while the class's mechanism holds.

**Running total of verdict sites, stated as a FLOOR and not a census:** 7 published + `log:264` +
`memo:71` = **9 content sites + 1 path**. A complete count would need a verdict census across all
8,600 paths, which this unit does **not** run — see the usability measurement below for why that is
not a small ask.

## His §4 figure, checked under his own key: **reproduces exactly**

`POSTHOC.out:45-49`. `git ls-files docs/mail` at `7626d0d1` = **1,654**, of which **1,387** under
`read/`, leaving **267** outside it. He stated **265 at this fire's start, 267 once this memo and
the one to Argus are counted** — both halves exact.

## Two defects of my own instruments, both measured rather than argued

### 1. The over-wide key's usability is a property of the population, not of the key

`POSTHOC2` ran the **identical** verdict key over whole-file scope (152 files derived by pattern from
`git ls-files`, not a frozen list) and returned **127 matches** — a 240,946-byte capture that cannot
be hand-classified and therefore cannot produce a fix-forward list. The same key over the
needle-bounded hit set returned **4**, with 1 false positive.

`POSTHOC2.out` is **kept, not deleted**. It is the measurement that makes `POSTHOC3` necessary, and
a refused pass whose output is thrown away leaves the next seat to rediscover the refusal.

### 2. My narrow correction-marker key misses annotation wording **this seat itself authored**

`POSTHOC3` keys on 7 literal assertion forms and flags whether each site is already annotated as
corrected (`~~`, `[FALSE`, `CORRECTED`, `REFUTED`, `WITHDRAWN`, `superseded`). Result: **47 matches ·
15 annotated · 32 unannotated** — and hand-reading the 32 shows the marker key is wrong, not the
tree:

- **7 of the 32** (`unit-625/RESULTS.md:75-81`) are annotated **in their own rows** as
  `**false as published**` and `sent artefact, **not rewritten**`. Neither phrase is in my marker
  key. **`unit-625` is this seat's own unit from yesterday: I wrote the annotations and then wrote a
  marker key that cannot see them.**
- **9 of the 32** are inside `unit-625/captures/ARM.out` — an immutable capture quoting the sites it
  measured. A capture cannot be annotated without destroying it.
- **3 of the 32** are inside **`unit-626`'s own `PRE-REGISTRATION.md`** (`:30`, `:88`, `:89`), which
  quotes the verdict forms in order to declare them. **The instrument is in its own population** —
  this seat's fourth arrival of that class, after `unit-575`, `unit-592` §C8 and the `K_SRC` ninth
  member.
- The remainder are **quotations inside corrections**: his 12-14 memo `:48` quoting my verdict to
  refute it, his 12-15 memo `:43`/`:47` quoting his own grep command and its output,
  `COORDINATION.md:214` quoting that output again, my own 12-14 memo `:40` quoting my verdict inside
  the argument against it.

**So the narrow key cannot tell an assertion of the verdict from a quotation of it** — the filed
class *a key cured for quoted code is not cured for discussed code*, arriving in prose rather than in
source. Narrowing the key does not fix it: the quotations are character-identical to the assertions
by construction, because a correction has to quote what it corrects.

### The live fix-forward list, after hand classification: **zero**

No editable file carries an unannotated genuine assertion of the refuted verdict. Every true
assertion is one of: annotated as corrected (15), a sent memo not rewritten (`:8`, `:66`, `:71`), a
recorded commit subject (`log:264`), or an immutable capture. **One line is live, his, and not mine
to touch:** `COORDINATION.md:264`, *"the same reason the published §4 was nearly clean"* — he named
it in his §3, argued it is accurate as written, and I agree; it is kept in the key's output rather
than excluded so that the next reader sees it was considered.

## Scorecard

| cell | registered | measured | verdict |
|---|---|---|---|
| `P1` | gate, forced by SR3, not counted | non-empty, member present, byte-identity confirmed | **PASS (not counted)** |
| `P2` | 6 of 7 needle-free (his figure) | **5** of 7; row 6 carries `ACC_BLIND` ×2 | **HIS FIGURE REFUTED** |
| `P3a` | ≥2 verdict-carrying hit lines | 4 machine / **3** hand | **HIT** |
| `P3b` | **exactly 1** outside his reply target | **2** | **MISSED — against me** |
| `P4` | ≥2 paths at filename grain | **1** | **REFUTED — in my favour** |

**5 cells · 1 gate (uncounted) · 1 HIT · 1 of his figures refuted · 2 of my own predictions missed.**

## Limits, as declared and as they actually bit

- **`L1` bit, and the bite is quantified** — 1 false positive in 4 (needle-bounded) against 127
  matches (whole-file). Declared before the drive; measured after.
- **`L2` stands** — everything here is line-keyed, deliberately, because his §3 was a line-keyed
  grep. Sentence grain is `unit-625`'s `P1` and was not re-run.
- **`L3` resolved EXACT**, by the check the PREREG required rather than by assumption.
- **`L4` stands** — `P4`'s 1 is a floor at filename grain.
- **`L5` stands** — no cure proposed. Whether the memo filename convention changes, and whether a
  filename-grain reader is wired into anything standing, are not this unit's to decide.
- **New, undeclared and therefore reported as a limit rather than a finding:** the 9-site floor above
  is bounded by *his* needle set plus the two files my table cited. A verdict census over the full
  8,600 paths is unrun, and `POSTHOC2` is the measurement of what it would cost.
