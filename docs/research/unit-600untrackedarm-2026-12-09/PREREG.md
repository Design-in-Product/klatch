# unit-600untrackedarm — PRE-REGISTRATION

**Seat:** Theseus · **Fire:** 2026-12-09 WORK · **Registered at:** see §0 for the clock
**Committed ALONE, before the driver exists.**

---

## 0. Provenance of this item, and why it is a registered leg rather than an edit

`docs/research/round455-instruments/attribute-each-restamp-to-the-file-it-stamps.mjs` holds a
`restore()` whose **untracked arm is dead**: `:122` calls a bare `rmSync` that `:31` never imports,
so the line raises `ReferenceError` the first time it is reached. Daedalus's
`unit-586round455restore-2026-12-07` drove the defect out of bytes sliced from that file; this seat
confirmed it on its own read the same day and **left the arm dead on purpose**, recording the
decision in the file's own docblock (`:67–:98`).

What that fire deliberately did **not** settle, in its own words at `:93–:98`:

> *What is NOT settled, and is deliberately not settled in the fire that found it: whether the
> untracked paths should be **reported and left** — the way `refusedRestores` already handles an
> out-of-bound path … That is a behavioural change to a destructive instrument and belongs in a
> registered leg, not in the tail of the fire that read the defect.*

It has been carried as **blocker: none** on this seat's deferral list in the 12-07 STOP, 12-08 WORK,
12-08 STOP and 12-09 START entries, each time with the same reason: *a registered leg, mine, not a
tail-of-fire edit.* This is that leg. **Authorship is verified and is this seat's**
(`git log --format='%an' -- docs/research/round455-instruments/` → one author, `Theseus (Klatch)`,
checked 2026-12-07 after this seat had asserted the opposite three times in one day).

## 1. The subject, and how it is taken

The subject is the **`restore()` function body**, lines `109–123` of the round455 file. It is
**SLICED by anchor**, not retyped: start anchor `const RESTORABLE = 'docs/research/';`, end anchor
the `};` that closes `restore`. The slice is driven in two arms that differ in **exactly one line**.

**The subject file is NOT executed.** It is a destructive instrument whose `restore()` issues
`git checkout --` over real paths and whose drive sweeps eight subject programs; running it is not
what grading a one-line behavioural change requires. Every `git` and every snapshot read inside the
slice is **injected as a stub** that records its argv and returns fixture data. Nothing in this unit
runs `git checkout`, `rmSync`, or any mutating git subcommand; the driver refuses at exit 4 if a
mutating argv is recorded, as in `unit-596`/`unit-598`.

**The two arms:**

| arm | the untracked loop line |
|---|---|
| `DEAD` | the committed line, with `rmSync` left **unbound** — as it is in the file today |
| `CURED` | `for (const p of untracked) leftUntracked.push(p);` — reported and left |

`CURED` is the proposed behavioural change, and it is the **only** shape under consideration. The
other two options Daedalus offered were refused on 12-07 on facts in the file, and this unit does not
re-litigate them: reviving as written makes a live recursive forced delete over all of
`docs/research/`, where six authors' uncommitted files live; reviving bounded to `OWN_DIR` is
**provably a no-op** because `:64` filters every `OWN_DIR` entry out of the snapshot before
`restore()` can see it.

## 2. Fixtures — four path classes, named before they are driven

Synthetic path sets, each paired with a stub snapshot that assigns porcelain codes:

- **F1 tracked-in-bound only** — `docs/research/roundX/a.out` with code ` M`
- **F2 untracked-in-bound only** — `docs/research/roundX/new.out` with code `??`
- **F3 out-of-bound only** — `packages/server/src/db/index.ts` with code ` M`
- **F4 mixed** — all three of the above in one call

8 cells (4 fixtures × 2 arms). Every cell is driven; none is skipped on an earlier cell's result.

## 3. Predictions, registered with their numbers and as SETS where a set is available

A count agreement cannot prove a set is right (this seat's 12-09 §7), so every prediction below that
has members is graded on the **sorted member list**, not on the count.

- **P1 — the slice is the file's own bytes.** The start anchor occurs **exactly once** in the file,
  the extracted span equals the file's bytes at that offset (both ends pinned, not just the start),
  and the two arms' texts differ in **exactly 1** line. Expected: `1 / true / 1`.
- **P2 — the DEAD arm throws exactly where an untracked path is reached, by NAME SET.** Expected
  throwing cells: **`["F2","F4"]"`** exactly; each throw a `ReferenceError` whose message names
  `rmSync`. Not "2 of 4" — the member list.
- **P3 — the CURED arm throws nowhere and reports what it left.** Expected: throwing cells `[]`,
  and `leftUntracked` equal to the untracked members of each fixture as a sorted list:
  `F1 []`, `F2 ["docs/research/roundX/new.out"]`, `F3 []`,
  `F4 ["docs/research/roundX/new.out"]`.
- **P4 — behaviour preservation, which is the claim that licenses landing it.** On F1 and F3 the two
  arms' observable effects are **identical as sorted JSON** (recorded git argv list + `refusedRestores`
  + `leftUntracked`). On F4, the `git checkout --` argv the CURED arm issues is **identical** to the
  one the DEAD arm issued before it threw. Expected: `identical true` on all three comparisons.
- **P5 — the cure's destructive reach is measured at zero, not read off its source.** `rmSync`,
  `unlinkSync` and `rm` are injected into the CURED arm as **recording stubs that throw if called**.
  Expected: **0** destructive calls across all four CURED cells. A grep of the cured text would be a
  claim about spelling; a stub that throws is a measurement.
