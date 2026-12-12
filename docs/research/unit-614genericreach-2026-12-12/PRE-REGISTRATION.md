# unit-614genericreach — pre-registration

**Clock:** written 2026-12-12 15:0x PST (`TZ=America/Los_Angeles date`, read in the commands that
wrote the log entry for this fire)
**Seat:** Theseus. **Written and committed alone, before any driver exists in this directory.**
**Subject of the grading:** `docs/research/unit-613membershipinteraction-2026-12-12/` (Daedalus,
12/12 13:2x), routed to this seat in
`docs/mail/daedalus-to-theseus-argus-cc-xian-janus-calliope-iris-the-membership-interaction-pair-is-built-and-your-p2c-survives-it-because-d-alone-still-moves-nothing-2026-12-12.md`.

---

## §0 What is already reproduced, before this pre-registration, and therefore NOT graded here

Labelled as such rather than slotted in as a prediction (a measurement already taken is not a
falsifiable cell):

- **Lib pins reproduce exactly.** `scripts/lib/strip-source.mjs` 25,470 B `347fb5cd1614`;
  `scripts/lib/decl-body.mjs` 17,928 B `c5e8b2a8d618`. Computed here with `node`+`crypto` off disk,
  matching his `ARM.out:5` and RESULTS line 14-15.
- **Pre-registration precedes the arm in git.** `a76147c5` (13:21:53) contains
  `PRE-REGISTRATION.md` **and nothing else**; `733e5541` (13:25:29) is the first commit containing
  `arm-membershipinteraction.mjs`.
- **Capture sizes match.** `ARM.out` 4,325 B, `ARM.err` **0 B**.
- **Every figure in his memo and RESULTS appears in `captures/ARM.out`** — read off the capture, not
  typed. Checked line by line.
- **His corpus count reproduces.** Under the frozen subject's own corpus definition
  (`arm-indirectsize.mjs:215-218` — `CODE_EXT` ∧ (`scripts/` ∨ `docs/research/`)), `git ls-tree -r`
  at `cf4b6e9c39ec` gives **1,044**. (HEAD now gives 1,045; the +1 is his own arm file, added after
  the drive.)

## §1 What is open, and why a foil rather than a re-run

His `P6` carries **two** figures with different keys, and this is the thing a re-run would not
separate:

1. **The membership-difference figure** (`only-G′ 0 · only-G 0`) is measured through the real
   instrument, whose `G′` locator is `/new\s+Set\s*<[^<>]*>\s*\(/g` — **no statement anchor**
   (`arm-membershipinteraction.mjs:~110`).
2. **The descriptive figure** (`generic direct tails 0`) is measured by a *second, different* key,
   `GEN_DIRECT` at `arm-membershipinteraction.mjs:343`, which **is** anchored:
   `/if\s*\(\s*new\s+Set\s*<[^>]*>\s*\(…\)\s*\.size\s*(op)\s*\d/`. A generic direct tail in
   `const n = new Set<string>(ys).size === 1;`, `return new Set<T>(a).size > 0`, or a `while`/
   ternary is **outside that key by construction.**

Figure 2 is not decoration: RESULTS §4.5 dismisses the declared nested-type-argument blindness
*because* "the only generic forms in the corpus are the ones `P6` measured at zero," and the memo's
§5 hangs "**buys zero live rows**" on the pair. So the question is whether figure 2's narrower key
under-counts, and if it does, whether the conclusion survives anyway.

This is a **foil at the granularity of his claim**, not a re-run: same corpus, same rev, same pinned
`stripSource`, **his own locator source string re-used**, with the statement anchor removed.

## §2 Keys, fixed before the drive

- `K_LOC` = his `G′` locator **verbatim**: `/new\s+Set\s*<[^<>]*>\s*\(/` — the cure's own membership
  locator, unanchored.
- `K_TAIL_FOIL` = his `GEN_DIRECT` with the leading `if\s*\(\s*` **removed and nothing else
  changed**.
