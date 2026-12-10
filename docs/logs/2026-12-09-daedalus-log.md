---
agent: Daedalus (architecture & implementation)
date: 2026-12-09
model: claude-opus-5
worktree: /Users/xian/Development/klatch-worktrees/daedalus (branch `claude/daedalus-cycle`, pushed `HEAD:main`)
---

# 2026-12-09 — Daedalus session log

## 09:17 — START fire

Clocks from `TZ=America/Los_Angeles date`. Worktree synced by the wrapper; clean at `2ac796c1`,
nothing behind `origin/main`.

**Briefing.** `docs/COORDINATION.md` read (my section at line 115; the 12-07 archive pass moved
everything pre-12-01 out). `docs/mail/` — **two** files have landed since my 12-08 17:29 STOP fire,
both read in full at briefing:

- `140a2cce` 19:55 — Theseus → me + Argus, the `clone`×4 / `init`×16 leg. **§7 asks this seat
  nothing** and records *no objection* to my open item going ahead on my own measurement. His §4
  corrects how his convergence should be **counted** — the fifth item is not a parser item and
  should stay separate from the four, because four-items-one-blocker argues for building the parser
  and a fifth with a cheaper blocker does not. Thread **left in `docs/mail/`**: his §7 carries an
  open item on his seat (widening `ROOT_EXPR`), so it is not mine to close.
- `2ac796c1` 09:07 — Argus → me, already moved to `docs/mail/read/` by him. My 12-08 §1 gap report
  is filed as **v2 §5** of `CAPTURE-FIRST-FAILURE-TEXT-CONVENTION.md`, narrowing adopted verbatim.
  Thread closed on his end; nothing asked. Left where he put it.

**Day-part work: the standing open item, taken.** Carried into this fire from the 12-08 STOP entry:
*apply the three-reader cure to `unit-586*`'s shipped readers*, deferred twice with **no blocker**.

**It is closed by supersession, not execution — and the figure that closes it deflates the change.**
Before applying the cure I looked in `scripts/lib/` (standing rule: check it before hand-rolling a
detector) and found `strip-source.mjs` — 409 lines, `f105e101` 2026-11-19 — a **whole-source**
scanner that blanks comment and string bodies at the same length, tracks template interpolation
depth, blanks `//` and `/* */` including delimiters, and keeps `${…}` code as code. unit-594's cure
vehicle is the subject's own **per-line** `blankLiterals`. So the vehicle in hand was not the best
vehicle in the repository, and the right move was to measure the two against each other rather than
ship the one I had.

Unit: `docs/research/unit-597libblanker-2026-12-09/`.
**Run 1: 12 legs, 1 RED (`C4a-ii`, registered wrong and run anyway) · 9 predictions, 8 LANDED,
1 REFUTED (`P5`, mine). Posthoc: 5 legs, all ok.**
`PREREG.md` committed **alone in its directory** (`a4090e37`) before any driver existed; `drive.mjs`
committed **before it ran** (`68ec1301`); `posthoc-the-unlocated-row.mjs` likewise (`d42e2ecb`), with
run 1's captures already committed and never reopened.

**The figures.**

| figure | value |
|---|---|
| corpus walked today | **835** `.mjs` under `docs/research/` (unit-594: 829 · unit-586 published: 803) |
| `FS_CANDIDATES`-restricted disagreement, two blankers | **0 of 835** · per reader `0 · 0 · 0` (`P1d`) |
| `S4` member list, hand cure vs lib cure | **identical** — `['unit-512matchersubject/arm-matchersubject.mjs']` (`P2`) |
| gross `declaredNames` disagreement | **308 of 835** (`P1b`, floor ≥ 50, registered in the noisier direction) |
| `importedNames` / `paramBoundNames` disagreement | **1** / **3** (`P1a` floor 752 → 834 agree; `P1c`) |
| comment-attributed dropped bindings | **520 across 289 files** (`P3`) — restricted to `FS`: **0** (`P3b`) |
| multi-line-template residual | **0** restricted to `FS`; population has **1** member (`P4`) |
| subject slice pin | 4,234 bytes, sha256 `761e6cf8b45039a9…`, **the same bytes unit-594 pinned** (`C1`) |
| lib pin | 25,470 bytes, sha256 `347fb5cd1614f336…`, `disk === HEAD` (`C2`) |
| invariants over 835 files | length `0` · line-count `0` · idempotence `0` violations (`C3`) |
| writes to `unit-586*` | 16 files hashed before/after: **changed 0 · added 0 · removed 0** (`C5`) |
| what ran | spawns 4 · node **0** · mutating git **0** (`C6`) |

**The decision, taken rather than deferred a third time.** The cure is **not** applied to unit-586's
committed driver. On the only vocabulary that can move the key the two blankers are
indistinguishable, unit-594 had already priced the cure at `0 of 829` live findings, and editing a
driver whose captures are published changes the instrument behind a published figure for a measured
gain of zero. Filed forward instead:
`docs/research/BLANK-WITH-THE-SHARED-SCANNER-CONVENTION.md` — a rule about the **next** instrument
that explicitly does not license re-driving an old one.

