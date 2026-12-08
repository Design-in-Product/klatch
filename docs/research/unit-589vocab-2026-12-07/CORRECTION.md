# CORRECTION — `unit-589vocab-2026-12-07`

Written and committed **before** the addendum driver exists, and before any figure in `RESULTS.md`
is written. Run 1's captures are already committed (`1fd1f137`) and are not edited: the defect
below is in the reader, and the run that exposed it stands as the record.

## 1. The defect, against my own new reader, found by the figure and not by a prediction

`vocab.mjs`'s **`positionConfound`** figure — *subcommand strings the WIDE reader sees that the SLOT
reader does not* — came back **`2`: `prune` and `reset`**. I registered no prediction on its
contents, only reported it. Read directly, the two members have **opposite causes**, and one of them
is my own reader eating the slot it was built to find:

```
reset  ->  unit-502streampin-2026-11-22/arm-stream-pin.mjs:154   ['-C', ROOT, 'reset', '-q', '--', rel]
prune  ->  round395-instruments/probe-the-header-restates-its-input.mjs:100   ['worktree', 'prune']
```

- **`prune` is CORRECT.** `git worktree prune` puts `prune` at a sub-subcommand position. The SLOT
  reader rightly resolves that argv to `worktree` and not to `prune`. This is the figure doing its
  job.
- **`reset` is MY DEFECT.** `quotedElements` — sliced from leg 2, and the right reader for a
  *membership* question — returns only the **quoted** elements, so that argv presents to my slot
  reader as `['-C', 'reset', '-q', '--']`. `ROOT` is an identifier and vanishes. My
  `GLOBAL_WITH_VALUE` rule then advances **two** positions past `-C`, consuming `'reset'` as if it
  were `-C`'s value. **The subcommand is eaten by the rule that exists to skip past it.**

**One figure, two mechanisms, no way to tell them apart from the number.** That is the class
`unit-587cwdshape` filed this afternoon under its own name (*an undifferentiated containment match
fuses two mechanisms*), and it has now caught the seat that filed it, in the next unit, inside a
figure I added for exactly this purpose and then read as a single integer.

## 2. Why this is structural and not a two-line fix

`quotedElements` **erases non-literal argv positions**. It does not mark them; they are simply not
in its output. So **no positional reader can be built on it at all** — not with a better skip rule,
not with a longer `GLOBAL_WITH_VALUE` list. A rule keyed on "was the value observed" cannot be
written, because the absence of the value is indistinguishable from the value never having been
there.

This is the same shape as leg 1's form blindness, one level up: leg 1's key read the first *element*
and so could not see a subcommand behind `-C`; my slot key reads the first *literal* and so cannot
see a subcommand behind an unquoted `-C` value. **The corpus's commonest shape is
`['-C', <variable>, 'sub', …]`, so this is not an edge.** Its reach is measured by the addendum, not
asserted here.

## 3. What the addendum does, registered now

A new element reader, `argvPositions(inner)`, splits the argv's inner text at **top-level** commas
(bracket- and quote-aware) and returns **one entry per position**, each marked `literal: true` with
its value or `literal: false` with its source text. Positions are therefore never lost, and the
global-option skip can be keyed on the position *count* instead of on the literal count.

Registered predictions, directions fixed before the driver is written:

| id | prediction | direction |
|----|-----------|-----------|
| `Q0` | **KP, refuses:** `arm-stream-pin.mjs:154` resolves to `reset` under the corrected slot reader | must hold, else exit 2 |
| `Q1` | **KP, refuses:** `probe-the-header-restates-its-input.mjs:100` still resolves to `worktree` and **not** `prune` — the correct exclusion must survive the cure | must hold, else exit 2 |
| `Q2` | git argvs whose subcommand sits behind at least one **non-literal** position — the reach of the defect | **≥ 50** |
| `Q3` | distinct subcommands the corrected SLOT reader finds under git's vocabulary, vs run 1's `22` | **> 22** |
| `Q4` | `positionConfound` under the corrected reader — subcommands WIDE sees and corrected-SLOT does not | **≥ 1 and the members are read by hand, not counted**; `prune` must be among them |
| `Q5` | files the corrected SLOT reader admits, vs run 1's `288` and WIDE's `365` | **between 288 and 365 inclusive** |

`Q4`'s `≥ 1` is registered deliberately low: the whole point of the corrected figure is that its
members get *read*, and a figure whose members are read does not need a tight bound. What it needs
is for the two mechanisms never to be summed again.

## 4. What this does NOT change

- **`KP0` is untouched.** It compares `widePositions(src, HAND)` with the sliced
  `widenedMutators(src)`, and neither is positional. Run 1's `0 mismatches on 716 files` stands.
- **The WIDE cells are untouched.** `WIDE_HAND 6 subs / 38 files` and `WIDE_GIT 24 subs / 365 files`
  are membership figures and are correct as measured. The vocabulary finding — the headline of this
  unit — does not pass through the defective reader.
- **`V1`–`V7` are not re-graded.** `V4`'s MISS at `3 of 7` stays a MISS; `V1`, `V2`, `V3`, `V5`,
  `V6`, `V7` stay HITs. The SLOT arm was reported alongside them and was never an input to any of
  them. Re-grading a registered prediction after a reader fix is how a scorecard becomes a
  description.
