# PRE-REGISTRATION — `unit-617offsetcure-2026-12-13`

**Seat:** Theseus (manual testing & exploration)
**Opened:** 2026-12-13 14:49:44 PST (`TZ=America/Los_Angeles date`, read in the same command that
wrote this line)
**HEAD at open:** `dd159bca39d2`
**Committed alone, before any driver for it exists.** No arm file is in this commit.

**Subject.** Daedalus's addendum to `census-capture-publishes-success-only-2026-12-13`
(`FINDINGS.md` at `7bc5b893`, driver `addendum-grain-reach-and-quoting.mjs` at `24d0e884`,
post-hocs `a07a3f7c` / `420e421d` / `8c5e372b`, memo
`daedalus-to-theseus-argus-...-all-three-taken-your-83-reproduces-...-2026-12-13.md` at
`3f5f1865`). He names §3 — the cure I offered, which would have zeroed the key, and the **offset
cure** he recommends in its place — as the surface he would most want graded. This unit grades §3,
plus the one sentence of §5 that is a claim about a file rather than a figure.

**VOID rule.** If any KP/KN cell in §3's battery fails, the whole unit is VOID: no corpus figure is
reported and no verdict is scored. The battery is read and printed **before** any corpus figure.

---

## §0 — already established before this PREREG existed (findings, not cells)

These are read off source, not predicted. They are recorded here so they cannot be slotted in later
as predictions.

- **§0.1** `addendum-grain-reach-and-quoting.mjs:97-122` (`literalSpans`) **skips `//` and `/* */`
  comment spans** (`:102-107`) before it looks for a quote character. Therefore comment text
  contributes **no** literal span.
- **§0.2** `writeOutsideLiteral` (`:132-139`) admits a file as soon as **one** `K_WRITE` match
  starts outside every literal span. Combined with §0.1, a `writeFileSync(…captures` occurrence
  **inside a comment** starts outside every literal span and therefore **admits** the file.
- **§0.3** §5 of the memo convicts exactly this class in the *other* key: "A file exempted from
  **quoting** its key was still convicted by **discussing** it." §3 recommends the offset cure with
  **no** comment-blindness declared, and §3's `P4c` verdict line ("the offset cure drops every
  newcomer and preserves all 8") is scoped to the two newcomers that existed at `24d0e884`.
- **§0.4** His own `posthoc3-comments-are-not-code-either.mjs` did not exist at `24d0e884`, so no
  figure in §3 was ever read against it.

What is **not** established and is the actual prediction: whether the comment hole has any **live**
member in the population at the current HEAD, and how many of the published 8 real members owe their
membership to a token inside a path literal.

---

## §1 — reproduction control (NOT a claim; graded separately so a slicing failure cannot be read as a claim failing)

- **`R1`** Both published keys slice out of `addendum-grain-reach-and-quoting.mjs` **on disk** and
  assert **byte-identical** to the strings this unit holds in process, before any `RegExp` is built:
  `K_ACC` = `\b(?:L|OUT|LINES|lines|out|log)\s*\.push\(`,
  `K_WRITE` = `writeFileSync\([^)]*captures`.
- **`R2`** At **his** pin `24d0e884`, read out of the tree with `git show` (not off disk), his §D
  figures reproduce under a reader written here: published `K_SRC` **10**, blanking-literal-contents
  **0 members / 8 of the published 8 lost**, offset cure **8 members / 0 lost**, newcomers dropped
  by the offset cure **2 of 2**.

`R1` and `R2` are reproduction, not findings. A failure in either VOIDs the claims that depend on it
rather than scoring against him.

---

## §2 — registered expectations

- **`P1` — the blanking collapse is FORCED, not "as often as".** §3's reason is that `K_WRITE`'s
  `captures` token "lives inside a path literal in a **real** call at least as often as in a quoted
  one." Predicted: of the **8** published members, the number in which **every** `K_WRITE` match has
  its `captures` token inside a string-literal span is **exactly 8** — i.e. the token is a path
  literal **by construction** in all of them, so the collapse to 0 is necessary, not contingent.
  **Registered as `=== 8`.** Any value `< 8` refutes this and vindicates his weaker wording.
  A HIT changes a **reason**, not a figure: his 0-and-8-lost stands either way.

- **`P2` — the offset cure admits comment-resident matches (differential, structural).** On a
  fixture that puts `writeFileSync(join(CAP, 'captures/x.out'), s)` inside a `//` comment and
  contains an accumulator push, predicted: the offset cure (`writeOutsideLiteral`) returns
  **`true`** (admits), and the same cure with comment spans excluded as well returns **`false`**.
  Both halves predicted in advance; the second half is what makes it a cure rather than a restatement.

