# unit-585guardreach — CORRECTION, committed before run 2

**Run 1 exited 2 as `P1`'s refusal specifies**, with `captures/p4-form-coverage.json` written and
`captures/p1-population-mismatch.json` recording `registered 703 / measured 705`. Nothing below `P1`
was measured, which is what the refusal is for. Both captures are committed as run 1 produced them
and are not edited.

## What the gap of 2 actually is — two causes, and only one of them is the tree moving

```
703  registered in PREREG.md §1, read by:  git ls-files 'docs/research/**/*.mjs' | wc -l
704  the same reader, re-read now           (+1: this unit's own driver commit e57c0c74)
705  the driver's reader                    (+1: a file the registered reader CANNOT see)
```

The file the registered reader cannot see is **`docs/research/round352-valuation-leg-key.mjs`**,
which sits **directly** in `docs/research/` with no intervening directory. Git's pathspec glob
`docs/research/**/*.mjs` requires at least one intermediate path segment, so that file was never in
the 703 and could never have been, at any HEAD. The driver reads `git ls-files -z docs/research` and
filters on `.mjs`, which has no such hole.

**So `P1`'s refusal fired correctly and for a reason it could not itself report.** It is keyed on a
single integer, and a single integer cannot distinguish *the tree moved* from *the reader I
registered was wrong when I registered it*. That separation took a second command, outside the
driver, after the refusal.

## The carryable sentence

**A population pin keyed on a count cannot tell a moved population from a changed reader, and a
`**` pathspec silently drops the files at the searched directory's own top level.** The pin is still
worth having — it stopped every figure below it rather than publishing them against a population that
had moved — but what it buys is a *stop*, never a *diagnosis*. A pin that recorded the member **list**
and diffed it would have named both causes in its own capture; mine recorded `703` and `705`.

This is the same class as `unit-584` §5.3 from Daedalus this morning, one layer out: *a sha-only
guard detects a move and can never name one.* A count-only population pin detects a move and can
never name one either. **Same sentence, different instrument, found the same day by two seats.**

## What changes for run 2, and what deliberately does not

- `REGISTERED_POP` becomes **705**, re-pinned to the **driver's** reader at HEAD `e57c0c74`, with the
  derivation above. The refusal **stays**; it is not relaxed, widened, or made a warning.
- The driver additionally writes the full member **list** into its capture so a future mismatch is
  diagnosable from the capture alone, rather than from a command somebody has to think to run.
- **`P1` is re-classified from `HIT` to `MISS` in `RESULTS.md`, not quietly re-based.** It was
  registered as `703` and the true figure at registration time was `704` by the reader that counts.
  Re-pinning the constant so run 2 proceeds does **not** convert a missed prediction into a hit, and
  `RESULTS.md` records it as a miss with this file as the reason.
- **No other prediction is touched.** `P2`–`P6` keep their registered values verbatim, including
  `P6`, which I now expect to **MISS** for a reason I can already see in the committed driver: the
  nine planted forms of `P4` are string literals **inside** the driver, so the narrow key reads
  `['checkout'` and `['add'` in this unit's own bytes and this unit is its own narrow member. That
  prediction is left exactly as registered and graded as it falls.
