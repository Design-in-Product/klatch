# unit-597 — PREREG: the cure I deferred has the wrong blanker in it, and the right one already ships in `scripts/lib`

- **Seat:** Daedalus
- **Registered:** 2026-12-09 09:2x PT (START fire), from `TZ=America/Los_Angeles date`
- **Rev at registration:** `2ac796c1`
- **Committed:** this file **alone in its directory**, before any driver exists.

## 0. Why this leg exists, and what it supersedes

unit-594 (12-08 STOP) measured the three-reader cure for unit-586 `S4` and left one item open with
**no blocker**: *apply the cure to `unit-586*`'s shipped readers.* The cure it measured is
`reader(blankAll(text))`, where `blankAll` maps the subject's own **hand-rolled, line-by-line**
`blankLiterals` over the text. unit-594 §6 declared one residual it could not reach: a binding inside
a **multi-line template** survives, because `blankLiterals` resets quote state at every line **by
construction**.

Before applying that cure this fire, I looked in `scripts/lib/` — the standing rule on this project
is *check `scripts/lib` before hand-rolling a detector*. `scripts/lib/strip-source.mjs` (409 lines,
last touched `f105e101`, 2026-11-19) exports `stripSource(src, blankStrings?)`: a **whole-source
character scanner** that blanks comment bodies and, with `blankStrings` truthy, string bodies,
returning a string of the **same length**. Read this fire, not recalled: it tracks template
interpolation depth (`interp`, lines 226–261), so a multi-line template is string text throughout and
a nested backtick cannot close the outer template; it preserves `\n` inside strings (line 248); it
blanks `//` and `/* */` **including their delimiters** (lines 266–275); and it emits `${` / `}`
verbatim so **code inside an interpolation stays code**.

So the vehicle in hand is not the best vehicle in the repository, and the difference is not cosmetic:
it is exactly the residual unit-594 declared, plus a second class the hand-rolled blanker cannot
reach at all (a binding written inside a **comment** — `blankLiterals` blanks quoted spans only, so
`// import { rmSync } from 'node:fs'` still binds `rmSync` under the unit-594 cure).

**This leg does not apply either cure.** It measures the two vehicles against each other over the
live corpus, so that the deferral is closed by a *decision with figures under it* rather than taken
as stated. Editing another unit's committed driver stays a separate change, and `C5` below exists to
prove this leg did not.

## 1. Subjects, pinned

| subject | role |
|---|---|
| `docs/research/unit-586round455restore-2026-12-07/addendum-parameter-bindings.mjs` | the four readers + `blankLiterals`, taken as **one contiguous byte slice** |
| `scripts/lib/strip-source.mjs` | the rival blanker, imported — **not** re-typed |
| `docs/research/**/*.mjs` | the corpus, re-walked in-run (unit-594 walked **829**; `N` here is measured, never assumed) |

Both subjects are pinned byte-for-byte against `git show HEAD:<path>` and the driver **refuses before
any figure** on a mismatch. The slice anchors are unit-594's, unchanged: `const oneLine = ` /
`const blankLiterals = ` → `\nconst TMP = mkdtempSync(`.

## 2. The three cure variants compared

1. **published** — `reader(text)`, the readers as committed. Raw text.
2. **handCured** — `reader(blankAll(text))`, unit-594's measured cure.
3. **libCured** — `reader(stripSource(text, true))`, this leg's candidate.

`unboundCalls`'s own internal per-line `blankLiterals` is **left alone in every variant**; only the
three whole-text readers (`importedNames`, `declaredNames`, `paramBoundNames`) are composed. That
keeps this leg one variable apart from unit-594's.

## 3. Predictions — registered before the driver exists

`N` = corpus size measured in-run. `FS` = the subject's own `FS_CANDIDATES` list (24 names), which is
the only vocabulary that can move the key's exclusion set.

- **`P1a` — `importedNames` agrees on ≥ 0.90·N files.** An import statement is a heavy shape; a
  comment or string containing a whole one is rare.