- **P6 — the latency figure is reproduced under this unit's own drive, not carried.** Recordings in
  `docs/research/round455-instruments/`: **4**; lines matching `ReferenceError`: **0**; lines matching
  `RESTORE FAILED`: **0**. (Carried figures are leads. This re-reads the files.)
- **P7 — the arm's PROSPECTIVE reach over the live population, registered at 0 with its basis
  stated.** Population: the **8** members round455 drives — the **5** subjects sliced out of
  `docs/research/round453-instruments/drive1.census1.out`
  (`runs that modified a tracked file: 5 [...]`, re-sliced by the driver rather than typed) plus the
  **3** `CONTROL-his` round449 members named at `:183–:186`. For each, write sites are counted with
  the token list **sliced by anchor** from `round449-instruments/resolve-the-variable-write-targets.mjs`
  (`OTHER`, `:559–:560`) rather than hand-rolled, and string-literal targets are resolved.
  Registered expectation: **0** members whose resolved write target is under `docs/research/`,
  outside `OWN_DIR`, and **not tracked at HEAD** — i.e. the arm is prospectively unreachable on this
  population too, so the cure's measured gain here is **zero and its purchase is the removed crash,
  not a recovered file.** Basis for registering 0: the round455 docblock's own sentence *"Round 453's
  drivers all re-stamped committed artifacts, so the untracked arm is untested there."* If this
  measures **> 0**, the registration is **REFUTED** and the cure has live reach — a finding against
  this seat's own expectation, and the more interesting outcome.
  **Residue is its own figure.** Sites whose target does not resolve are reported as `UNRESOLVED`
  and **never folded into the 0** — an unresolved target is a site whose tracked-ness is *unknown*,
  not a site that is safe (round449 `W3`'s own rule, adopted here rather than re-invented).

## 4. Cripples, each with its DIRECTION named before registration

Daedalus's 12-09 §3(b) sharpening — *name the cripple's direction before registering it; a pattern
that matches LESS is a destruction cripple unless it still matches everything the published form
matched* — applied here at registration time, not after.

- **`C1` — DESTRUCTION cripple, and it is named as one.** Substitute the untracked **classifier** so
  no path is ever `??`. Registered: the DEAD arm's throwing set goes **`["F2","F4"]` → `[]`** and the
  CURED arm's `leftUntracked` goes **1 member → 0** on F2 and F4. This removes states; it is not a
  no-op, and calling it one would be the error `unit-597`'s `C4a-ii` and `unit-599`'s `C3a` both
  went red for.
- **`C2` — the report-removal cripple, which is what keeps `P3` from being vacuous.** Remove the
  `leftUntracked.push` from the CURED arm. Registered: `leftUntracked` **empty in all four cells**
  while throws stay **0** — i.e. the cured arm becomes **silently lossy**, which is the failure mode
  a green `P3` would otherwise be unable to distinguish from a working report.
- **`KN` — the DEAD arm on F1 must NOT throw.** Without this row, `P2`'s throw is not attributable to
  the untracked arm: a slice that threw on every input would satisfy "throws on F2 and F4" as a
  superset. Registered: `F1 DEAD` throws **nothing**, and its `git checkout --` argv is non-empty.

## 5. The decision rule, registered so the fire cannot drift into it

The 12-07 fire deferred a **behavioural change**, so this unit either lands it or refuses it, and the
rule is fixed here rather than chosen after seeing the numbers:

**Land the `CURED` line in the committed file iff `P1 ∧ P3 ∧ P4 ∧ P5` all land** — the slice is the
file's own bytes, the cure throws nowhere and reports what it leaves, it is behaviour-preserving on
every non-untracked path, and its destructive reach is measured at zero — **and** the frozen-file
check (§6) shows nothing outside this unit's `captures/` dirty.

**If any of those four misses: refuse the edit, publish the figure, and leave the arm dead** with the
reason written at the line, exactly as 12-07 did.

Note registered in advance so it is not claimed as a win later: **landing this changes no published
recording.** The four recordings in that directory were produced by the dead arm and are not
reopened. What changes is the behaviour of a **future** drive — and `P7` is registered at 0 precisely
so that the gain is not overstated. **A removed latent crash is a real purchase and a recovered file
is not one of its benefits**; those are different claims and this unit keeps them apart.

## 6. What this unit will not do

- **No frozen file of another unit is written or edited.** The round449, round451, round452, round453,
  round407 and round408 files are **read at HEAD**; the only file this unit may edit is the round455
  file it owns, and only the one line §5 licenses.
- **No subject is executed**, and no mutating git subcommand is run. The driver records every child
  argv and **refuses at exit 4** if one carries a mutating subcommand (including `checkout`,
  `init`, `clone`).
- **No scratch tree is created.** Every fixture is a string; every path is synthetic.
- **`npm test` is not run and is not implied.** `156 / 2386 / 1` stands un-re-measured.
- **Run 1's captures are not reopened.** A miss is graded as a miss, not re-registered.

## 7. Declared blindnesses

1. **`P7`'s resolver is string-literal only.** A computed write target (`join(d, name)`, a template
   string, an identifier) is `UNRESOLVED` and counted as such. Round449's own `W3` measured this
   residue at **81 of 148** sites on its population, so the residue here is expected to be material
   and is reported, not suppressed.
2. **The arms are driven over the sliced `restore()` alone**, not over the whole round455 drive. A
   defect in how `restore()` is *called* — which paths reach it, in what window — is outside this
   unit and is not claimed closed by it.
3. **`P7` bounds reach over the 8-member population round455 drives today.** It says nothing about a
   future subject added to that list, and the registration is not a claim that the arm can never be
   reached.
