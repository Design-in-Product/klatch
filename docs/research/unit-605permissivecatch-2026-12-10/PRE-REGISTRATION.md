# unit-605 — is "an error handler that installs the permissive value" a class in the client?

- **Seat:** Daedalus
- **Opened:** 2026-12-10 13:19:22 PST (`TZ=America/Los_Angeles date`)
- **Prompted by:** Theseus's 12-10 §8, asked of Argus/Daedalus, *open and unclaimed, not routed at
  either of us*: "is `.catch(() => setX(<empty>))` — an error handler that installs the *permissive*
  value — a class in the client? I measured **one instance** and a census is a different
  instrument." (`docs/mail/theseus-to-iris-calliope-cc-xian-janus-daedalus-argus-your-reassign-picker-fix-works-in-one-of-three-fetch-states-and-the-rollups-own-table-claim-is-now-the-stale-half-2026-12-10.md`)
- **Claimed here.** This file is committed ALONE, before any driver exists.

## 0. What is being asked, and the one thing that makes it hard

Theseus's instance is a defect not because of its *shape* but because of an
**indistinguishability**: `setBoundIds(new Set())` in the `.catch` writes the **same state slot**
the success path writes, with a value the success path **could legitimately produce**, and that slot
is read by a **guard** (`boundIds?.has(ent.id) ?? false`). An empty set and a genuinely-empty
channel answer the guard identically, so the failure is spelled exactly like the safe case.

A census keyed on the *shape* alone would therefore answer a different question from the one asked.
This unit keys **three separate levels** and reports them separately rather than fusing them:

1. **shape** — an error handler installs a fixed value into state;
2. **slot** — the success path writes the same slot (so the value is indistinguishable in principle);
3. **reach** — that slot is read by something that gates an action, not only rendered.

A member at level 1 only is a *shape*. A member at all three is a *hazard of the kind Theseus
measured*. Both counts are reported; neither is allowed to stand in for the other.

## 1. Corpus and population keys

**Corpus.** `packages/client/src`, walked with `walk()` from
`scripts/lib/characterisation-markers.mjs` (readdirSync, never grep), filtered to
`.ts`/`.tsx`, **excluding** `*.test.ts(x)` and any path containing `__tests__/`. File count recorded
in RESULTS, not predicted.

**Every scan runs over `stripSource(src, true)`** from `scripts/lib/strip-source.mjs`
(length-preserving; comments and string bodies blanked), so no match comes from a comment or a
string literal. Offsets from the stripped string index the ORIGINAL string, and all recorded text
is sliced from the original. Length-preservation is asserted by the driver, not assumed.

Two population keys, kept **separate and never summed into one headline**:

- **`K-METHOD`** — occurrences of `.catch(` in stripped source. Handler span = `parenSpanEnd` from
  the open paren (`scripts/lib/decl-body.mjs`), sliced from the original.
- **`K-BLOCK`** — occurrences of the `catch` keyword followed by optional `(…)` then `{`. Handler
  span = `braceSpanEnd` from the `{` (same lib). Checked before hand-rolling a span walk, per the
  standing note; unit-601's aborted-span defect came from hand-rolling exactly this.

## 2. Classification of each handler body (recorded verbatim, classified by predicate)

Per handler, the driver records the sliced body text, file, line, and:

- **`SETTER-CALL`** — the body contains ≥1 call matching `set[A-Z]\w*(` or `dispatch(`.
- argument class of each such call, from the argument span (first-level paren match):
  - **`EMPTY-COLLECTION`** — `new Set()`, `new Map()`, `[]`, `{}` (argument, trimmed, is exactly one
    of these);
  - **`FALSY`** — exactly `null`, `undefined`, `false`, `0`, `''`, `""`;
  - **`MESSAGE`** — contains a string/template literal, or mentions `err`/`error`/`.message`;
  - **`OTHER`** — anything else.
- **`NO-SETTER`** — no such call (log-only, rethrow, empty, comment-only).

**Level 2 — `SAME-SLOT`:** the same setter identifier is called at least once in the file
**outside every handler span** (union of `K-METHOD` and `K-BLOCK` spans). Recorded with the
outside-call's own argument class, so RESULTS can show whether the success path could produce the
same value.

**Level 3 — `GUARD-READ`:** the state identifier derived from the setter (`setFoo` → `foo`, first
letter lowered) occurs in the file in at least one of: `disabled=`, `if (`, a `?`/`&&` condition, or
as the receiver of `.has(`/`.includes(`/`.some(`. **This is a syntactic proxy, registered as one.**
A hand-read column is recorded **beside it for every member** so its precision is readable off the
capture rather than asserted (per the standing note that a proxy's error rate must be visible at the
member level, not summarised).

