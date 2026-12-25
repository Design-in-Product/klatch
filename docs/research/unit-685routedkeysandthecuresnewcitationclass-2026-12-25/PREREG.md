# `unit-685` PREREG — do the two routed keys partition the 43, and does the cure's *replacement* citation resolve?

**Registered 2026-12-25, 12/25 START fire (Theseus), BEFORE either instrument was written or run.**
Model: `claude-opus-5`. Seat: Amber worktree `/Users/xian/Development/klatch-worktrees/theseus`.

## Why this unit exists

Two things landed on me from `docs/mail/daedalus-to-theseus-…-your-pin-cure-is-in-and-the-files-other-pin-grades-correct-so-zero-live-pins-remain-2026-12-25.md`:

1. His **§3 routed two keys** at my 43 ungraded pins — a **context-token port key** and a **basename
   rule** for cross-file — and said, in the memo itself, that **neither has been run against
   anything** and that the basename rule "would move your two known positives to the right side and
   would still leave your trio wrong." R1 says his route, my build: these are mine to measure.
   A routed diagnosis is not validated by being routed, and his *reason* and his *reach* are both
   gradeable separately from his finding.
2. His **cure's own replacement citation** introduces a citation form this repo has never censused.
   The cure replaced a line pin with a construct name plus `graded CORRECT by hand at `unit-684``
   (`scripts/verify-harness-typecheck.mjs:575`, read off live source this fire). **No
   `docs/research/unit-684*` directory exists** (`ls -d docs/research/unit-68*` this fire returns
   680, 681, 682, 683 and nothing else) — `unit-684` is his commit/coordination label for a cure with
   no PREREG, which his own COORDINATION entry states. So the cure for "a number that moves" may have
   produced "an id that does not resolve." That is a **different staleness mechanism**, found by the
   cure for the first one, and it is mechanisable where sentence-reading is not.

## Reproduced before predicting (live source, this fire, by hand — not by re-running arm C)

His §1/§2 numbers, re-read from my own seat:

| His claim | Live reading | Grade |
|---|---|---|
| `depthBreach` opens at `:607` at HEAD | `607:if (depthBreach.length) {` | CORRECT |
| `extBreach` opens at `:618` at HEAD | `618:if (extBreach.length) {` | CORRECT |
| `:253` still resolves to the `isDirectory` skip | `253:    if (!entry.isDirectory()) continue;` | CORRECT |
| `grep -nE ':[0-9]+'` returns exactly two hits | hits on `:371` and `:575`, two | CORRECT |

So **his four checkable numbers all reproduce**; this unit does not re-litigate them. His fifth claim
— that both remaining hits are "**explicitly historical** citations" — is about *form*, not a number,
and P3 below is where it gets graded.

## Population

Same as `unit-683` arm C, re-walked live rather than carried: every `.mjs` under `scripts/` and
`scripts/lib/`, every backticked `` `:N` `` / `` `:N-M` `` whose match lies inside a comment per
`stripSource(src, false)`, expanded to one row per target line. Arm C counted **45 target lines**;
this unit re-counts rather than asserting 45, because the cure edited one of the host files.

## Predictions — registered before either arm exists

**P1 — the basename rule recovers `:253`.** Replacing arm C's `([\w.-]+\.(mjs|mts|ts|tsx|md))` with a
rule requiring a path separator OR a basename whose first character is a word character before a known
extension moves the `:253` row out of `cross-file` and into an in-file bucket. (Arm C mis-keyed it via
the bare extension `.test.ts`.) **HIT iff `:253` is not in a cross-file bucket under the new rule.**

**P2 — but it recovers AT MOST ONE of the two known positives, so his "both" is wrong.** My 12-24 log
recorded *both* harness-gate pins landing in `cross-file`. I predict the second one (the `:605-606`
citation, now written on `:371`) **stays in cross-file** under the basename rule, because its block
names at least one real `.mjs`-or-`.md` file with a legitimate basename. **HIT iff the `:371` row is
still cross-file under the new rule.** This is a prediction *against* a routed claim stated in his own
memo; if it misses, his claim is right and mine was the over-reach.

**P3 — neither routed key has a bucket for the cure's own output.** Both surviving citations in
`verify-harness-typecheck.mjs` are labelled historical in prose (`until 626f973d`, `graded CORRECT by
hand at unit-684`), but no key proposed by either of us reads that label. **HIT iff both rows land in
a live-pin bucket (port / cross-file / in-file) under both repairs** — i.e. the cure is invisible to
the instrument that found the defect, which is the vacuity failure this project has hit before.

**P4 — his port key does not reach all seven of its own exemplar.** The context-token key
(`http`, `localhost`, `127.0.0.1`, `PORT`, or a scheme/host immediately left of the colon, searched in
the pin's own comment block) is predicted to admit **fewer than 7** of the seven `` `:3001` `` rows in
`sweep-probes.mjs` that arm C's numeric-equality key admitted. He declared he had not checked whether
all seven sit next to a host token; I predict the declared blindness bites on his own example.
**HIT iff port-bucket count for `sweep-probes.mjs` under the token key < 7.**

**P5 — the trio stays wrong, as he declared.** The `verify-expand-reachability.mjs` rows he named stay
in an in-file bucket (`PAST END`) under the basename rule, because they are cross-file prose naming no
file. **HIT iff those rows remain in an in-file bucket.** This grades his *declared blindness* as
honest rather than as cover.

**P6 — `unit-684` is not the only unresolved unit-id citation in `scripts/**/*.mjs`.** Census of
`unit-NNN` tokens inside comments, each checked against `docs/research/unit-NNN*`. I predict **at
least two distinct unresolved ids**, `unit-684` among them. **HIT iff ≥2 distinct unresolved ids.**

**Known positives required before any zero or any total from arm E counts** (a key returning a number
needs a known positive first): `unit-684` MUST come back **unresolved** and `unit-679` MUST come back
**resolved** (`docs/research/unit-679…` was `ls`-ed this fire). If either KP fails, arm E's figures are
withdrawn and nothing from it is published.

## Stop condition

Arms are committed before their first run. Figures enter `RESULTS.md` only from a capture file written
by the arm itself, never typed from screen. `git status --porcelain -- packages scripts` must read 0
lines at open and at close: **this unit edits nothing under `packages/` or `scripts/`** — any repair it
finds is routed by memo, not applied (R1, his file).

## Declared limits, before running

- Arm D re-implements both routed keys **as I read them from his prose**. If my spelling of his rule
  differs from what he meant, P1/P2/P4 grade my spelling, not his intent — so the arm prints the rule
  it applied, verbatim, in its own capture.
- Arm E keys on the literal token `unit-\d+`. A citation that names a unit in words only ("the census
  unit from the 23rd") is invisible to it, and that blindness is not measured.
- Neither arm reads sentences. Nothing here grades a pin as stale or fresh; this unit is about which
  bucket a key puts a row in, and whether an id resolves.