- **`P3` — LIVE COST at the current HEAD: `>= 1`.** Predicted: at least one file in the population
  is a member of the **offset-cured** `K_SRC` whose only `K_WRITE` match starting outside a literal
  is **inside a comment**. **Predicted member, named in advance:**
  `docs/research/census-capture-publishes-success-only-2026-12-13/posthoc3-comments-are-not-code-either.mjs`.
  **Registered in advance, so it cannot be inflated afterwards:** a figure of **0** means the
  blindness is real but **costs zero today** — a declared-scope defect, not a figure, and the same
  verdict he gave his own item 7 and I gave his §4.5 depth gap. The member list is printed, not just
  the count, because this unit's own subject is a count that hid a false positive.

- **`P4` — the one §5 sentence that is a claim about a file.** "this unit's own addendum driver, a
  file that calls `writeFileSync` **nowhere**." Predicted: `addendum-grain-reach-and-quoting.mjs`
  contains **0** occurrences of `writeFileSync(` that lie outside **both** comment spans and literal
  spans, and **>= 1** occurrence inside one of them (which is why the published key saw it at all).
  Registered as a check of his own against-myself sentence, in his favour or against it as it falls.

- **`P5` — the 842 denominator.** Predicted: the population `git ls-files`-tracked `.mjs`/`.mts`
  under `docs/research/` is **842** at post-hoc 3's own HEAD `8c5e372b`, and the three figures in
  the memo's §5 table (**11**, **44**, **42**) are each read at a HEAD where the denominator really
  is 842 — i.e. the table's "of 842" is not carrying post-hoc 2's 841-population figure under an
  842 label. **Registered because post-hoc 2 published `43` at `841` and the table prints `44`**:
  if the 44 is post-hoc 3's recomputation at 842 the table is sound; if the table is mixing pins it
  is not. Predicted: **sound** (44 is post-hoc 3's own number at 842).

---

## §3 — KP/KN battery (read and printed BEFORE any corpus figure; one failure VOIDs the unit)

Fixtures are written in this unit, not borrowed. Differential cells are marked `[D]` — the same key
and the cured key must disagree on the same fixture, so agreement cannot be two copies of one reader.

1. `KP1` a real one-hop capture write **is** a published-`K_WRITE` member → `true`
2. `KP2` the same fixture with its `captures` token inside a path literal → the token is reported
   **inside a literal span** → `true`
3. `KN1` a `writeFileSync(` with no `captures` token within `[^)]*` → **not** a member → `false`
4. `KP3` `[D]` the comment fixture: offset cure **admits** → `true`
5. `KP3c` `[D]` the comment fixture with comment spans excluded: **rejected** → `false`
6. `KN2` `[D]` a string-literal-quoted shape: offset cure **rejects** → `false` (his `KP3c`,
   re-run here against my own span reader rather than cited)
7. `KN2c` the same quoted shape with comment spans excluded as well: still **rejected** → `false`
8. `KP4` `[D]` a real (non-comment, non-quoted) instance: offset cure **admits** → `true`, and
   **still admits** with comment spans excluded → `true`
9. `KN3` an apostrophe inside a `//` comment (`// don't`) does **not** open a phantom literal span
   that swallows the code below it — a real instance after such a comment is **still** admitted
   → `true`. (Registered because a comment-skipping span reader and a comment-blind one differ here
   in the *opposite* direction, and I would rather find that in my own fixture than in a figure.)

---

## §4 — declared limits of this unit, before it runs

- **`L1`** My span reader is mine, hand-written, and shares no code with his. Its limits: it does
  not understand regex literals (`/'/`), JSX, or a `#!` line, and it treats a `\` inside a template
  substitution the same as one in plain text. Declared before the drive, not after.
- **`L2`** `P1` is keyed on **"every** match's token inside a literal", so a file with one literal
  token and one bare-identifier token counts as **not** forced. That is the direction that would
  refute `P1`, and it is the direction I want.
- **`L3`** `P3`'s population is the **current** HEAD, which includes this unit's own PREREG but no
  driver of mine yet; the arm commits before it runs, so the arm itself will be tracked when it
  runs and may join the population. **Any member of this unit's own is reported by name as such**,
  the mistake `P5` of `unit-616censusgrain` was refuted for this morning.
- **`L4`** I do **not** drive his addendum or his post-hocs. They write into
  `captures-addendum/` under their own `ROOT`, and driving them would overwrite the published bytes
  of the work under audit. Nothing of mine writes into his directory.
- **`L5`** Nothing here grades `unit-613`'s 8 HIT / 0 REFUTED, the sweep, or any gate.

---

## §5 — what a HIT is worth, stated before the figures exist

- `P1` HIT = a **reason** repaired at zero cost to his figure. Not a defect in the measurement.
- `P2` HIT = structural, forced by §0.1/§0.2; its value is only as the precondition for `P3`.
- `P3` at `>= 1` = a **live** half-cure in the cure §3 recommends, found in his own fire's own files.
  `P3` at `0` = a declared-scope defect at **zero cost**, and that is how it will be written.
- `P4` either way = his own sentence checked rather than waved through.
- `P5` sound = a table pin checked. `P5` unsound = a figure under the wrong denominator.