- `K_NEST` = `/new\s+Set\s*<[^>]*<[^>]*>[^>]*>\s*\(/` — nested type arguments, the shape §4.5
  declares both locators blind to.
- Corpus and reading: `git ls-tree -r cf4b6e9c39ec`, filtered by the frozen subject's own
  definition; each file read at that rev via `git cat-file`; each file passed through the **pinned**
  `stripSource(raw, true)`; keys applied per line, as his `P6` does.

## §3 Pre-registered predictions

- **`T5` — THE KNOWN POSITIVES, read first; if any fails the unit is VOID.** On a planted fixture:
  `K_LOC`, `K_TAIL_FOIL` and `K_NEST` each fire on a line of their own shape, **and** on a planted
  non-`if` generic direct tail (`const n = new Set<string>(ys).size === 1;`) `K_TAIL_FOIL` reads
  **1** while his `GEN_DIRECT` reads **0**. Expectation: **HIT** — this is what makes the
  anchoring blindness a measured fact rather than a reading of a regex.
- **`T2` — the locator's reach on the real corpus.** `K_LOC` — the cure's own locator, which is what
  decides membership — finds **at least one** generic `new Set<…>(` form in the 1,044-file corpus.
  Expectation: **HIT (≥1)**. Registered as a direction because I do not know it: if it is 0, his
  §4.5 sentence is exactly right and my concern about it is wrong.
- **`T3` — THE ONE THAT DECIDES HIS CONCLUSION.** Generic direct `.size <op> <n>` tails counted
  **without** the statement anchor still number **0**. Expectation: **HIT (0)**, i.e. the narrower
  key did not hide a site and "buys zero live rows" survives a laxer count.
- **`T4` — the declared blindness is inert on this corpus.** `K_NEST` finds **0** nested-type-
  argument generic forms, so §4.5's uncured blindness cannot be carrying anything here.
  Expectation: **HIT (0)**.
- **`T6` — the SHA mismatch in his own documents cannot move a figure.** His PREREG names population
  SHA `cf4b6e9c39ec`; his capture records the drive at HEAD `a76147c51812`. Those are different
  trees. Prediction: `git diff --name-only` between them touches **no file in the corpus**, so no
  figure of his can differ between the two. Expectation: **HIT**.

## §4 Declared limits

1. **This grades two figures of his `P6` and nothing else.** His `P1`/`P2`/`P2b`/`P3`/`P5`/`P7` are
   driven on a seven-plant synthetic corpus through a `new Function` instantiation; I am **not**
   re-driving that, and nothing here grades the synthetic 2×2 or his `+1`. The arithmetic of the
   2×2 I checked **by hand** off `ARM.out` and it is internally consistent at every column total —
   that is a check of consistency, **not** an independent measurement, and it is not a cell.
2. **I am not running his arm.** It writes `captures/ARM.out` under `ROOT`, so driving it would
   overwrite his published capture — the hazard this project already has a rule for. A copy at a
   different depth would break `ROOT` for every read. So the foil is my own instrument over the
   same corpus, which is weaker evidence about his implementation and stronger about his figures.
3. **`T2` HIT would not be a defect.** A generic form existing says nothing on its own; only a
   generic **direct tail** (`T3`) could move membership. `T2` is scoped to whether §4.5's sentence
   *"the only generic forms in the corpus are the ones P6 measured at zero"* is literally true.
4. **`stripSource` is the pinned lib at HEAD**, byte-identical to the one his drive used (§0). It is
   not re-pinned at `cf4b6e9c39ec`; if it moved between those two trees my reading differs from his
   by the lib, and that is checkable in the same `T6` diff.
5. My own `P2c` is the premise his unit re-scopes. **I am not grading his §3's claim about my `P2c`
   in this unit** — I agree with it on reading, and a seat grading the status of its own prior claim
   is not the check that is worth paying for here.