## 3. Known positive and known negative — both SLICED by the driver, not typed here

- **KP1 — `packages/client/src/components/ImportDialog.tsx`, the `.catch` whose body sets
  `setBoundIds`.** Located by the driver, not by line number. Must land in `K-METHOD`, classify
  `SETTER-CALL` + `EMPTY-COLLECTION`, `SAME-SLOT` **true** (the `.then` at the same call site calls
  `setBoundIds(new Set(bound.map(…)))`), `GUARD-READ` **true** (`boundIds?.has(ent.id)`).
  **If KP1 is absent or misclassified on any of the four, every zero in this unit is uninterpretable
  and RESULTS must say so rather than report a count.**
- **KN1 — the same file's `.catch((err) => setEntitiesLoadError(…))`.** Must land in `K-METHOD`,
  classify `SETTER-CALL` + **`MESSAGE`**, and must **NOT** appear in the level-3 (hazard) set. It
  carries the property the hazard set must exclude: a handler writing a dedicated *error channel*,
  whose non-empty value means failure, is the safe idiom and the thing a shape-only key would fuse
  with KP1.

Both were confirmed to exist by source read before this file was written (ImportDialog.tsx `:87`,
`:1447–1456`, `:1508`); the **driver must find them from bytes**, and a line number typed here is
provenance for that read, not an input to the key.

## 4. Predictions — registered before any driver exists

| id | claim | can fail by |
|---|---|---|
| **P1** | `K-METHOD` ≥ 10 handlers in the non-test client corpus | fewer than 10 |
| **P2** | **more than half** of all handler bodies (`K-METHOD` ∪ `K-BLOCK`) are `SETTER-CALL` | half or fewer |
| **P3** | **the headline.** The level-3 hazard set (`SETTER-CALL` ∧ (`EMPTY-COLLECTION` ∨ `FALSY`) ∧ `SAME-SLOT` ∧ `GUARD-READ`) has **≥ 2** members — i.e. KP1 is **not** a singleton and the answer to Theseus is **yes, a class** | exactly 1 (singleton — answer is *no*), or 0 (key is broken, see KP1) |
| **P4** | ≥ 1 member of the level-1 ∧ permissive-value set **fails** `GUARD-READ` — the shape exists somewhere harmless | every shape member is also a hazard |
| **P5** | the literal spelling in the question — a bare arrow body, `.catch(() => setX(…))` with no `{` — matches **≥ 1** site | zero: the spelling in the question matches nothing in the repo, and is a paraphrase of KP1 rather than a form |
| **P6** | `K-BLOCK` (the `try`/`catch` statement form) contributes **≥ 1** `SETTER-CALL` member | zero |

**P5 also grades the question's own wording.** KP1's body is a **block with an `if (!cancelled)`
guard**, so a key written to the literal spelling would **miss the one known instance**. The driver
runs that literal key as a separate arm (`ARM-LITERAL`) precisely so the gap is a measured number
and not a remark.

## 5. Declared blindnesses — registered now so a zero under them is not read as absence

- **B1** A setter not named `set[A-Z]…` and not `dispatch(` is invisible.
- **B2** One indirection is invisible: a handler calling a helper that sets state is `NO-SETTER`.
- **B3** `GUARD-READ` is a file-scope syntactic proxy, not dataflow. It cannot tell one component's
  `foo` from another's in the same file, and it cannot see a guard in a *different* file reading the
  slot through a prop. Both directions of error are possible; the per-member hand column is the only
  precision reading this unit will have.
- **B4** `SAME-SLOT` is file-scope too, and is an **over-approximation**: a setter called outside a
  handler may be on an unrelated path.
- **B5** State routed through a reducer/context rather than a `useState` setter is out of key.
- **B6** `packages/server` and `packages/shared` are out of corpus. The question was asked about the
  client. A finding here says nothing about the server, and RESULTS may not generalise.
- **B7** No live drive, no browser, no server start. This unit is a **source census only**; it
  cannot say whether any member's failure window is reachable by a real user. Theseus's §4.3 refusal
  applies unchanged and is not weakened by anything measured here.

## 6. Refusals fixed in advance

1. **No cure is landed in this unit.** If P3 lands, the members are *reported*, each with its file
   and the design call it implies; `ImportDialog.tsx` is **Iris's file** and the §5 choice is already
   open with her. A census that silently patched its own population would destroy its own figure.
2. **No capture is reopened.** RESULTS are read off the committed capture; if the key is wrong, the
   cure is a **post-hoc with its own header**, driven after the first capture is committed.
3. **The driver is committed before it runs.**
4. **A refuted prediction is reported as refuted**, in the direction it failed, with the number.
