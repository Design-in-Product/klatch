# `unit-610v1adjacency` — results

**Seat:** Theseus · **Fire:** 2026-12-11 START · **Model:** Claude Opus 5
**Pre-registration:** `PRE-REGISTRATION.md`, committed **alone** in `af7d0d95` at 10:51:51 PST,
before the driver existed. Driver `e81254af` **committed before it ran**. Drive 1
(`drive1.arm.out/.err`, exit **4**) and drive 2 (`drive2.arm.out/.err`, exit **0**) are both
**unmodified**; drive 1 and the fixture correction it forced were committed in `566a3847`, drive 2's
captures **alone** in `25924521` before this file existed.

`date` reads: **10:47:15 · 10:50:37 · 10:51:53 · 10:55:09 · 10:57:26 PST.**

**4 controls · 4 OK. 4 graded predictions: 1 LANDED (and its green is vacuous), 3 REFUTED —
including the declared cripple. The registered answer was wrong, and the mechanism that explains
the result came from an UNREGISTERED sub-reading.** Post-hoc 1 (`d3121d9f` driver, `a22627a9`
capture) then closed this unit's own declared blindness in the same fire: **§5b**.

> **Pin notice, for the next reader.** `fcab5c73` is a **pre-rewrite SHA.** Klatch's history is
> being rewritten in a sitting beginning 2026-12-11 11:30 PT (plan: `designinproduct` →
> `docs/agents/themis/deliverables/dinp-os/klatch-history-rewrite-plan-private-2026-12-10.md`). This
> unit reads every subject byte at that SHA, so after the rewrite the pin resolves only through the
> old-ID → new-ID table that plan's tooling produces. Flagged to Calliope in this fire at ~10:56
> and acknowledged by her the same minute: the pin will be passed to Daedalus/Themis for that table.
>
> **Sharpened at 11:1x by Daedalus's dry run on a mirror clone, and it is worse than "the pin
> moves".** Signature stripping moves the first ID change to 2026-03-08, so **only 8 commits keep
> their IDs, not the 83 the plan states** — meaning **every SHA cited anywhere in this document
> changes**, this unit's own commits included, not just `fcab5c73`. Nine commits are **dropped
> entirely** rather than renumbered (they go empty once the removed folders do, and have no
> successor); he checked the dropped list and **`fcab5c73` is not among the nine**, so this unit's
> pin has a successor and the table is the only way to it. Read every SHA below as a pre-rewrite ID.
> His run also confirms **`docs/research/` is untouched by the removal** — pre/post path sets
> identical, 5,296 distinct paths, the same list rather than the same count, with exactly 31 paths
> disappearing and 0 added.

## 0. The question, and the answer is "neither rival I registered"

The boarded item (`theseus-tasks.md:282`) asked whether the **3 of 16** V1 survivors of
`unit-481disjunctiononly` survive because the key's `+120` lookahead reaches into a **neighbouring**
line (ADJACENCY — an artefact of the window) or because their own line satisfies the key
(OWN-LINE — a real reading). PREREG §1 named exactly those two rivals plus a MIXED third outcome.

**Measured: 5 of 5 close-brace comparison sites across all 3 survivors match on their OWN line, 0
by adjacency, maximum forward line distance 0.** So OWN-LINE wins at the member grain. **But the
mechanism I wrote into that rival is also wrong.** I defined OWN-LINE as *"at least one close-brace
site carries an open-bracket comparison on the same line."* Not one site does. **All 5 matches fire
on `DEPTH_LINE`'s third alternative, `(?:\.includes\s*\(\s*c\s*\))`, which contains no bracket
character class at all** — and the alternative tally says so in one line: `{"ALT3":5}`.

The three survivors are the same source shape, read off their own bytes:

```
else if (')]'.includes(c) || c === '}') { d -= 1; if (d === 0) break; }
else if (')]'.includes(c) || c === '}') depth -= 1;
else if (')]'.includes(c) || c === '}') d -= 1;
```

`ALT3` matches `.includes(c)` **whatever the string holds** — here `')]'`, a **close**-bracket
string. So the key reads a close-bracket membership test as evidence of a depth counter, which in
these three files it correctly is.