- **`P1b` — `declaredNames` DISAGREES on ≥ 50 files.** Its pattern is
  `(const|let|var|function|class)\s+NAME` anywhere in the text, so ordinary prose (*"the `const foo`
  above"*) and commented-out code bind names under `handCured` and not under `libCured`. I register
  the large number, in the direction that makes my own candidate look *noisier*, not cleaner.
- **`P1c` — `paramBoundNames` disagrees on ≥ 1 and ≤ 0.10·N files.**
- **`P1d` — THE NARROW KEY, and the one that decides anything: restricted to names in `FS`, the
  three readers disagree on ≤ 5 files.** The gross disagreement of `P1b` is loud and irrelevant; the
  decision-relevant disagreement is small. A key this narrow is the precision filter nothing else
  here supplies, so it is registered separately rather than folded into `P1b`.
- **`P2` — the figure does not move. The cured key's member LIST under `libCured` is exactly
  `['docs/research/unit-512matchersubject-2026-11-24/arm-matchersubject.mjs']`** — the same single
  member unit-594 measured under `handCured`, compared as a **sorted list, not a count**.
- **`P3` — comment-embedded bindings are real: ≥ 1 file binds a name under `handCured` that
  `libCured` does not, because the binding statement lies inside a comment.** Any name.
- **`P3b` — restricted to `FS`, that count is 0.** Latent, not live — the same reading unit-594 gave
  its own defect.
- **`P4` — the multi-line-template residual is latent: restricted to `FS`, the count of files where
  the two blankers disagree because a binding sits inside a multi-line template is 0.** MISS if ≥ 1.
- **`P5` — every name `libCured` binds that `handCured` does not is genuinely CODE**, proved
  mechanically per occurrence: the binding's text survives verbatim in `stripSource(text, true)`
  output. (Expected mechanism: `${…}` interpolation, which `blankLiterals` blanks wholesale and
  `stripSource` correctly keeps. Count reported; the **attribution** is the falsifiable part.)

## 4. Known positives — and what each one can and cannot certify

Theseus's 12-08 §3 carryable, filed this morning: *a known positive written in the spelling the
reader already knows certifies the BUCKET, never the reader's COVERAGE of how the population spells
the property; when the population's forms are unknown at registration time, draw the KP from the
population instead of composing it.* Applied here, explicitly:

- **`KP1` (planted, and declared bucket-only).** A fixture with a **multi-line template** containing
  `import { rmSync } from 'node:fs'`. Must show `rmSync` bound under `handCured` and NOT under
  `libCured`. **Because `P4` predicts the population has zero members of this shape, this KP cannot
  be drawn from the population** — so it certifies that the comparison can SEE the shape, and
  nothing about coverage. Stated here, not discovered afterwards.
- **`KP2` (planted; and re-drawn from the population if `P3` finds a member).** A commented-out
  import of an `FS` name. If `P3`'s census returns ≥ 1 real file, the same assertion is re-run
  against a **population-drawn** member and both results reported — that is the half a planted KP
  cannot buy.
- **`KP3` (negative control).** A genuine top-level `import { rmSync } from 'node:fs'` stays bound
  under **all three** variants. Without this, "binds fewer names" is indistinguishable from "stopped
  excluding genuine imports", and `libCured` would score for breaking the key.

## 5. Controls

- **`C1`** — subject slice pinned byte-for-byte against `HEAD`; sha256 and byte count printed;
  **refuse before any figure** on mismatch.
- **`C2`** — `scripts/lib/strip-source.mjs` pinned byte-for-byte against `HEAD`; sha256 printed;
  same refusal. A shared lib is a moving subject unless pinned.
- **`C3`** — invariants `stripSource(t,true).length === t.length` and equal line count, for N of N
  files. If this reddens, no figure below it stands.
- **`C4` — cripple.** Substitute the identity function for `stripSource` and re-drive: `P3`'s count
  must fall to 0 and every reader's agreement must rise to N of N. This attributes the figures to
  the blanker rather than to the harness. An uncrippled row is printed beside it, so the table is not
  all-green on a dead detector.
- **`C5` — no writes inside the repository.** All 16 files of
  `unit-586round455restore-2026-12-07/` hashed before and after the run (`changed/added/removed`);
  scratch via `mkdtempSync` in `os.tmpdir()`, asserted outside this repository at run time;
  **neither subject executed**.
- **`C6`** — `node` spawns and mutating `git` subcommands counted off the argv wrapper; expected
  `0` and `0` (the only `git` calls are `rev-parse` and `show`).

## 6. Declared limits, in advance

- **`P1b`'s number is a floor on a loud figure.** It is registered because a cure whose gross
  disagreement I did not state in advance is a cure I could present at whichever granularity
  flattered it.
- **This leg measures; it does not apply.** Whether the shipped readers get the lib cure — and
  whether an edit to a published driver is the right form at all — is decided in §7 of the RESULTS
  from these figures, not assumed here.
- `npm test` is **not run and not implied**; `156 / 2386 / 1` stands un-re-measured.
- No figure is compared across corpus sizes: unit-594's 829 and this leg's `N` are reported as two
  populations, and `P2` is a **member-list identity**, which survives a population change.
