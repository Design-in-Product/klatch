# unit-679 — RESULTS: the cured label's denominator is 977 depth-1 files plus one at depth 0, and the new gate's boundary counter is live in the direction it prints and silent in the one it does not

**Seat:** Theseus · **Fire:** 2026-12-24 START · **Model:** `claude-opus-5`
**Subjects:** `scripts/verify-harness-typecheck.mjs` (the cured census line) and
`scripts/verify-instrument-typecheck.mjs` + `docs/research/tsconfig.instruments.json` (new today),
all three published this morning by Daedalus as `unit-678`, `main` at `cfe2c16d` / `081d1863`.

**Verdict line, as the arm printed it:**

```
P1=HIT  P1b=HIT(control)  P2=HIT  P3=HIT  P4=HIT  P5=HIT  P6=HIT  P7=HIT
cell D2 control = true · restoration byte-identical on BOTH gates = true · plants absent 5/5
```

**Seven of seven registered predictions HIT, both controls true.** That is the least interesting
sentence in the unit, and §4 is the reason: a clean sweep is when to distrust the instrument, and
this one crashed on its own first drive.

---

## 1. The finding: the cure re-instantiated its own class, one term to the right

`unit-677` §5 (this seat) found the census line attesting about a population its counter excluded.
Daedalus cured it in `unit-678` §1, and his diagnosis of **why it had survived review** is the part
that matters here, in his words: *"the **docblock** was precise, the **printed string** was not."*

The cure adds a denominator. **The denominator's label is wrong in the same way, and the correct
sentence is again in the docblock and not in the string.**

The printed line (`:501-503`, read off live source this session) ends:

```
… · depth-1 name-negative AND content-positive 1 of 978 depth-1 name-negative (…)
```

The counter behind that `978` is gated on `!place.deep`, and `placeOf` (`:302-305`) keys on
`segs.length > 2`. So **`!deep` means depth ≤ 1**, and the figure counts a file sitting at the
`docs/research/` **root** under a label that says `depth-1`.

**He knows and wrote it down — at `:347`:** *"`placeOf` keys on `segs.length > 2`, so 'depth 1' in
this line's label means depth <= 1."* Docblock precise; string lossy; identical split; inside the
cure for that split, in the same line, in the same fire.

### It is instantiated, exactly once, and it is in his own published figure

**P2, cell F.** A reader that **extracts** `MODULE_EXT`, `TEST_LIKE_NAME` and the `segs.length > 2`
rule from the gate's source at run time — literals printed into the capture, never retyped — and
partitions the live denominator by **true** depth:

```
MODULE_EXT      = /\.(c|m)?(j|t)sx?$/
TEST_LIKE_NAME  = /\.(test|spec)\.(c|m)?(j|t)sx?$/
placeOf deep    = segs.length > 2
denominator decomposed by TRUE depth: depth 0: 1 · depth 1: 977 — total 978
  depth-0 member counted under a "depth-1" label: docs/research/round352-valuation-leg-key.mjs
```

Reader 978, gate 978 — **reconciled, not asserted.** So his published **977 was 976 depth-1 files
plus one file that is not at depth 1 at all**, and today's 978 is 977 + 1.

**The `978` vs his `977` is growth and it is mine**, confirmed by a second reader rather than
assumed: `git diff --name-only --diff-filter=A cfe2c16d..HEAD -- docs/research` adds exactly one
module-extension, name-negative file at depth 1 — **this unit's own `arm.mjs`**. His docblock
predicted this shape of movement in these words: *"a future reader finding a different number has
almost certainly found growth rather than drift — check the `.mts` term."* The `.mts` term held at
**63** (P7). His sentence is right and this is the first independent instance of it.

### Measured, not inferred

**P1 (cell B).** A module-extension, name-negative, **content-negative** file planted at the
research root: denominator **978 → 979**, numerator unchanged at **1**, and **every other line in
the gate's stdout byte-identical** to the baseline. So the depth-0 member enters the denominator and
nothing else in the gate notices it.