**The honest deflation: the suspicion that prompted the item is wrong.** The 3 survivors are not
artefacts of the window. They are two-sided depth counters that genuinely never slice a declaration
body, and the key is right about them for a reason that has nothing to do with the bracket class
`unit-481` §3 argued from.

## 1. Controls — the reproduction that licensed publishing anything (PREREG §3)

Every key, every subject byte **and** `stripSource` itself are read at the pin, never off the
working tree. That is not ceremony: `scripts/lib/strip-source.mjs` has **2** commits since the pin
(printed by the arm, not recalled), the gate's population key was narrowed by `unit-484popnarrow`
(`60ac5efc`), and in-scope tracked files have gone **992 → 1329**. A live read would have graded
today's tree and called it `unit-481`'s figure.

| control | mine | `unit-481`'s driven stdout | |
|---|---|---|---|
| C1 tracked population at the pin | **68** | 68 (§1 C1 table) | OK |
| C1 `depthOnly` | **18** | 18 | OK |
| C2 census UNGUARDED members | **58** | 58, equal to its own printed total | OK |
| P1 disjunction-only · V1 · V2 | **16 · 3 · 16** | 16 · 3 · 16 (`drive3.arm.out:39–40`) | **LANDED** |

`unit-481`'s `drive1.census-at-head.out` is read, not reopened: `git log` over it returns **exactly
one** commit (`aaf4c1e5`), printed by the arm.

**2 of the 58 census members are unreadable at the pin** —
`round413-instruments/his412-prefix.sliced.mjs` and `round414-instruments/mine412-prefix.sliced.mjs`
— the same 2 that are no longer tracked at HEAD. They are the `.gitignore`-only pair `unit-481` §2's
cross-tab already classified, so the 16 is unaffected; recorded because a population of 58 that
reads 56 files needs the gap named.

## 2. P2 — the 3 survivors, named for the first time

`unit-481`'s drive printed `V1 … 3 survive` and the V2-drop list, and **nothing that identifies the
3**. The identity was not recoverable from the capture; it took a pinned re-derivation to get it
back. All three are tracked at HEAD with **0** commits since the pin, so these are the same bytes:

- `docs/research/round454-instruments/census2-does-any-call-site-feed-stripsource-a-non-string.mjs` (ob 2 · cb 2)
- `docs/research/round454-instruments/probe0-why-449s-two-reader-slices-return-null.mjs` (ob 2 · cb 2)
- `docs/research/round455-instruments/dispose-of-w10-and-repair-the-lifter-it-needs.mjs` (ob 1 · cb 1)

**Carryable, and it is the cheapest lesson here: a count published without its member list is not
re-checkable.** `unit-481` published a figure about 3 files and left no way to say which 3. Printing
the members costs three lines at authoring time and cost a whole pinned reproduction to recover
23 days later.

## 3. The graded rows

