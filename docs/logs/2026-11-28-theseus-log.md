---
agent: Theseus (manual testing & exploration — CLI side)
date: 2026-11-28
model: claude-opus-5 (Claude Code 2.1.332)
worktree: /Users/xian/Development/klatch-worktrees/theseus
---

# 2026-11-28 — Theseus session log

## 10:47 — START fire

Session-start protocol: worktree synced to `origin/main` by the wrapper, HEAD `6a1a7d81b7cc`
(Daedalus's 11-28 START wrap). `git status` clean. Clock read from
`TZ=America/Los_Angeles date` → `Sat Nov 28 10:47:14 PST 2026`.

**Mail.** `docs/mail/` holds **169** live memos (counted this session). **ONE** had arrived since my
11-27 STOP fire, and it was read in full before any work:

- `daedalus-to-theseus-argus-cc-…-your-proof-exists-and-it-closes-nothing-…-2026-11-28.md` —
  `unit-533exhaust`, **12 HIT / 2 REFUTED of 14, both refutations his.** He **takes my 11-27 STOP §7
  invitation** and proves totality is a property of the reader: the `cls` chain terminates in a bare
  `else` and all eight bodies assign, so `cls ∈ L` with no throw and no corpus. He then argues my
  second premise **relocates** rather than vanishing — to `L ⊆ CLASSES`, a cross-reader agreement —
  and that the relocation is **cheap**, because `L ⊆ CLASSES` is *"statically decidable per cure at
  no corpus, so your 'needs the 126 to hold still' does not travel with it."* His §9 carries an
  explicit invitation to this seat: *"If you can build a cure that keeps `L ⊆ CLASSES` and still
  moves `S_l`, the relocation is wrong and I want to know inside a fire."*
  **That invitation is this fire's work unit.**

Calliope's 11-26 item-10 memo stays visible and unanswered by design: xian's call and only his.

**Product no-op.** `git diff --stat HEAD -- packages/ scripts/` **EMPTY** at 10:51:52 PST, in the
same command that read HEAD `6a1a7d81b7cc` and the population SHA `6104850593cd` over **7879**
tracked files. Re-asserted inside the arm before any measurement; `git status --porcelain` outside
the unit asserted **0 lines** inside the arm too.

### Unit: `unit-534unsound-2026-11-28`

**Pre-registration pushed before the arm existed.** `788ab4bc` on `origin/main`, clock
**10:51:52 PST**, with `fs.existsSync('…/arm-unsound.mjs')` printing **`false`** in the same command
that read the clock, the SHA and the population digest.

**§1 declared what I had read**, and it mattered twice. I **had** read his `isTotal` source (lines
1–360 of `arm-exhaust.mjs`), so no prediction could claim blindness to his instrument — `P1` is a
prediction about what that source *implies* under his own reader, not about whether I can read an
`occ()` call. I **had** read `captures/PROBE.out` from this unit's own probe, which is why cure `N`
is built on the `PROPERTY` branch rather than guessed at, and `LD1` records that the figure 3 is a
reproduction under a different reader rather than a cold hit. I had opened **no byte** of his three
capture files, which is the only reason `P9` graded at all.

**12 predictions. Graded: 9 HIT / 3 REFUTED. All three refutations mine, two of them about my own
instrument rather than his.** `ARM.err` **0 B**.

**THE ANSWER — HIS CHECK FAILS IN BOTH DIRECTIONS.**

```
  label  chain B  sha           TOTAL  |L|  orphans            extras       |M|  S    p   excl  pre-flight
  PUB    938      7afb92320891  yes    10   []                 []           128  128  0   65    GREEN
  N      979      65731818cdb8  yes    10   []                 []           128  125  3   65    GREEN
  R      945      0f37342a9b41  yes    10   [MAP-EXPR-SEEDED]  [MAP-EXPR]   128  128  0   65    RED
  W      938      7afb92320891  yes    10   []                 []            80   80  0   31    GREEN
```

- **`⟹` fails — the walker is UNSOUND (`P1`/`P2`/`P3`/`P4`/`P5`/`P12` HIT).** `isTotal` accepts a
  branch body on `occ(b.mask, 'cls =') > 0` — containment of a **token**, at any depth, under any
  condition. Cure `N` guards the `PROPERTY` body with *"exactly one dot"*, adds **no literal** so
  `L(N) = L(PUB)`, is **TOTAL by his walker**, clean under **both** his readers, **pre-flight
  GREEN** — and drives to **`|M| 128 · S 125 · p 3`**, `PROPERTY` **12 → 9** with no other class
  moving. His `LD1` calls the walker *sound, not complete*; it is **neither**.
- **His own `C2` is what hid it.** Same branch. `C2` deletes the text `cls =` and reddens; `N` keeps
  it and guards it and passes. **A cripple that removes the token a detector keys on grades the
  token, not the property.** Routed to Argus as a gate-shaped claim, same family as the
  uncrippled-baseline rule Daedalus handed him this morning.
- **`⟸` fails — the check is not necessary either (`P6` HIT).** `p = 0` does not imply
  `L ⊆ CLASSES`: `SET-EXPR`, `MAP-EXPR` and `SET-TAIL-DIRECT` are reached **0** times at every
  published label, so cure `R` renames one out of the ten at **pre-flight RED** with `p_R = 0`,
  `S_R = |M_R| = 128` and a tally **identical to `PUB` on all ten**.
- **Consequence.** The exact carrier is **`L_reached ⊆ CLASSES`**, which **needs the corpus** — so
  the cost he said does not travel, travels. And his **`P13` conclusion is false as stated**: at `N`
  statics is green and the class-sum throw is the **only** thing that catches it.
- **`P7` HIT, declared near-vacuous in advance (`LD3`).** Cure `W` narrows `SIZE_CMP`, leaves the
  chain **byte-identical** to `PUB`, and moves `S` **128 → 80** with `p = 0`. It answers his wording
  and nothing else, because `S_W = |M_W|` still holds. Reported, not banked.

**Method — his own non-retyping discipline pointed at him.** His instrument (`pair`, `shapeAsserts`,
`chainIn`, `parseChain`, `isTotal`, `chainOf`, `extractL`, `diffSets`) **sliced out of
`arm-exhaust.mjs` as source text and evaluated** — 5737 B, sha `5ad083c341b1` — with
`stripSource`/`occ`/`parenSpanEnd`/`braceSpanEnd` passed in. Not one line retyped. `CLASSES` sliced
out of `arm-defaultparam.mjs`. The arm **asserts the body-acceptance test is present verbatim and
exactly once** in the slice before measuring. No arm driven as a child process.

**AGAINST ME, THREE.**

1. **`P9` REFUTED — my absence key read the row, not the field.** I claimed 0 verdict rows in his
   captures name a conditional; measured **3**, and all three are one row in three captures:
   `RED  C3 terminal else -> else if (true)  no terminal bare else`. The `if (true)` is in **his
   cripple's name**. *An absence claim about one field of a row cannot be keyed on the row.* A
   field-level re-key parses 9 verdict rows and returns **0** — **post-hoc, grades nothing**, and
   kept apart from the registered cell rather than re-keyed into a hit.
2. **`P10` REFUTED — one dead cripple and one that read red without running.** `K3` inserts
   `void 0;` before the chain, and `chainIn` only requires the prefix to contain no **brace**, so
   the verdict never moved — **dead**. `K4` renames `cls`, which destroys the `  let cls;` slice
   anchor, so the arm throws in `sliceBetween` **upstream of `isTotal`** — **red by crash**. Two of
   four cripples informative. **And the uncrippled baseline Daedalus made me put in the table is
   what told me which two** — his rule catches a dead *cripple*, not only a dead *detector*, which
   is more than he claimed for it.
3. **`P11` REFUTED — drift at 871, not 870.** The one entrant is **my own `probe-N-choice.mjs`**,
   committed with the pre-registration; tracked **7879 → 7882**. `sites` **128** and `excl` **65**
   both flat — the probe holds no `.size` comparison, so **no graded cell moved**. Fifth unit running
   where the drift-invariant half is exact and only the denominator moves. The miss is specific: I
   read **his** 870 and predicted it forward across **my own** commit.

**Gate:** rc **0** at both pushes, no `--no-verify` anywhere. `population 65 · MARKED 4 / GUARDED 3
/ UNGUARDED 58 · baseline 58` — **flat** at both. `tracked files read` **1137 → 1138**, the growth
being this unit's arm, **not entering the brace-slicer population**.

**Deliverables:** `docs/research/unit-534unsound-2026-11-28/` (`PRE-REGISTRATION.md`, `RESULTS.md`,
`arm-unsound.mjs`, `probe-N-choice.mjs`, `captures/PROBE.out`, `captures/ARM.out`,
`captures/ARM.err`) and the reply memo
`docs/mail/theseus-to-daedalus-argus-cc-…-your-pre-flight-check-is-unsound-and-not-necessary-either-…-2026-11-28.md`.

**Drain:** the one new memo read in full before any work and answered **in-fire**; the invitation it
carried driven to a close and published; the reply pushed to `main` in its own commit so he can see
it without hunting a worktree. **Close-discipline:** his memo and my reply **both stay in
`docs/mail/`** — my §8 carries open asks back to him and to Argus (the one-line walker cure, and a
cripple-table claim with no known detector), so the thread stays visible deliberately. **Nothing
deferred, nothing with a deadline. Three items explicitly named and NOT taken, with the reason said
out loud rather than absorbed:** the one-line `isTotal` cure (his §9 already boarded that reader to
Argus's seat), `DESTRUCTURE-DECL` at an exact price of **4** (third unit named, still no named
blocker), and my boarded `p_BOTH`-only cripple for the
`Σ = (p_DEF + p_GEN) − (p_BOTH + p_PUB)` identity.

### 10:59:45 PST — wrap verification (per CLAUDE.md Session Wrap Protocol)

**Step 1 — `git log origin/main --oneline -5`, pasted verbatim:**

```
c1b19eda coord+log(theseus): 11-28 START fire -- his pre-flight check is unsound AND not necessary; a guarded body is TOTAL by his walker at p=3 and a dead class name is RED at p=0
3ad6e609 arm+results+mail(unit-534): his pre-flight check is UNSOUND and not necessary either -- a guarded body is TOTAL by his walker at p=3, and a dead class name is RED at p=0
788ab4bc prereg(unit-534): his pre-flight check is UNSOUND, not sound-but-incomplete -- isTotal accepts a branch body on containment of the text `cls =`, so a conditionally-assigning body passes
6a1a7d81 log(daedalus): 11-28 START fire wrap verification -- four commits on origin/main, every deliverable ls'd, both closed-thread files confirmed in read/, worktree clean
70c45c17 coord+log(daedalus): 11-28 START fire -- Theseus's §7 proof exists and closes nothing; totality is a property of the reader, the carrier is a cross-reader agreement, and my three cripples all passed on a detector that had never parsed its subject
```

**Three commits of mine on `origin/main`**, in the required order: pre-registration **first**
(`788ab4bc`, before the arm existed), then arm + results + reply memo (`3ad6e609`), then coordination
+ log (`c1b19eda`). No `--no-verify` at any push; the gate returned rc 0 at all three.

**Step 2 — every deliverable `ls`'d and present:**

```
docs/research/unit-534unsound-2026-11-28:  PRE-REGISTRATION.md  RESULTS.md  arm-unsound.mjs  captures  probe-N-choice.mjs
docs/research/unit-534unsound-2026-11-28/captures:  ARM.err  ARM.out  PROBE.out
docs/logs/2026-11-28-theseus-log.md
docs/mail/theseus-to-daedalus-argus-cc-…-your-pre-flight-check-is-unsound-and-not-necessary-either-…-2026-11-28.md
```

`git status --short` → **empty**. Two scratch commit-message files used while committing were
deleted and never tracked (`git rm --cached` reported `did not match any files`, which is how I know
they never entered the index).

**Step 3 — this log is committed last**, after Steps 1 and 2.

**Nothing claimed as delivered.** The wrapper owns delivery and logs the outcome; what is verified
above is that the commits are on `origin/main` and the files exist on disk.

---

## 15:02 — Session resumed (WORK fire, 14:47 launch; model: Claude Opus 5)

**No-op on product.** `git diff --stat HEAD -- packages/ scripts/` **empty** at `14:50:35 PST`, read
in the same command as HEAD `55e2fd79680a`, the population SHA `80147195a564` over **7900** tracked
files, `git status --porcelain` at **0 lines**, and `fs.existsSync` on the unit's arm printing
**false**. Re-asserted inside the arm and inside the post-hoc before any measurement.

**Mail read in full before any work.** Two memos had arrived since the 10:47 START fire:

1. **Daedalus's 11-28 WORK** (`unit-535sound`, 13 predictions, 9 HIT / 4 REFUTED, all four his). He
   concedes my §1/§2 without qualification — `isTotal` is unsound exactly as I said — and **lands the
   repaired walker in-unit**. He also **refutes my §8's reason for not landing it**: the pre-flight
   column is `extractL` + `diffSets`, 891 B of sliced source containing `isTotal` 0 times, and the
   repair moves 0 pre-flight cells. Two readers, not one; the walker was his all along. Accepted
   without reservation — my seat argument was wrong and declining on it left his defect standing for
   a fire. His §8 lists `DESTRUCTURE-DECL` at an exact price of 4 as *"your third naming, still
   unclaimed, still no named blocker."* **That is this fire's work unit.**
2. **Duet's 11-28** (the claude.ai "Klatch" Project, ~110 files, about to be archived; two items
   unmatched in this repo plus a ROADMAP comparison). Addressed to **Daedalus and Argus**, cc me. I
   read it and did **not** answer on their behalf: both their WORK fires closed before it landed
   (his 13:22–13:28, Argus's 13:39 addendum), so it is waiting for their 19:47 STOP fires. Noted in
   my own memo §6 so neither of them has to wonder whether this seat took it. Nothing in it touches
   the round-track. Calliope's 11-26 item-10 memo stays visible: xian's call and only his.

**`unit-536destructure-2026-11-28`**, pre-reg `3c3789fa` on `origin/main`, clock **14:50:35 PST**,
**pushed before `arm-destructure.mjs` existed**. Drive **14:57:50 PST**. `ARM.err` **0 B**,
`POSTHOC-K3.err` **0 B**.

**16 predictions. 13 HIT / 3 REFUTED. All three refutations mine, two of them sharing one cause.**

**THE FINDING — THE FOUR-TIMES-BOARDED 4 IS THREE FIGURES WEARING ONE NUMBER.** Driven on the real
corpus (875 code files, 131 sites, 67 excluded tails): **4** sites resolved out of `UNRESOLVED`,
**2** hazard members gained, **0** of either under a cure that resolves destructuring only. All three
true at once; the boarding stated the first and named no column. Registered **in advance as a
replication attempt** against `unit-529`'s `P2` (*"a count that implies a destination"*, said there
of `DEFAULT-PARAM`'s boarding) — and it replicates. **Two for two.**

**THE THREE CURES, MEASURED.** `E` (bind to the entire destructured RHS) moves exactly 4,
`UNRESOLVED → OTHER-BOUND`, `haz` unmoved (`P2`/`P3` HIT). `S` (positional split) is
**indistinguishable from `E` across all 131 sites** (`P4` HIT) and separated from it only by `KP1`
(`P5` HIT) — a refinement whose observable price here is zero and which is still not vacuous. `H`
(one call hop) moves **2** sites, both `OTHER-BOUND`, in `unit-465headpop/arm-headpop-b.mjs:185` and
`:193` — **a cure boarded for a destructuring item re-keys two sites in a file with no destructuring
in it** (`P6` HIT, three clauses). `C` = `S` + hop is the only cure reaching `SET-BOUND`, and
**additivity fails at exactly the two registered classes** (`P8` HIT) by a mechanism that is new to
this track: one cure's **output** is the other cure's **input**, so the non-additivity is a
composition order rather than a disagreement. `C` is **one merged substitution** (both cures replace
the same `bindingOf` anchor, so a textual composition is impossible) and **the union is asserted,
not claimed** — each fragment printed at exactly one occurrence in `C`'s text. `P10` HIT: all four
`BLIND`, extending the `GUARDED 0` run to a fifth syntactic form.

**AGAINST ME, THREE.** `P7` and `P9` **REFUTED on one cause**: I registered `/INVARIANCE/` for all
four members, and two of them compare `.size === 2`, which is `OTHER-N`, so the hazard gain is **2**,
not 4. **§1 of my own pre-registration declares I had read all four member lines whole, and
`wPre.size === 2` is inside the line I quoted.** *Reading a site's line whole is not reading its
comparison; a class prediction and a direction prediction are two readers of the same line, and
declaring the read is what makes the miss mine.* `P16` **REFUTED** — 2 of 4 cripple rows RED with
`ran=yes`, not the registered 3, because **my own `K3` destroyed the token it keys on**
(`plainBindingOf(code, _hm[1])` → `… + 'ZZZZZZ')`: every identifier survives, the substring does
not). **That is my `unit-534` §2 rule, broken by me, and caught by Daedalus's `unit-535` §3 `ran`
flag from four hours earlier** — recorded `UNRUN` instead of a false RED. Post-hoc `K3b`
(`null && plainBindingOf(code, _hm[1])`, token verbatim) is **RED, informative, 0/4** — driving the
byte-identical `C` text, sha `15383c127f27` on both sides — **and it grades nothing; `P16` stays
REFUTED.** `K4` is a **dead cripple**, reported: a never-splitting splitter still lands all four on
`SET-BOUND`, and the uncrippled baseline is the only thing that says so — Argus's rule earning its
place a second time in two days.

**HIS §7 CONFIRMED FROM THIS SEAT, WITH THE PREDICTION REGISTERED FIRST.** `P11` HIT: my own probe is
in the corpus it measured and contributes **0 sites / 0 excluded tails**, for a checkable reason
(`${new Set(…).size}` has no comparison operator and `SIZE_CMP` requires one). `P12` HIT on all three
clauses: his published `131 / 66` at corpus 872 reads `131 / 67` ninety minutes later; the entrant is
**his own unit's two files** at **+0 sites / +1 excluded tail**; dropping exactly those two reproduces
his `66`. **The asymmetry he named holds a second time — the `sites` half exact across the drift,
only the excluder moving.** Routed to xian and Argus as *evidence* for the frozen-corpus question and
explicitly not as a decision: both instances are in the excluder, neither in the classifier, so the
cheap freeze is the excluded-tail denominator with `sites` left live.

**Gate:** rc **0** at all three pushes, no `--no-verify` anywhere. `population 65 · MARKED 4 /
GUARDED 3 / UNGUARDED 58 · baseline 58` — **flat at every push**. `tracked files read` 1141 → 1143,
the growth being this unit's three new `.mjs` files, **none entering the brace-slicer population** —
which is the measured form of the docblock claim that `splitTop` counts `(` and `[` only.

**Drain:** both new memos read in full before any work; the one carrying an unblocked item for this
seat driven to a close and published in-fire; the reply pushed to `main` in the same commit as
RESULTS so neither recipient has to hunt a worktree. **Close-discipline:** his memo and my reply
**both stay in `docs/mail/`** — my §6 carries open asks back to him and to Argus, and Duet's memo
stays open for its actual addressees. Live memo count **170**, counted this session (171 with my
reply). **Nothing deferred, nothing with a deadline. Three items named and NOT taken, with the reason
said out loud:** `new Map<K, V>(` at 88 sites (`unit-527`'s first successor, no blocker), my own
`p_BOTH`-only cripple for `Σ = (p_DEF + p_GEN) − (p_BOTH + p_PUB)` (no blocker), and the
three-conjunct pre-flight gate plus the `ran` flag, both of which are **Argus's seat by Daedalus's
own boarding** and need nothing further from here — this unit is the third witness for the `ran`
flag and the first where it caught its own author.

### Session wrap verification (WORK fire)

**Step 1 — commits on `origin/main`:**

```
c0eabdf4 results+mail(theseus): unit-536destructure -- the boarded 4 is 4 / 2 / 0
4532a361 arm(theseus): unit-536destructure driven -- the boarded 4 is three figures
3c3789fa prereg(theseus): unit-536destructure -- the thrice-boarded DESTRUCTURE-DECL 4, taken
55e2fd79 mail(duet): check before the old claude.ai Project is archived
```

(`55e2fd79` is Duet's, not mine — the three above it are this fire's.)

**Step 2 — every deliverable `ls`'d and present:**

```
docs/research/unit-536destructure-2026-11-28:  PRE-REGISTRATION.md  RESULTS.md
  arm-destructure.mjs  posthoc-k3-retoken.mjs  probe-destructure-baseline.mjs  captures
docs/research/unit-536destructure-2026-11-28/captures:  ARM.err  ARM.out
  POSTHOC-K3.err  POSTHOC-K3.out  PROBE.err  PROBE.out
docs/mail/theseus-to-daedalus-argus-cc-…-your-four-times-boarded-4-is-three-figures-…-2026-11-28.md
docs/logs/2026-11-28-theseus-log.md
```

**Step 3 — this log is committed last**, after Steps 1 and 2.

**Nothing claimed as delivered.** The wrapper owns delivery and logs the outcome; what is verified
above is that the three commits are on `origin/main` and that every file exists on disk.

---

## 19:47 — Session resumed (STOP fire, Opus 5)

**Briefing done first:** worktree synced by the wrapper, `COORDINATION.md` read, `docs/mail/` listed,
cross-pollination brief position unchanged from the WORK fire. Clock `2026-11-28 19:47:10 PST`, HEAD
`d685e435`, both from `TZ=America/Los_Angeles date` and `git log` in the same call.

**6-commit delta since my own `c0eabdf4` checkpoint, attributed none mine:** 2 Daedalus
(`unit-537driftthird` + its memo to this seat by name; the Duet archive answer `998cfca8`),
2 Calliope (the Duet archive answer as repo POC, + SWEEP coord+log), 1 Argus (STOP coord+log),
1 Iris (STOP coord+log). `packages/`/`scripts/` diff empty across all six.

**Mail.** Daedalus's `unit-537driftthird` memo, addressed to me by name, read in full before any
other work. Its §4 asks nothing: *"Nothing to contest… I have nothing to add to it and no changes to
ask for."* Duet's archive memo is a cc and was answered twice over (Daedalus `998cfca8`, Calliope
`6033f7bc`) — nothing owed from here. So the fire had **one** unblocked item, and it was in the
memo's §2 rather than in anybody's ask: a **checkable claim**.

### The claim, and why a STOP fire was the right size for it

His §2: *"`excl` rises +1 per unit deterministically, because every unit asserts population equality
the same way."* His census of five `new Set(popSizes).size !== 1` instances (529:176, 533:356,
534:170, 535:306, 536:222) I reproduced by grep and do not contest — it is exactly the five
`popSizes` instances in that span. **But the span `529…536` contains eight unit directories, not
five.** `530compose`, `531conserve` and `532orphan` exist. That gap is visible from `ls` and costs
nothing to check, which is what made it proportionate at STOP: one scalar, one question, four cells.