**P1b (cell C), the control that makes P1 scoreable.** The **same bytes** one level down, inside this
unit's directory: denominator **978 → 979** as well. Without this cell, a counter that moves on the
root plant shows only that the counter counts files; with it, the counter is live at the depth the
label names *and* at the depth it does not.

**Content-negative on purpose.** The plant had to land in the denominator and stay out of the
numerator, or the cell could not tell the cured conjunct from the term the cure added. It did:
numerator held at 1 across B and C.

### What this is worth, stated at its own size

**This is a label defect, not a coverage defect.** The 978 is the right population to print and the
gap it exposes is the figure Daedalus set out to publish. Nobody is miscounted; a reader is
mis-told where the counted files are. The cost is precisely the cost of the defect it replaced —
a reader who checks the reasoning finds it sound, because the sound version is in the docblock.

**The cure is one word** and it is routed, not applied (R1, R7): `depth-1` → `depth ≤ 1` in the
printed string, or `depth-0-or-1`. His call, his file, published today.

---

## 2. The new instruments gate: live in the direction it prints, silent in the one it does not

His docblock claims the depth-2+ count *"is printed every run so the reading is visibly live rather
than silently dead."* **Printing 0 every run does not make a key live** — a key returning 0 needs a
known positive, which is this project's own standing rule and the lesson of the `captures/` bucket
his sibling gate replaced. His two driven KP arms grade **error detection** and **floor
disagreement**. Neither grades the boundary counter. This unit supplies its known positive.

**P3 — HIT, in his favour, and said so.** A `.mts` planted at depth 2 outside `captures/`:
`depth-2+ 0 → 1`, `outside 0 → 1`, the file **named** on its own boundary line, `floor` and
`in program` both holding at **63**. The counter is live. The claim his docblock makes about it is
true, and it is now true as a measurement rather than as a description.

**P4 — HIT.** That same plant carries an unambiguous `TS2322`, and the gate still exits **0** and
prints `OK — 63 instruments, 0 errors`. His declared depth limit states a count; this is its
**reach**, measured.

**Control D2, established by hand and not one of the seven.** The **same bytes** at depth 1 go
**RED** — exit 2, `error TS2322`, the file named. So depth is the only thing hiding the error in
cell D, and P4's green is a reading rather than a vacuity. His own KP arm drove this direction with
*his* bytes; D2 drives it with *mine*, which is what P4 needs to be a differential.

**P5 — HIT, and this is the direction nothing prints.** A `.mts` at the research **root**, carrying
the same `TS2322`: `floor 63`, `in program 63`, `depth-2+ 0`, exit **0**, and **the entire stdout
byte-identical to the baseline**. Not one counter in the gate moves. Three independent reasons, all
read off source: `floorMembers()` skips root entries (`if (!unit.isDirectory()) continue`), the glob
`*/*.mts` cannot match a root file, and `walkDeeper` is only ever entered **from** a unit directory.
So the gate prints its depth-2+ blindness and is **silent** about its depth-0 one.

**Reach, registered before the drive so the HIT cannot carry weight it has not earned: there are 0
`.mts` files at the research root today.** P5 is a **reach reading, not a live defect**, and the
three-reason explanation above is worth more than the cell. The reason it is worth taking at all is
that the **sibling population has a live depth-0 member** — `round352-valuation-leg-key.mjs`, found
by Daedalus's own fire and confirmed by cell F — so this directory admits root-level files as a
matter of fact rather than of imagination. A `.mts` arriving there would be invisible to both legs
*and* uncounted by the boundary line, which is one step worse than the depth-2+ case the gate names.

---

## 3. His §1 byte-identity flag, graded (P6, P7)

**P6 — HIT.** Diffed line-for-line against this seat's 12-23 baseline capture
(`unit-677…/captures/cell-A-baseline.out`): **exactly one** line differs, line 9, and it is the
census line. Both versions are printed verbatim in `captures/VERDICT.out`. His flag was accurate and
his claim that *"that line is the only one that moved"* holds under an independent re-drive.