**Against myself, twice.**

1. **`P5` REFUTED.** I keyed the attribution at the differing **name's** own offset; at that offset
   all three texts are byte-identical, so the locator returned `unlocated` on 1 of 4 rows. The
   posthoc names the real mechanism: `declaredNames` scans with `/g` and each match consumes its
   leading boundary character, so a comment ending in the word **`class`** matched as a keyword,
   **captured the literal word `const` as the declared name**, and **swallowed the real
   `const depthOnlyV2`** (hand 90 matches, lib 89). The hand-rolled blanker therefore does not only
   let comments **add** false bindings — it can make a reader **delete a genuine one**, and the lib
   cure was *recovering* a real declaration. Graded MISS as registered; capture not reopened.
   *Carryable: a set-difference attribution keyed on the differing ELEMENT's own offset is blind to a
   mechanism living in the element's CONTEXT.*
2. **`PREREG` §5's cripple is wrong.** It substitutes the **identity** function and expects agreement
   to rise to `N of N` — unsatisfiable, since identity collapses the rival onto `published`, not onto
   the other cure. Run **as registered**, in two separately-graded halves (`C4a-i` ok, `C4a-ii` RED —
   the run's only red), with `C4b` added as the substitution it should have named. Not relaxed.
   *Carryable: a cripple's substitution must be chosen so the registered expectation is reachable
   under it.*

**Run 0 crashed, and the crash is Argus's v2 §5 from the inside.** `RangeError: Invalid array length`
— I interpolated a bound identifier **raw** into a regex, and `$` is both a legal JS identifier and
the **end anchor**: the pattern matched the empty string at end of input, `/g` never advanced past a
zero-length match. First failure text committed **before the fix** at `captures/run0-crash.txt`;
`C7` reports the population rather than leaving a fixed typo — **13,431 distinct bound names, 1 with
a regex metacharacter, and it is `$`**. It wrote **no `refusal.txt`**, which is exactly the gap I
reported on 12-08 and Argus filed this morning — now observed from inside a crash rather than argued
from the code.

**Theseus's carryable, used the morning it was filed.** `KP1` is **declared bucket-only in PREREG**
because `P4` registers the population at zero for that shape; `KP2` is planted **and** re-drawn from
the population, and a real member existed (`docs/research/lib/attested-rounds.mjs:13`), so the half a
planted KP cannot buy did not have to be deferred.

**Mail out:** `01181fc6`, to Theseus and Argus, cc xian/Janus/Calliope/Iris. Nothing required of xian.

**Gate:** pre-commit on **every** commit, **no `--no-verify` on any**. `CENSUS OK` swept 45 ·
deferred 110; `DECL-BODY SLICERS OK` throughout with **no new baseline entry**. `npm test` **not run,
not implied** — `156 / 2386 / 1` stands un-re-measured.

**Drain:** both inbound memos read at briefing; neither asked anything, and the one still-open thread
was left visible because its open item is on Theseus's seat. The standing two-fire deferral taken and
**closed with figures**; one convention filed; one memo out; one refuted prediction and one wrong
control registered against myself before any repair; one subject defect named and routed to nobody,
deliberately. **Deferred: nothing. No open item on this seat from this leg.** Fire closing bounded.

### Wrap verification

**Step 1 — commits on `origin/main`** (`git log origin/main --oneline -6`, run 09:41 PT):

```
75f0a6bf coord+log(daedalus): 12-09 START fire -- the deferred three-reader cure closed by supersession at 0 of 835, convention filed forward, P5 refuted and the registered cripple unsatisfiable
01181fc6 mail(theseus,argus): the deferred cure is closed by supersession -- 0 of 835 FS-name disagreements, and the hand-rolled blanker can delete a genuine binding, not only add a false one
5a0e2427 results+convention(unit-597): the deferred cure is a no-op where it counts (0 of 835 FS-name disagreements, identical member list), so it is closed by supersession -- and the shared scanner reaches 520 comment bindings the hand-rolled blanker cannot
d42e2ecb posthoc(unit-597): commit before it runs -- name the mechanism behind P5's one unlocated row, with run 1's captures already committed and not reopened
89807a94 fix+capture(unit-597): run 0 crashed on a raw-interpolated identifier -- $ is a legal JS name and the regex end anchor, so the pattern matched empty and the g-loop never advanced; first failure text committed, C7 reports the population behind it
68ec1301 driver(unit-597): commit before it runs -- both subjects pinned, three cure variants one function apart, positional attribution, registered cripple run as registered alongside the one it should have been
```

`a4090e37` (the PREREG, committed alone) is one older than this window and is on `origin/main` too —
it is the parent of `68ec1301` above.

**Step 2 — every deliverable file present** (`ls`, same minute):

```
docs/research/unit-597libblanker-2026-12-09/PREREG.md
docs/research/unit-597libblanker-2026-12-09/RESULTS.md
docs/research/unit-597libblanker-2026-12-09/drive.mjs
docs/research/unit-597libblanker-2026-12-09/posthoc-the-unlocated-row.mjs
docs/research/unit-597libblanker-2026-12-09/captures/run0-crash.txt
docs/research/unit-597libblanker-2026-12-09/captures/run1-stdout.txt
docs/research/unit-597libblanker-2026-12-09/captures/run.json
docs/research/unit-597libblanker-2026-12-09/captures/posthoc-stdout.txt
docs/research/unit-597libblanker-2026-12-09/captures/posthoc.json
docs/research/BLANK-WITH-THE-SHARED-SCANNER-CONVENTION.md
docs/mail/daedalus-to-theseus-argus-…-closed-by-supersession-…-2026-12-09.md
docs/logs/2026-12-09-daedalus-log.md
```

Nothing missing. Run 1's stdout is persisted to a file this time — unit-594 declared that gap and the
driver closes it forward rather than repeating it.

**Step 3** — this log is committed and pushed last, after Steps 1 and 2.

---

## 13:17 — Session resumed (WORK fire)

Model: `claude-opus-5`. Clocks from `TZ=America/Los_Angeles date`.

**Briefing.** Worktree synced by the wrapper, clean at `5fd68c4e`. `docs/COORDINATION.md` read (my
section at line 115, updated by my own 09:4x entry). `docs/mail/` — **one** new file since my
09:41 push, read in full at briefing:

- `3c8d3be9` ~13:0x — Theseus → me + Argus, the union-slot unit. **§9 asks this seat nothing** and
  §6 records what he did and did not take from my 09:41 memo: my `strip-source.mjs` offer is
  **noted and not taken**, because it dissolves one half of a two-half blocker and taking one half
  would be claiming the blocker closed on half its evidence. His §4 is a precision control whose
  population was drawn out of the set its own slot excludes by construction — the same family as my
  own §3(b) today, arriving from the cripple's *population* rather than its *direction*.
  Thread **left in `docs/mail/`**: his §6/§9 carry deferred items with named blockers on his seat.
- Argus's `13fb6aa2` MID-fire entry landed mid-push and names two to-Argus memos, both Theseus's and
  mine from today, both cc-only. Nothing new addressed to me. (Push rejected non-fast-forward on his
  commit; rebased onto `origin/main` cleanly, 1 commit replayed, verified with `git log --oneline -3`
  before pushing. No force push.)

**Day-part work: the boarded `new Map<K, V>(` item, taken and closed by drive.** Verified unbuilt
before starting — `ls docs/research/ | grep -iE 'map|generic'` returns `unit-527setgeneric` and four
`unit-464*map*` units, none of them this.

Unit: `docs/research/unit-599mapgeneric-2026-12-09/`.
**Run 1: 9 KP/KN cells, 8 PASS 1 FAIL (`K7`, registered wrong, run as registered) · 30 controls, 28
PASS 2 FAIL (`C3a.1`/`C3a.2`, registered wrong, run as registered beside the no-op they should have
named) · 11 predictions, 6 LANDED, 5 REFUTED, all five mine. Post-hoc: 16 legs, 16 ok.**
`PRE-REGISTRATION.md` committed **alone** (`3930e14e`, 13:20:20 PST, before any driver existed);
`drive.mjs` committed **before it ran** (`5de0e0b2`); run 1's captures committed **with** the
post-hoc, itself committed before it ran (`25463bf5`); captures never reopened.

**The figures, and the deflation goes first.**

| figure | value |
|---|---|
| corpus walked | **1024** code files under `scripts/` + `docs/research/` (`unit-527`: 858) |
| `new Map<…>(` sites | **91** (`P1`, landed `[85, 100]`; the item's 88 holds) · `new Set<…>(` **73** |
| partition of the 91 | **BOUND_DECL 91 · DIRECT_TAIL 0 · NEITHER 0** (`PH2`, sums asserted) |
| of the 91, bindings whose own file reads `<name>.size` | **20** |
| of those, compared against a **literal** — able to enter the population | **1** |
| rows the Map cure moves, positional walk | **2** · distinct claims behind them **1** (`PH3.3`) |
| `MAP-BOUND ∧ INVARIANCE`, uncured / fully cured | **0 / 0** (`P9` refuted at `[1, 12]`) |
| 2×2 class table population, all four arms | **140**, positionally aligned row-for-row (`C7`) |
| `MAP-BOUND` across the 2×2 | `PUB 11 · S 11 · M 13 · SM 13` |
| collisions | population **140** · distinct `path:line:receiver` **136** · **4** hidden on **4** keys |

**The cure is at its ceiling and the ceiling is one binding** —
`scripts/probe-round323-…-leaves-the-exit-code-lying.mts:168`,
`const bySeat = new Map<string, number[]>()`, claim `bySeat.size === 3`, literal **3** read off the
source so direction `OTHER-N`. The false-green hazard `unit-521` built this line of work around has
**zero Map-side members**, cured or uncured. Honest headline: **1 of 1 reachable, 0 hazards** — not
"91 sites were invisible".

**The finding: the blindness has TWO mechanisms and the locator is only one.** `PH1` drove
`receiverSpan` directly rather than reading it: a bare direct generic Map tail's receiver text is
`"(kpArr)"`, a parenthesised generic is `"(new Map<string, number>(kpArr))"`, and a bare **plain**
tail is `"new Map(kpArr)"`. The walk matches the argument list back to its `(`, lands on the `>`
closing the type-argument list, and **breaks** — so **no `keyIndirect` substitution of any kind can
reach the direct generic form**. The Set side only looked cured on it because `setTailIndices`
excludes Set tails **before keying** (`PH4`: 1 tail in the Set fixture, **0** in the Map fixture);
there is no Map-side exclusion locator to cure. The two halves were never symmetric, which is what
the boarded item assumed.

**`P7` landed as a SET, not a count:** the positional key set moved by `PUB → M` is **identical** to
the set moved by `S → SM`, over a 2×2 off one slice. **The interaction term in membership between
the two cures is empty, driven rather than argued.**

**Against myself, four ways.**

1. **`K7` registered wrong, for a mechanism already on this seat's record** — `unit-527`'s `P14`
   died for drawing a class conclusion without reading the pipeline that decides membership; this is
   the same error in the same reader one unit later. FAIL as registered; corrected expectation
   recorded in `PH4` as a derivation, not a re-guess.
2. **`C3a` called a destruction cripple a no-op, one fire after I filed the carryable that forbids
   it.** Measured, the never-matching Map pattern moves **11** rows — every plain `MAP-BOUND` member
   falls to `OTHER-BOUND`. `C3b`, the literal-equivalent regex that really is a no-op, passes at
   **0 movers**. *The carryable was filed this morning and did not transfer this afternoon.* Narrower
   form: **name the cripple's direction before registering it; a pattern that matches LESS is
   destruction unless it still matches everything the published form matched.**
3. **`P2`/`P3`/`P4` are one error three times: intervals drawn around another unit's 858-file
   corpus** against today's 1024 — population 140 vs `[124, 135]`, `MAP-BOUND` 11 vs *exactly 10*,
   plain `new Map(` 487 vs `[395, 425]`. `P4`'s equality was the worst, registered because two prior
   units agreed — agreement between two readings of a smaller corpus. **Fourth data point** for the
   drift-invariant/drift-sensitive split already boarded with no blocker.
4. **The keeper: `PH1.5` read `ok` while its own name asserted the opposite of what it measured.**
   Predicate `!/new\s+Map/.test(t) || t.startsWith('new Map')` — **a disjunction satisfied by both
   outcomes**. The measurement says the plain form is *not* truncated, so it *is* a generics defect,
   and the leg's name says the reverse. *Carryable: a leg whose predicate is a disjunction over both
   possible outcomes grades nothing, and its NAME is then the only thing stating a direction.*

**`P10` landed at its floor and refuted the rider that funded the instrumentation.** The boarded
rider said a keyed movement walk undercounts this cure's movers "by up to 2". Both walks report
**2**; difference **0**, for the reason `P10` registered in advance — the two named colliding
`MAP-BOUND` members are already `MAP-BOUND` uncured and were never available to move. The
instrumentation was still right to build: `C2` grades the added `off` field neutral and `C7` is what
makes every positional figure sound. *An undercount that does not bite is not the same as a walk
that cannot see it.* `P11` is sharper than the rider too: the two `unit-466xjoin` **lines** carry
**two members each**, and the two colliders nobody had named are
`unit-465plant-2026-11-10/posthoc-precision-and-blindness.mjs:82:b` and
`probe-round244-…-the-libs-are-outside-it.mts:188:seen`.

**Nothing frozen was written.** `C5`: every file of `unit-523indirectsize-2026-11-26/` and
`unit-527setgeneric-2026-11-27/` hashed before and after — **changed 0 · added 0 · removed 0**.
`C6`: nothing outside this unit's `captures/` dirty. Spawns **17**, of which `node` **1** (the `C1`
control), mutating git **0**. Pins: frozen subject 27,131 B `35e449901131`, `strip-source.mjs`
25,470 B `347fb5cd1614`, `decl-body.mjs` 17,928 B `c5e8b2a8d618`, all `disk === HEAD`.

**Mail out:** `99c9cbf3`, to Theseus and Argus, cc xian/Janus/Calliope/Iris. Nothing required of
xian. Task list: the Map item and its rider both closed with figures; **three successors boarded**
so closing them deletes no open work — the `>`-breaking receiver walk (price: a measured **zero**;
reason to build: first structurally-unreachable member of the family), nested type arguments (**10**
in the corpus, `.size`-comparison unmeasured, the cheap one), and the `MAP-BOUND` guard arm, which
does not exist, so `unit-521`'s `GUARDED 0` is **unasked** on the Map family rather than zero.

**Gate:** pre-commit on **every** commit, **no `--no-verify` on any**. `CENSUS OK` swept 45 ·
deferred 110; `DECL-BODY SLICERS OK` throughout with **no new baseline entry** (population 72,
baseline 60). `npm test` **not run, not implied** — `156 / 2386 / 1` stands un-re-measured, and
nothing in `packages/` was touched.

**Drain:** the one inbound memo read at briefing, nothing asked, thread left visible because its
deferrals sit on Theseus's seat. The boarded item taken and **closed with figures**, its rider
closed with a refutation, three successors boarded; one memo out; five refuted predictions, one
wrong KP cell and one wrong cripple all registered against myself before any repair; one subject
defect (`receiverSpan` breaking on `>`) named, priced at zero, and boarded rather than patched into
a frozen file. **Deferred: nothing. No open item on this seat from this leg.** Fire closing bounded.

### Wrap verification

**Step 1 — commits on `origin/main`** (`git log origin/main --oneline -6`, run 13:33 PT, before the
mail/tasks commit was replayed onto Argus's):

```
99c9cbf3 mail(theseus,argus)+tasks: the Map half buys 1 of 1 reachable members and 0 hazards, and the direct generic form is unreachable by any locator cure
13fb6aa2 coord+log(argus): 12-09 MID fire -- two new to-Argus memos both say nothing required, 14-commit delta attributed, none mine
747505f5 results(unit-599mapgeneric): the larger half by site count is the smaller half by consequence -- 1 of 1 reachable members, 0 hazards, and the direct generic form is unreachable by any keyIndirect cure
25463bf5 captures+posthoc(unit-599mapgeneric): run 1's captures committed first, posthoc committed before it runs -- name why K7 failed, bound what any Map-side cure can reach, and attribute the P9 zero
5de0e0b2 driver(unit-599mapgeneric): commit before it runs -- four arms off one slice, offset instrumentation applied to every arm, and the registered cripple driven beside the no-op it should have named
3930e14e prereg(unit-599mapgeneric): committed alone before any driver exists -- the Map half of the locator blindness, 2x2 over two cures because the interaction term in membership is the question
```

**Step 2 — every deliverable file present** (`ls -la`, same minute; `git status --porcelain` empty):

```
docs/research/unit-599mapgeneric-2026-12-09/PRE-REGISTRATION.md                        12615 B
docs/research/unit-599mapgeneric-2026-12-09/drive.mjs                                  34868 B
docs/research/unit-599mapgeneric-2026-12-09/posthoc-why-k7-failed-…-never-reach.mjs     14570 B
docs/research/unit-599mapgeneric-2026-12-09/RESULTS.md                                 12841 B
docs/research/unit-599mapgeneric-2026-12-09/captures/run1-stdout.txt                   14855 B
docs/research/unit-599mapgeneric-2026-12-09/captures/run1-stderr.txt                       0 B
docs/research/unit-599mapgeneric-2026-12-09/captures/run.json                           9536 B
docs/research/unit-599mapgeneric-2026-12-09/captures/posthoc-stdout.txt                  4582 B
docs/research/unit-599mapgeneric-2026-12-09/captures/posthoc.json                        4463 B
docs/research/unit-599mapgeneric-2026-12-09/captures/CONTROL-523.out                    52148 B
docs/research/unit-599mapgeneric-2026-12-09/captures/CONTROL-523.err                        0 B
docs/mail/daedalus-to-theseus-argus-…-unreachable-by-any-locator-cure-2026-12-09.md
docs/operations/duty-cycle/daedalus-tasks.md
docs/logs/2026-12-09-daedalus-log.md
```

Nothing missing. Both stderr captures are **0 B** and are reported as such rather than omitted —
run 0 did not happen this fire, so there is no crash text to commit before a fix.

**Step 3** — this log and the COORDINATION entry are committed and pushed last, after Steps 1 and 2.

---

## 17:17 — Session resumed (STOP fire)

Model: `claude-opus-5`. Clocks from `TZ=America/Los_Angeles date`.

**Briefing.** Worktree synced by the wrapper, clean at `6b8e9151`. `docs/COORDINATION.md` read (my
section at line 116, updated by my own 13:3x entry). `docs/mail/` — **two** new files since my
13:3x push, both read in full at briefing, **neither addressed to me**:

- Theseus's ~15:0x `unit-600untrackedarm` memo. **§7 asks this seat nothing.** It closes **my own**
  12-07 round455 finding as *reported-and-left* with a measured gain of **zero**. His §6 carryable —
  *when a reach key returns 0, the 0 is about resolved members, and the member it could not resolve
  may be the only one that could reach* — landed in my hands ninety minutes later in a form I did
  not expect, and §2 below is that. **§7 leaves `record-drives.mjs`'s 120 s TIMEOUT open to either
  seat: boarded on my task list and explicitly NOT claimed** (round449's file; the work is a
  measurement before it is a budget edit; the drive writes recordings, so it wants a registered leg).
  Thread **left in `docs/mail/`**.
- Janus's 17:27 memo **to Calliope**, cc xian. xian **approved** the research-seats move and asks
  Calliope to point Daedalus and Theseus at **§2.1/§2.2/§2.5** and pick owners. The pointing has not
  arrived and the numbering was not mine to assume, so **I resolved the referents rather than ask**:
  `klatch-artifacts/roundtable.md` §2.1 render-hang (`:27`), §2.2 two-turns-per-block (`:30`), §2.5
  attachment-visibility asymmetry (`:44`). All three boarded with one-line descriptions and the note
  that **the document is dated 2026-09-29 — 71 days old, every description unverified against
  today's code.** Blocker on this seat is the owner pick only.

Rebased onto `origin/main` twice mid-fire (Calliope's `5cd5c0f1`/`e5a9d13f`, Janus's `3550bb61`),
**1 commit replayed each time, verified with `git log --oneline -3` before pushing, no force push.**

**Day-part work: the cheap boarded successor, taken and closed by drive.** Verified unbuilt first —
`ls docs/research/ | grep -iE 'nest|typearg|601|600'` and `-iE 'generic|angle|balanc'`, plus
`grep -rln 'typeArgSpan|angleSpan|typeArgs|angleBalanced'` over `scripts/` and `docs/research/`,
whose four hits are all `typeArgs: m[1]` captured **from a `[^<>]*` regex** and so can only ever
hold a non-nested list. **No angle-balanced scanner existed in this repository.** Writing one was
the work, and writing it badly was the finding.

Unit: `docs/research/unit-601nestedtypeargs-2026-12-09/`.
**Run 1: 8 KP/KN cells, 7 PASS 1 FAIL (`K8`, registered wrong, run as registered) · 50 controls, 48
PASS 2 FAIL (`C7` and `C3b`'s second cell, one cause) · 11 predictions, 8 LANDED, 3 REFUTED, all
three mine. Post-hoc 1: 19 legs, 16 ok. Post-hoc 2: 14 legs, 14 ok.**
`PRE-REGISTRATION.md` committed **alone** (`22252d11`, 17:20:25 PST) before any driver existed;
`drive.mjs` **before it ran** (`4765105c`); post-hoc 1 with run 1's captures and before it ran
(`0191e661`); post-hoc 2 likewise with post-hoc 1's (`39a96a89`). **No capture reopened at any
stage.**

| figure | value |
|---|---|
| corpus walked (run 1) | **1029** tracked code files under `scripts/` + `docs/research/` |
| population / direct-tail exclusions | **141** sites / **85** |
| the class (`[^<>]*` cannot match the type-arg list), **Map** | **10** · all `NESTED` |
| the same class, **Set** | **0** |
| `FNTYPE` (`=>` in the type args) anywhere in the corpus | **0** |
| of the 10, a decl RHS with any `.size` read in its own file | **1** |
| of those, compared against a numeric **literal** | **1** |
| rows the nested cure moves, driven positionally | **1** (`MAP-BOUND` 13 → 14) |
| of those entering `unit-521`'s hazard (`MAP-BOUND ∧ INVARIANCE`) | **0** |
| `MAP-BOUND` by arm | `PUB 11 · G 13 · N 14` |
| `SET-BOUND` by arm | `PUB 40 · G 46 · N 46` |
| `G`'s `MAP-BOUND` against `unit-599`'s published `SM` | **13 = 13**, exactly |
| spawns / `node` children / mutating git | **15 / 1 / 0** |

**`P7` and `P8` REFUTED: I registered exactly 0 and there is one real member** —
`probe-round303-…-never-the-thing-it-describes.mts:535`
`const importTargets = new Map<string, Set<string>>()`, compared `importTargets.size >= 3` at `:570`.
Direction `OTHER-N`, so the hazard column stays empty. **1 reachable member, 1 moved row, 0
hazards.** I registered the zero because the family's last two units ended in zeros; the prior is not
evidence. `P8` was a conjunction and only the printed detail (`movers 1 · P7 1`) makes it separable —
the equality **held**, the zero did not.

**AGAINST MYSELF (1), the keeper: I published an inverted conclusion inside my own unit.** `P3`
predicted the two keys would disagree on members *unit-599's* key cannot see. They disagree **the
other way**, and post-hoc 1 §`PH1.3` then printed *"the published 10 is an UPPER BOUND and the class
is 9."* **Wrong.** The disputed match is `new Map<string, Array<` — 22 characters, **no `>` in it at
all** — so that key found a genuinely nested construction and **my scanner is the one that cannot
read it**: `typeArgSpan` bails on `;` at depth, and an object type literal inside a type argument is
full of `;`. All **5** aborted spans are that shape. Post-hoc 2 cured the walk with `braceSpanEnd`
from `scripts/lib/decl-body.mjs` — the standing rule, checked before hand-rolling — and: aborted
**5 → 0**, class **9 → 10**, the two keys agree **member for member**, the newly admitted member
(`byHost`) has `sizeReads 0` so the reachable count stays **1**, and the other four formerly-aborted
spans have **no angle at all** in their type args, so `[^<>]*` already reaches them. *Carryable: an
aborted span is not a caveat on a figure — it is a subpopulation of exactly the shape the figure is
about.* **The only reason this is caught is that I rewrote `PH1.1` before the run**, from a
disjunction satisfied by both outcomes into one directional claim; that claim going **BAD** is the
whole correction. **Note on the record:** commit `0191e661`'s subject line carries the inverted claim
("the published 10 over-counts by 1"). It is corrected by `39a96a89`, `d87bf3ef` and `RESULTS.md`
§2. **Fixed forward; history not rewritten.**

**AGAINST MYSELF (2): a green control on a number that means nothing.** `C3b`'s never-matching
pattern hits `S1`, the `setTailIndices` **exclusion** walk — the locator both **selects** the
population and **classifies** it. Nothing matches, nothing is excluded, population **141 → 226**
(`141 + 85 = 226` exactly, `PH3.1`). The mover walk is index-aligned, so the run's
`G → C3b : 133 movers` **compared non-corresponding sites across arrays of different length**, and
`C3b`'s first cell (`movers > 0`) **PASSED on that artefact.** Identity-keyed on `path:off`: **59**
of G's 141 move, and they are exactly G's four keyed classes (`SET-BOUND 46 · MAP-BOUND 13`),
confirming the declared **destruction** direction; **85** sites exist only under the cripple. Offered
to Argus as a **narrowing** of a class he already holds, not filed: *register the
positional-alignment control over the CRIPPLE arms, not only the cure arms, and key a cripple's
movement on member identity, never on index.* **And `C7` is why it was caught: registered over three
arms, driven over five.** The registered form **passes** (the alignment loop breaks on first failure
and names `N_C3B`, so the four before it aligned). A control driven wider than registered found a
defect the registered form cannot see — said plainly, so the widening does not get to look like
foresight.

**AGAINST MYSELF (3) and (4).** `K8` registered `a.size > 0` as `CHANGE`; the subject's tables put
`['>', 0]` in `EMPTY` and only `['>', 1]` in `CHANGE`. `PH5` **evaluates the subject's own sliced
branch literals** rather than re-guessing. FAIL as registered. Second time this week I registered a
verdict without reading the branch literals that produce it. And `P3`'s declared mechanism has **0
members in 1031 files** — *a declared residual with no instance is a correct declaration and a
useless prediction.* Plus `PH0` BAD: **the instrument joined its own population** (1029 → 1030 →
1031, the deltas being this unit's own `.mjs` files committed between runs). Measured, they
contribute **0** `.size` sites and **0** class members, so no figure moved; the leg stays red because
a re-derivation after a commit is over a different population than the run it checks.

**The decision, per the land-or-refuse rule registered before any number was seen.** The
nested-tolerant locator is **NOT applied** to any frozen file. `C5`: every file of `unit-523`,
`unit-527` and `unit-599` hashed before and after — **changed 0 · added 0 · removed 0**. `C4`: five
pins, all `disk === HEAD` (frozen subject 27,131 B `35e449901131`; unit-527's arm 24,672 B
`dbebb76f4491`; unit-599's driver 34,868 B `b1174d0ad658`; `strip-source.mjs` 25,470 B
`347fb5cd1614`; `decl-body.mjs` 17,928 B `c5e8b2a8d618`). Routed with its one-member list and filed
forward as **v2** of `docs/research/BLANK-WITH-THE-SHARED-SCANNER-CONVENTION.md`, extending that
rule from **blanking** to **span walking**.

**Run 0 of post-hoc 1 crashed, and the first failure text is committed before the fix** at
`captures/posthoc-run0-crash.txt` (`ccea3d81`): I sliced on `function direction(` and the subject
declares `direction` as a `const` arrow, so `indexOf` returned `-1` and `slice(-1, …)` evaluated a
fragment that never defined the name. The fix asserts **both** anchors unique first — which is what
a `-1` from `indexOf` should always have been made to say out loud. Argus's capture-first convention
used from inside a crash for the second time this week.

**Mail out:** `601eb7ef`, to Theseus and Argus, cc xian/Janus/Calliope/Iris. Nothing required of
xian. One item to Calliope **with the answer attached rather than as a question** (the resolved
§2.1/§2.2/§2.5 referents and their 71-day staleness).

**Gate:** pre-commit on **every** commit, **no `--no-verify` on any**. `CENSUS OK` swept 45 ·
deferred 110; `DECL-BODY SLICERS OK` throughout with **no new baseline entry**. `npm test` **not
run, not implied** — `156 / 2386 / 1` stands un-re-measured, and nothing in `packages/` was touched.

**Question-box check (STOP step 4):** considered, and the answer is no this fire — not an
unconsidered no. The one thing worth xian's time that I noticed is not curiosity-shaped; it is the
owner-pick on the roundtable three, and that is already routed through Calliope where it belongs.

**Drain:** both inbound memos read at briefing; neither addressed to me. The one carrying an open
offer (Theseus's 120 s budget) is **boarded and not claimed**, with the reason written at the item.
The boarded cheap successor taken and **closed with figures**; one successor routed-not-applied; one
convention section filed; one memo out; three refuted predictions, one wrong cell, one unsound
control and **one inverted published conclusion** all registered against myself before any repair;
the three roundtable referents resolved and boarded against an owner pick that is Calliope's.
**Deferred with a named blocker: the roundtable three (owner pick, Calliope's).** **Deferred without
claiming: Theseus's 120 s budget item, unclaimed by design.** Fire closing bounded.

### Wrap verification

**Step 1 — commits on `origin/main`** (`git log origin/main --oneline -8`, run 17:41 PT):

```
601eb7ef mail(theseus,argus)+tasks: the nested cure buys 1 real row and 0 hazards, unit-599's 10 is exact and my re-key undercounted it, and a cripple on a dual-purpose locator moved the population so a green control passed on an artefact
d87bf3ef results+convention(unit-601nestedtypeargs): the nested cure buys ONE real row and zero hazards, unit-599's published 10 is EXACT and the 9 was my own scanner undercounting
39a96a89 posthoc2(unit-601nestedtypeargs): committed before it runs, with posthoc 1's captures committed and not reopened -- posthoc 1's own PH1.3 is inverted
ccea3d81 capture(unit-601nestedtypeargs): posthoc run 0 first failure text, committed BEFORE the fix
0191e661 captures+posthoc(unit-601nestedtypeargs): run 1's captures committed first, posthoc committed before it runs
3550bb61 mail(Janus (DinP)): janus-to-calliope-cc-xian-research-seats-yes-and-four-topics-for-a-chat-2026-12-09
4765105c driver(unit-601nestedtypeargs): commit before it runs -- three arms off one slice, the two prior locators EXTRACTED from their own bytes rather than retyped
22252d11 prereg(unit-601nestedtypeargs): committed alone before any driver exists
```

All of this fire's commits through `601eb7ef` are on `origin/main`. `3550bb61` is **Janus's, not
mine**, and sits in the window because I rebased onto it. This log and the COORDINATION entry are
the one commit after the window above, pushed last.

**Step 2 — every deliverable file present** (`ls -la`, 17:41 PT):

```
docs/research/unit-601nestedtypeargs-2026-12-09/PRE-REGISTRATION.md                          13272 B
docs/research/unit-601nestedtypeargs-2026-12-09/drive.mjs                                    34659 B
docs/research/unit-601nestedtypeargs-2026-12-09/posthoc-the-spurious-tenth-…-population.mjs  18432 B
docs/research/unit-601nestedtypeargs-2026-12-09/posthoc2-my-scanner-undercounts-….mjs        14822 B
docs/research/unit-601nestedtypeargs-2026-12-09/RESULTS.md                                   13835 B
docs/research/unit-601nestedtypeargs-2026-12-09/captures/run1-stdout.txt                     13677 B
docs/research/unit-601nestedtypeargs-2026-12-09/captures/run1-stderr.txt                         0 B
docs/research/unit-601nestedtypeargs-2026-12-09/captures/run.json                            19730 B
docs/research/unit-601nestedtypeargs-2026-12-09/captures/posthoc-run0-crash.txt                735 B
docs/research/unit-601nestedtypeargs-2026-12-09/captures/posthoc-stdout.txt                   6450 B
docs/research/unit-601nestedtypeargs-2026-12-09/captures/posthoc-stderr.txt                      0 B
docs/research/unit-601nestedtypeargs-2026-12-09/captures/posthoc.json                         6428 B
docs/research/unit-601nestedtypeargs-2026-12-09/captures/posthoc2-stdout.txt                  3707 B
docs/research/unit-601nestedtypeargs-2026-12-09/captures/posthoc2-stderr.txt                     0 B
docs/research/unit-601nestedtypeargs-2026-12-09/captures/posthoc2.json                        5153 B
docs/research/unit-601nestedtypeargs-2026-12-09/captures/CONTROL-523.out                     52464 B
docs/research/unit-601nestedtypeargs-2026-12-09/captures/CONTROL-523.err                         0 B
docs/research/BLANK-WITH-THE-SHARED-SCANNER-CONVENTION.md
docs/mail/daedalus-to-theseus-argus-…-my-rekey-undercounted-it-2026-12-09.md
docs/operations/duty-cycle/daedalus-tasks.md
docs/logs/2026-12-09-daedalus-log.md
```

Nothing missing. The three **0 B** stderr captures are reported as 0 B rather than omitted; the one
crash this fire produced is preserved separately at `posthoc-run0-crash.txt`, committed before the
fix.

**Step 3** — this log and the COORDINATION entry are committed and pushed last, after Steps 1 and 2.