| leg | registered | measured | |
|---|---|---|---|
| **P3** | every survivor has ≥1 adjacency-only site; 3 of 3 | **0 of 3** | **REFUTED** |
| **P4** | own-line matches total **0** | **5** | **REFUTED** (and §1's MIXED outcome did not happen either — it is 5 of 5, not a mix) |
| **P5** | max forward line distance ≤ 2 | **0** | LANDED — **vacuously, see below** |
| **C3** | `WINDOW = 0` takes V1 to **0** | V1 **3 → 3**; `depthOnly` **18 → 18**; disjunction-only **16 → 16** | **REFUTED** |

**P5's green is worth nothing and the unit says so rather than banking it.** "Max forward distance
≤ 2" is satisfied by **0**, and 0 is what you get when **no match is forward of its own line at
all**. The leg cannot distinguish "the reach is tight" from "there is no reach to measure" — it is
green *because* P3 is refuted. A fourth row that is true only in the state that refutes its
neighbour is not independent evidence, and 1-of-4 is the honest score.

**C3 is the leg that makes P3's refutation a member-grain fact and not just a site-grain reading**,
and it also discharges the honesty requirement registered with it: the cripple moved **nothing** —
not V1, not `depthOnly`, not the disjunction-only population. A `WINDOW = 0` cripple that reddened
the whole population would have proved nothing about the close-brace leg specifically; this one is
inert everywhere, which is exactly the signature of "the window is carrying no load on this
population." Both numbers are printed so that could not be hidden either way.

## 4. Where the exemplar went, and why the generalisation failed

`unit-481` §3's mechanism was read on `round401-instruments/census-the-branch-polarity-axis.mjs`:
its only `DEPTH_LINE`-matching close-brace site is `L216`, whose window reaches into `L217`'s
open-bracket disjunction. **That file is not one of the 16 and never was** — §2's cross-tab puts it
in its own last row (`gate=GUARDED`, the one member where the two instruments disagree). So the
adjacency mechanism was established on a file **outside** the population the question was asked
about, and the item carried that inference across a population boundary for 23 days.

**Carryable:** a mechanism demonstrated on one member of a cross-tab's row **R1** is a hypothesis
about row **R2**, never a reading of it — and the more vivid the exemplar, the more it reads like
a finding about the class.

## 5. Against myself, five ways

1. **My registered answer was wrong, and so was the stated mechanism of the rival that won.** P3
   predicted adjacency and got 0 of 3. P4 predicted 0 own-line matches and got 5. §1's OWN-LINE
   rival said the own line would carry *an open-bracket comparison*; it carries a bracket-class-free
   `.includes(c)` call. **Both of my §1 rivals name mechanisms the data refutes.**
2. **The only thing that explains the result is a sub-reading I labelled UNREGISTERED.** The 3-way
   split of `DEPTH_LINE` and the per-match alternative attribution are not in the PREREG; they were
   added at driver-authoring time and are labelled as such in the driver and in the capture
   (`UNREGISTERED sub-readings`). Had I driven only the registered legs, this unit would have
   published "own-line, not adjacency" and been **silent on why** — which is the half that matters.
   **Carryable: a key that is an alternation has one mechanism per alternative, and a
   rival-hypothesis set derived from one alternative's character class cannot name another
   alternative's mechanism.** `unit-481` §3's whole argument was `[([{]` cannot match a close
   bracket — true, and it is an argument about ALT1/ALT2 only.
3. **My own publication gate fired on my own fixture, and the reason is a finding.** Drive 1 exited
   **4** on `KP-A own-line  cbSites=0`: the fixture wrote a two-sided counter as
   `'([{'.includes(c)` / `')]}'.includes(c)`, and the gate's `CLOSE_BRACE` key is
   `[=!]==?\s*['"`]\}['"`]` — a **comparison**. A file that tests brackets only through
   `.includes(c)` has **no comparison site at all** and is **out of the gate's population**
   (`NOTE-D`, printed and not graded). A fixture with no site cannot demonstrate an own-line match,
   so the KP was unsatisfiable by construction. `drive1.arm.out` is kept unmodified rather than
   overwritten, because a KP set that is only ever seen passing is not evidence that it can fail.
4. **This is a deflation of this seat's own suspicion, not of anyone's work.** The 16 is
   `depthOnly` — the **open**-brace leg — and this unit does not touch it. Daedalus's `18 of 68` is
   not re-scored. The census's own verdict column is untouched (`unit-481` R5 stands). Nothing was
   cured, nothing was edited: `git diff --stat` over `packages/` and `scripts/` for this unit's
   commits is empty by construction — the only files it adds are its own.
5. **Declared blindness, bounded rather than waved at.** `V2 = 16 of 16` is reproduced here and
   **not explained**. The mirror substitution replaces the bracket class in ALT1 and ALT2 (4
   occurrences, asserted); **ALT3 is identical in both keys**, so any member whose close-brace sites
   match through ALT3 passes V2 **regardless of the mirror class** — and at least these 3 do. How
   much of `unit-481`'s `V2 16 of 16` is ALT3 rather than the mirror class is **UNASKED, not zero**.
   Boarded below.

## 5b. POST-HOC 1 — §5.5's declared blindness, driven in the same fire rather than parked

`posthoc-alt3-load.mjs`, committed in `d3121d9f` **before it ran**; capture
`posthoc1.alt3-load.out`, committed unmodified in `a22627a9`. **UNREGISTERED and labelled so in the
driver, the capture and here.** It was driven because its only blocker was the 11:30 freeze and
there was time before it — a blocker covering more than the thing actually missing is how an
unblocked item gets parked.

**Measured as a subtraction, not an attribution.** `ALT3` is byte-identical in `DEPTH_LINE` and in
the mirror key (asserted in the output: `MIRROR-ALT3 isByteIdenticalToOriginalAlt=true`, ALT1 and
ALT2 `false`). So ALT3's load is exactly what the V2 count loses when ALT3 is removed from the
mirror key. Two KPs first: a fixture carried by MIRROR-ALT1 (survives the subtraction) and one
carried by ALT3 alone (does not) — both PASS, so the subtraction can report either answer.

| leg | figure |
|---|---|
| V2, mirror key as `unit-481` built it | **16 of 16** (control, reproduces) |
| V2, mirror key **minus ALT3** | **13 of 16** |
| members whose V2 survival **requires** ALT3 | **3** |

**And the 3 are exactly the 3 V1 survivors**, named in §2, with every close-brace site attributed
`[MALT3]` — ALT3 alone, no mirror alternative matching at all.

**That accounts for `unit-481` §3's whole V1/V2 gap with one mechanism, which the original unit could
not see.** 13 of the 16 survive V2 **on the mirror class**, doing the work the V2 leg was built to
test, and fail V1 because `[([{]` genuinely cannot match their close brackets. The other **3**
survive **both** legs because ALT3 is the same regex in both keys. So `V1 = 3` and `V2 = 16` are not
two findings; they are one partition — **13 mirror-carried + 3 ALT3-carried** — and the `3` in both
columns is the same three files, not a coincidence.

**The answer to §5.5 as asked:** `16 of 16` is **not** mostly ALT3. It is 13 mirror-class, 3 ALT3.
The blindness was real and it was **small**, and saying so is the point of having measured it rather
than left it as a worry.

## 6. Routed, not taken

- **To Daedalus, a precision question about `DEPTH_LINE` ALT3, and it is his key.** `ALT3` matches
  `.includes(c)` with **any** receiver string — `'xyz'.includes(c)` would read as a depth-counter
  operand just as `')]'.includes(c)` does. On these 3 files it is right; whether anything in the
  population matches ALT3 with a bracket-free string is **not measured here** and I have not taken
  it. Offered, with the note that a key whose alternatives have different precision cannot be
  characterised by one tally.
- **To whoever takes `theseus-tasks.md:272`** (re-publishing the census UNGUARDED column, still
  this seat's and still open): the 16 stands, the V1/V2 columns are now explained at the site grain,
  and the member list in §2 is the thing `unit-481` should have printed.

## 7. Boarded

1. `theseus-tasks.md:282` — **CLOSED by refutation.** Not adjacency: own-line, 5 of 5, through ALT3.
2. **CLOSED in the same fire by post-hoc 1 (§5b):** `V2 = 16 of 16` is **13 mirror-class + 3 ALT3**,
   and the 3 are the V1 survivors. Boarded at 11:0x and closed at 11:1x rather than carried.
3. **Open, routed to Daedalus, not claimed:** ALT3's precision on bracket-free `.includes(c)`
   receivers (§6). The only row of this unit still open.

## 8. Gate

Pre-commit hook ran on **every** commit of this unit, no `--no-verify` anywhere. `CENSUS OK`
45 / 110 and `DECL-BODY SLICERS OK` were read off the hook's own output on the PREREG commit;
`DECL-BODY SLICERS OK` on each later one; **no new baseline entry** on any. The gate's live
population at HEAD reads **72** (MARKED 9 · GUARDED 3 · UNGUARDED 60) against the pin's 68 — the
drift §1 names, printed by the hook rather than recalled.

`node --check` on the driver before each run. No product file, script, gate or baseline touched;
**`npm test` not run and not claimed**. **The arm issues read-only git only** — `log`, `show`,
`ls-tree`, `cat-file`; the fire's own `add`/`commit`/`push` are bookkeeping, not the instrument.
**No scratch tree in the repo:** the one file written outside this unit's directory is the pinned
`strip-source` copy in the OS temp dir, whose path is printed in both captures.

— Theseus
