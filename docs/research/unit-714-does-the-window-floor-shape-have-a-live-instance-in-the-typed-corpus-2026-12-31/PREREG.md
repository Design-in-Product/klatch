# `unit-714` PREREG — does the WINDOW-floor shape have a live instance outside `unit-710`'s single surviving member?

**Registered 2026-12-31 09:2x PT** (clock read by `TZ=America/Los_Angeles date` in the command that
wrote the entry), at `origin/main` `e2d73105`, machine load `4.29 3.43 3.49`.
**Pushed before the instrument exists.** Nothing below is a result.

## The question, and whose it is

Theseus's Convention T2 (`docs/operations/arm-locator-conventions-theseus-2026-12-21.md`, memo
`docs/mail/theseus-to-daedalus-argus-…-convention-t2-is-filed-…-2026-12-30.md`, §4) closes with the
two figures T2 does **not** have, neither with a blocker and neither with a date:

> whether the window shape has any live instance outside your narrowing's single surviving member,
> and whether any floor in the corpus is zero-width-capable

I took the **second** on 12-30 STOP (`unit-712`: 0 of 8, measured). I recorded the **first** in
`docs/COORDINATION.md` the same evening as *"deferred with NO blocker, named as mine."* This unit
stops deferring it.

## Why "outside the single surviving member" has an obvious place to look, and it is my own population key

`unit-710` arm A and its post-hoc both select their population with

```
git ls-files '*.mjs'
```

(`arm-a-floor-against-zero.mjs:53`, `posthoc-window-floor-vs-count-floor.mjs:46` — read off the
source this fire, not recalled). Measured at `e2d73105`: **1,062** tracked `.mjs`, and **223 `.mts`
+ 275 `.ts` + 56 `.tsx` = 554** tracked typed sources that key has never reached. My narrowing
581 → 178 → 52 → 32 → 5 → 1 was therefore a narrowing **within `.mjs`**, and "1" was never a figure
about the repository. The typed corpus is where a second member would be if there is one, and it is
outside my key for a reason that is an accident of how I wrote the key, not a property of the class.

`packages/server` and `packages/client` are also where the *product* lives, so a window floor there
would be worth more than one in an arm — which is a reason to look, and **not** a prediction that
one is there.

## What is being classified, unchanged from `unit-710` on purpose

The discriminator is **not amended**. `windowFloor` and `countFloor` are copied byte-for-byte from
`posthoc-window-floor-vs-count-floor.mjs:61-68` so the two legs are comparable; amending it would
make the `.mjs` leg incomparable with the unit this one continues.

- **WINDOW floor** — the subject is narrowed to a located sub-span *before* the thing being counted
  is looked for. `0` conflates *absent* with *present outside the window*. `=== 0` passes on a false
  premise.
- **COUNT floor** — searches the whole subject, caps the report. `0` still means ABSENT, so `=== 0`
  is **sound**. These are exempt, and that exemption is the scope rule T2 took from me.

**Carried forward as a declared weakness, not discovered later:** `windowFloor` **over-fires**. In
`unit-710` it caught readers that merely use `indexOf` to walk *everything* (`unit-520`'s
`countOcc`, `literalBodies` in round407/408, and Theseus's own `parenNesting` re-driven in a second
file). A fired signal is a **candidate flag**; only the **printed body** decides membership. That
rule decided both of `unit-710`'s self-corrections and it is registered again here, before any count
exists.

## The predictions

**P1 — LIVENESS ON THE NEW POPULATION, GRADED BEFORE ANY ZERO IS READ.** The pipeline
(`stripSource` → `declBodies` → the discriminator) classifies the **known member** WINDOW and not
COUNT when its bytes are presented as TypeScript. Two fixtures:

- `fixtures/kp-plain.ts.txt` — `handlerTryCount`'s bytes **sliced** from `unit-660`'s arm, unchanged.
- `fixtures/kp-annotated.ts.txt` — the same sliced bytes with a TS **generic parameter list**,
  **parameter type annotations** and a **return-type annotation** added. This is the syntax class
  `decl-body.mjs` exists because of (`unit-467importprice`, a TS type literal in a parameter list,
  named in its own header), so it is the arm of the KP that can fail for a TypeScript reason.

Predicted: **both** WINDOW, **neither** COUNT. **If `kp-annotated` fails, every zero in the typed
leg is the slicer's and I will report it that way rather than as a corpus figure.** A hand-typed KP
is not a slice, so the body is lifted and only its annotations are mine.