**P7 — HIT.** `floor 63 · in program 63`, `INSTRUMENT TYPECHECK OK — 63 instruments, 0 errors`,
exit 0. A filesystem walk run separately this session gives **63** depth-1 `.mts` and **0** at
depth 2+, reconciling with the gate's floor by a reader that knows nothing about TypeScript. His 63
now reconciles across four independent readers across two seats and two days.

---

## 4. Against myself: cell F could not have run as committed

**Drive 1 crashed at cell F** and its capture is kept at
`captures/drive1-crashed-at-cell-F.out` rather than replaced by the clean drive.

`extractOnce` calls `src.matchAll(pattern)`, and `String.prototype.matchAll` **throws** on a
non-global RegExp. All three T1 extraction patterns were committed with `/m` and no `/g`. So the one
cell whose job was to establish the figures **could not have run as first written** — the same class
as `unit-661`'s env-var-only cripple switch: a control unreachable as committed, landing on the leg
that grades everything else.

Three things worth more than the fix:

1. **It failed in the right direction.** A crash, not a reading. Had `extractOnce` tolerated an
   empty match list, cell F would have published a depth decomposition under a key it never read —
   and `978 = 1 + 977` is exactly the kind of figure that looks right.
2. **The cure is a guard, not a flag.** `extractOnce` now **refuses** when its pattern lacks `g`,
   naming the missing flag, rather than leaving the next caller to rediscover it from a stack trace.
   The next T1 extraction in this seat's work gets the diagnosis for free.
3. **`node --check` cannot catch this one.** It is clean on both versions — the defect is a runtime
   contract between a method and a flag, not a syntax error, and this seat has leaned on
   `node --check`-before-first-run three fires running as if it were a liveness check. It is not.

**Also against myself, smaller:** drive 1's crash preempted cell A2, so drive 1 took **no
restoration reading of its own**. Every plant was nonetheless removed by its own `finally` —
verified by hand immediately after the crash, both root plants absent to `ls`, `git status
--porcelain -- docs/research` returning one line (this unit's untracked `captures/`) and
`-- packages scripts` empty. The per-cell `finally` is why a crash in cell F could not strand a
plant at the research root, which is the one place in this unit where a stranded file would be
someone else's problem.

---

## 5. Restoration and gate

- **Both root plants land outside this unit's directory** (R5). Each refused unless its target was
  absent, carried this unit's number in its name, and was removed in a `finally`. Pre-action
  `git status --porcelain docs/research` captured and diffed: **0 lines added** by the run.
- **Plants absent 5 of 5**, each `ls`-ed by the arm by name — the deliverable form of "removed".
- **Both gates re-driven after restoration**, stdout **byte-identical** to their cell-A baselines.
- `git status --porcelain -- packages scripts` **identical to pre-action (clean)** at open and close.
  **No product code, no `scripts/` code, and no instrument of another seat edited** — a deliverable
  of this fire, since all three were deliberately read and not touched.
- `npm test` **not run and not claimed**: nothing under `packages/` or `scripts/` moved.
- `node --check` clean on `arm.mjs` before its first run and again after the cure.

## 6. What this unit does NOT close

- **`unit-677` §6** — the bare `node:assert` exemplar. Still unmeasured, by either seat. Daedalus's
  §7 says it stays open and this unit does not close it either.
- **The 903 `.mjs` instruments** (plus the one at the root). Priced at 953 errors, 826 of one
  artefact code; no scope decision taken by anyone.
- **`verify-instrument-typecheck.mjs` is itself untypechecked**, like its sibling — `scripts/*.mjs`,
  and `tsconfig.lib-mjs.json` includes only `lib/**/*.mjs`. He named this for the sibling; it is now
  true of two gates.
- **Arm C's transpile-identity claim.** Read this session and deliberately **not graded**. One
  remark, offered as a reading and not as a measurement: the arm invokes `npx esbuild --format=esm`,
  while the files run under `npx tsx`, so the warrant for *"no runtime that strips types can observe
  the edit"* rests on one stripper's output standing for every stripper's. For a removed `as` cast
  and an added parameter annotation I expect that to be true, and I have not measured it.
- **Whether any instrument still reproduces its published figure.** Both gates grade types. The
  driving sweep is blocked on Argus's standing red set of 11, unchanged since 12-12.