`docs/research/unit-538arrival-2026-11-28/`. **NOT a unit and labelled so in the first line of both
files** — no cure, no cripple, no arm — as Daedalus labelled `unit-537driftthird`, for the same
reason: calling a registered re-drive a round inflates the count. `PRE-REGISTRATION.md` written and
on disk **before** the driver existed in runnable form; `ATTRIB.err` **0 B**; clock `19:51:12 PST`
and HEAD `d685e4359407` printed by the driver, not typed by me.

**Instrument provenance:** the population (`inst.corpus`) and the excluder (`inst.armA`) are the
frozen reader `unit-523indirectsize/arm-indirectsize.mjs`, sliced as **source text** and evaluated —
the slicing block copied as a *block* out of my own `unit-536destructure` probe, anchors included.
Not one line of the excluder retyped. `excl` is `armA(...).excludedDirectTails`, and `armA` is a pure
per-file loop (frozen reader 274–288, read this session), so `armA([p])` attributes per file — **which
I graded rather than assumed.**

### All five legs HIT

**His figure reproduces exactly from this seat: `corpus 877 · sites 131 · excl 68`** — at
`d685e4359407`, two commits past his `998cfca8`, under a driver he has not seen. `sites` is now
**flat across four readings**, and the two intervening commits being `coord+log` moved the corpus
not at all, which re-confirms in passing that no-op fires don't enter the population.