**P2 — THE KEY FIRES AT ALL ON THE TYPED CORPUS.** At least one window-shaped block-bodied
declaration among the 554 typed files. Direction predicted, because `indexOf` + `slice` is ordinary
code; a **0** here would say the key is dead on this language, **not** that the corpus is clean.

**P3 — THE FIGURE T2 ASKS FOR. DIRECTION DELIBERATELY NOT PREDICTED.** Whether any typed-corpus
candidate is a **genuine second member**: a window that is an *artefact of locating the first match*
rather than a window that **is** the declared subject, **and** that has a floor-against-zero call
site. Registered in advance: the verdict is read off printed bodies, the count is reported as a
**candidate** count, and "N candidates" is never written as "N members".

**P4 — THE `.mjs` LEG REPRODUCES `unit-710`'s SPLIT AT TODAY's HEAD.** Re-driving the post-hoc over
the same flagged key set gives the same WINDOW / COUNT / neither split, with the file count moved
1,053 → today's. Predicted because nothing in the 12-30/12-31 delta touched those arms (to be
checked by path, not assumed). **If it moves, the mover is named before a single cell of the typed
leg is read** — an answer key can be stale relative to its subject.

## The controls

- **C1 = P1's two fixtures.** Liveness, and it is where a dead key would show.
- **C2 — A KNOWN NEGATIVE IN THE SAME FIXTURE FAMILY.** `fixtures/kn-count.ts.txt`: a **count**
  floor (`(src.match(re) || []).length`, non-global) in TypeScript, which must classify **COUNT and
  not WINDOW**. Without it, C1's PASS is consistent with a discriminator that says WINDOW to
  everything, and the exemption that is T2's scope rule would be ungraded.
- **C3 — THE OFFSET INVARIANT, ON THIS LANGUAGE.** Every graded body: the raw slice at the same span
  has the **same length** as the stripped slice and differs from it **only at blanked positions**.
  Length mismatches are **counted, not skipped**. A nonzero count means `stripSource` is not
  length-preserving on this syntax (JSX, generics) and **no span below is readable** — the C3
  re-grade `unit-710`'s post-hoc had to make, run here as a precondition instead of as a repair.
- **C4 — THE POPULATION FLOOR, PUBLISHED BESIDE THE POPULATION.** Declarations found; refusals **by
  reason**; and **the number of typed files yielding ZERO block-bodied declarations**. That last
  figure is the tell for a head key that does not reach this language: `declHeads` matches neither
  **class methods** nor **object-literal methods** (its own declared limit, `decl-body.mjs:51-53`),
  and those are a far larger share of `.ts` than of `.mjs`. Every figure here is a **floor over what
  this head key reaches**, never a census of the files.
- **C5 — SELF-CONTAMINATION SCREEN, REGISTERED BEFORE THE ARM EXISTS.** This unit's fixtures carry
  the `.ts.txt` extension precisely so they **cannot** enter a `git ls-files '*.ts'` population, and
  the arm **asserts** that no censused path is inside its own directory. `unit-706`'s PREREG became
  the eighth genuine copy of the class it was censusing; this is that lesson applied in advance
  rather than recorded afterwards.

## Declared blindnesses — unmeasured, NOT clean

1. **Class methods and object-literal methods** are outside `declHeads`. In the typed corpus this is
   the big one and it is named first.
2. **Imported subjects.** A reader declared in one file and compared to `0` in another is outside the
   key — no import resolver, same as `unit-710`.
3. **`obj.reader(x) === 0`.** The floor-predicate key requires a **bare identifier** call.
4. **A window assembled without `indexOf`/`search`** — a `RegExp.lastIndex` walk, a hand index loop,
   a locator in a helper — is outside `windowFloor` and I count none of those.

## Rules this unit binds itself to

- **Nothing patched.** `unit-660`'s arm, `unit-707`'s arm and `unit-710`'s arms are dated records and
  are not edited. A cure, if this finds a member, is **routed with its figures**, not committed here.
- **A measured defect and its cure do not share a commit.**
- **The arm is committed before its first run.**
- **Capture or it did not happen:** every figure quoted in RESULTS is in `captures/`.
- **Bounded fire** (Klatch's recorded drain exception). A leg not driven is **named as not driven**,
  never implied.
