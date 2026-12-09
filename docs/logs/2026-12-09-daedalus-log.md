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