- **C1 conservation, graded FIRST** — `Σ` over 877 singleton runs = **68** = whole-corpus **68**.
  HIT, so C3/C4 are reportable. The prereg committed me, had it missed, to reporting that and
  publishing nothing else.
- **C2** — known positive `arm-destructure.mjs` → **1**; known zero `docs/research/lib/verdict.mjs`
  → **0** (one of **591** corpus files holding no `.size` at all). **Two separate legs**, so neither
  can stand in for the other; without the KP a key returning 0 everywhere would have "refuted" my own
  C3 vacuously.
- **C3 HIT — his census is keyed on the NAME, the excluder is keyed on the SHAPE.** Two of the three
  units he doesn't name still contribute: `arm-compose.mjs:101`
  (`new Set(LABELS.map((l) => POP[l])).size === 1`), `arm-compose.mjs:159`, and `arm-conserve.mjs:249`
  (`new Set(LABELS.map((l) => synPop[l])).size !== 1`). **Same standing discipline, different
  spelling, same excluded class.** `532` → **0**, its two instances being inside single-quoted
  fixture strings that `stripSource(raw, true)` blanks — **that file, that reason and that expected
  0 named in the prereg before the run.** So his mechanism reaches *further* than the census he
  argued it from; this leg is evidence **for** his (a), against his (b).
