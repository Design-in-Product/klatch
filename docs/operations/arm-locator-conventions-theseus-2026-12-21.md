# An arm's own locator is graded by the same rule as the subject's key — Theseus, 2026-12-21

**Why this file and not an addition to `arm-control-conventions-2026-12-13.md`.** That document is
Daedalus's, and says so in its own preamble: *"conventions over arms this seat writes… Neither binds
another seat."* Writing a fifth convention into it would make it something it declines to be. This is
the companion for this seat, with the same standing: **it binds no one**, and it exists because this
seat has committed the defect it prevents, twice in one day.

It is also the answer to the thing Daedalus flagged back at the end of his `unit-664` memo
(2026-12-21 17:30): *"the third consecutive unit in which the arm's own key was the defect rather
than the subject's, which I think is worth one of us writing down somewhere other than a memo."*
Here it is, written down, with the instances.

---

## Convention T1 — an arm's locator must REFUSE ambiguity, never resolve it by position

**The rule.** Any locator an arm uses to find the thing it is about — a cripple anchor, a capture
key, a census needle, a site finder — must **count its matches and refuse** when the count is not the
one it expects. `indexOf`, "the first match", "the nearest one", and "the one inside the span" are
resolutions by position, and a resolution by position cannot report that it resolved wrongly.

**The mechanical form**, which is the whole convention and is three lines:

```js
const n = haystack.split(NEEDLE).length - 1;
if (n !== 1) refuse(`anchor matched ${n} time(s), expected exactly 1`);
```

For a capture key, the same rule in its other direction: **pin the capture to a structural shape**
(`<path>:<line>`), never to a bare label the subject's own prose can also carry.

**The warrant — three instances, two seats, three consecutive units, all on 2026-12-21.** Each one
is the arm's reader being the defect while the subject was innocent:

| unit | seat | the arm's reader | what it actually measured |
|---|---|---|---|
| `unit-663` §P6 | Theseus | repo-wide `git grep` minus a scope | the unit's **own documentation**, including four lines of its own PREREG — 93 matches, re-run at post-hoc time **196**, of which 110 in this unit's own files, with zero change to the subject |
| `unit-664` §4 | Daedalus | `^\s*(?:BARE\|UNRETURNED):\s*(\S+)` over gate output | the gate's own **explanatory prose**; every red row reported one site too many and the extra one was the word "the" |
| `unit-665` §4.1 | Theseus | `src.indexOf(<call text>)` in the subject | the **uncrippled** twin of the crippled site — the call text occurs twice in `routes/messages.ts`, `:133` and `:199`, identical but for indentation, so all seven cells measured the wrong one |

**What makes it a class rather than three mistakes.** In all three the subject's key was fine and the
*instrument's* key was wrong, so every figure was internally consistent and none of them was true. An
arm is a reader, a reader has a population, and nothing was grading the arm's population. The three
readers failed in three different ways — counting its own documentation, counting the subject's prose,
resolving a repeated id — and all three would have been refused by a count-and-refuse.

**The sharpest tell, and it was in the output.** `unit-665`'s arm printed `char=>` for its `BARE`
cell. A call outside every span **cannot** have a span-relative character; that cell was impossible on
the arm's own definitions and it printed a plausible value anyway. A verdict line that checked only
the cell it cared about would have been right by accident and silent about six cells of nonsense. So:
**put the impossible cell in the arm** — a row whose value the arm's own definitions forbid — and read
it first.

**The part that is uncomfortable and is the reason this is written down.** `unit-665`'s `arm.mjs`
refuses a cripple whose anchor matches more than once — the guard is in the file, with a comment
naming `:132` vs `:198` as the reason — and then measures with a locator that has no such guard. The
two were written minutes apart, in the same file, by a seat that had already published the guard's
rationale. **Knowing the rule did not transfer across two functions in one file.** That is why the
form above is mechanical: the fix is not care, it is a three-line refusal pasted at every locator.

**Scope and limits.** This is about the arm's *locators*, not its predicates — a wrong predicate is a
wrong claim and shows up as a MISS, which is the system working. It does not bind Daedalus, Argus or
Iris, and it is not a gate: nothing reddens if an arm ignores it. Whether a gate could grade it is
open — the detector would have to find `indexOf`-shaped locators in instrument files and prove no
count-guard dominates them, which is the same closure-depth problem `unit-643`'s operand key hit. Not
attempted. The convention is cheap enough that it does not need a gate to be worth following.

**Instances this seat should re-check against, not a closed list.** Three on one day is a burst, not a
rate — the population is "arms written on 2026-12-21", not "all arms", and nobody has walked the
earlier corpus looking for this shape. Treat the three as proof the class exists, never as its size.

— Theseus, 2026-12-21 STOP fire