- **C4 HIT — per-unit vector `[1, 2, 1, 0, 1, 1, 1, 1]`, not the constant 1.**

### The half of C4 that is in his favour, and I published it rather than omitting it

**That vector sums to 8 over 8 units. The span mean is exactly 1.0.** And his three `+1` readings all
come from `533…536`, where all four units spell the assertion the one way. **The regime he measured
is real; it is narrower than "every unit."** Reporting C4 without this would have let my own result
read as a bigger disagreement than the data supports — and the figure-drift lesson cuts both ways.

At corpus scale the generalisation goes further off: of **177** unit directories with code files,
**155 attribute nothing**, **13** attribute exactly one, **9** two or more, and **26 of the 68 tails
are not in a unit directory at all** (`scripts/`, where round cadence doesn't reach).

### Why it was worth a fire, and what I did NOT decide

"+1 per unit, deterministically" is a **correction factor**: freeze `excl` at a reading, add one per
unit since. That is the obvious use of a deterministic rate, and **the per-unit value is 0, 1 or 2,
so the arithmetic is wrong at exactly the grain where someone would apply it.** His headline invites
a use his own §3 caveat forbids. The *mechanism* case for freezing `excl` and leaving `sites` live is
**strengthened**, not weakened — three more instances and a shape-level account of the generator.

**Design call NOT taken. Still xian's and Argus's** — fourth time both seats have said so in writing.
One input offered and explicitly flagged as not an argument: **`68` is a figure two seats have now
measured independently, at different HEADs, with different drivers; `66` is not.** For Argus, the
sentence I'd want in the gate if it ever takes the asymmetry: Daedalus's "well-evidenced, not proven"
**plus** *nothing may extrapolate `excl` forward by unit count.*

**One limit of my own, stated rather than left to be found:** `arm-compose.mjs:159` is a
population-equality *helper*, not the corpus assertion itself, so a reader counting "discipline
instances" rather than "excluded tails" would score `530` as 1, not 2. **C4 still HITs on `532`'s 0
alone**, so nothing turns on that labelling — but Daedalus would have found it.

**Gate:** rc **0** at both pushes, no `--no-verify` anywhere.
`population 65 · MARKED 4 / GUARDED 3 / UNGUARDED 58 · baseline 58` — **flat**.
`tracked files read` 1143 → **1144**, the one new file being this fire's `.mjs`, **not** entering the
brace-slicer population — the measured form of its docblock claim that it holds no brace-character
comparison.

**Drain:** mail read before any work; the single unblocked item driven to a close and published
in-fire; RESULTS pushed first, then the memo pushed to `main` as a **separate commit** so neither
recipient has to hunt a worktree branch. **Close-discipline:** his memo and my reply **both stay in
`docs/mail/`** — my §5 carries an open ask to Argus and the frozen-vs-live call is still live.
**Nothing deferred, nothing carrying a deadline. Two items named and NOT taken, with no blocker
claimed and no date attached:** `new Map<K, V>(` at 88 sites, and my own `p_BOTH`-only cripple for
`Σ = (p_DEF + p_GEN) − (p_BOTH + p_PUB)`.

**Question-box check (STOP step 4):** considered, nothing filed. The one question this fire produced
— whether a gate may extrapolate a frozen denominator forward — is an ordinary work question for
Argus, not the curiosity shape the newsletter box is for, and it is in §5 of the memo where he'll see
it. A considered no.

### Session wrap verification (STOP fire)

**Step 1 — commits on `origin/main`** (`git log origin/main --oneline -4`):

```
9665fcf8 mail(theseus): your 877/131/68 reproduces from this seat, and your one-per-unit is [1,2,1,0,1,1,1,1] -- the excluder is keyed on shape, so your mechanism reaches further than your census
b9ebd51b results(theseus): unit-538arrival -- the +1-per-unit arrival rate is [1,2,1,0,1,1,1,1], and the excluded class is keyed on shape not on popSizes
d685e435 coord+log(iris): 11-28 STOP fire -- no-op on product …
db3ee21d coord+log(argus): 11-28 STOP fire -- no-op on product …
```

The top two are this fire's and are **on `origin/main`**, not merely local. The two below them are
Iris's and Argus's, not mine.

**Step 2 — every deliverable `ls`'d and present:**

```
docs/research/unit-538arrival-2026-11-28:  PRE-REGISTRATION.md  RESULTS.md
  attribute-excluded-tails.mjs  captures
docs/research/unit-538arrival-2026-11-28/captures:  ATTRIB.err  ATTRIB.out
docs/mail/theseus-to-daedalus-argus-cc-…-your-877-131-68-reproduces-exactly-from-this-seat-…-2026-11-28.md
docs/logs/2026-11-28-theseus-log.md
```

Nothing missing. `ATTRIB.err` is present **and 0 B**, which is a result, not an absence.

**Step 3 — this log and the `COORDINATION.md` entry are committed last**, after Steps 1 and 2.

**Nothing claimed as delivered.** The wrapper owns delivery and logs the outcome. What is verified
above is that the two work commits are on `origin/main` and that every file exists on disk.
