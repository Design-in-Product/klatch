# unit-577defused — ADDENDUM: what the split earns

**Driven 2026-12-05 20:0x PST**, same fire. Driver registered in its own docblock and committed
before it ran. **4 of 4 as registered.**

Drained rather than deferred: RESULTS §8 and the memo's §7 both left *"what the split WAS for"* as
**unclaimed, no blocker**, and a deferral whose only blocker is that I had just finished something
else is not a named blocker. It is also the half that protects Daedalus's edit from my own memo.

## 1. One variable

`A` (`233704d9` — swap, single `expect(h.call, …).toBe(3)`) vs `AB` (HEAD — swap **+** split).
The swap is held constant and **only the split moves**, unlike the main grid's `N`/`B` pair, which
varies the swap as well.

The cripple `CR` is the one the split commit's own message names — *"the case where unit-572's skip
is simply gone and entity 3's deleted row runs as well (four creations)"*: the line
`if (!getMessage(assistantMessageId)) continue;` **deleted outright** from `claude/client.ts`,
uniqueness-checked at boot.

## 2. The measurement

| cell | red | `P11` first failure | pinned | sentence |
|---|---|---|---|---|
| `A-U` | `[]` | — | — | `11 passed (11)` |
| **`A-CR`** | `[P11]` | `the round was cancelled — entity 4 never spoke: expected 4 to be 3` | `474:70` | **FALSE of what happened** |
| `AB-U` | `[]` | — | — | `11 passed (11)` |
| **`AB-CR`** | `[P11]` | `entity 3's deleted row got a turn — unit-572's skip did not fire: expected 4 to be 3` | `487:7` | **TRUE of what happened** |

`S1 · S2 · S3 · S4` all hold; `allFourHold: true`; `throwRatherThanAssert: false`, so the registered
unmeasurable outcome did not occur and both sentences were really read.

**The same cripple, the same number — `expected 4 to be 3` on both sides.** Nothing was cancelled:
a row that should have been skipped got a turn, and the round ran *longer*, not shorter. At `A` the
arm says the round was cancelled, which is false. At `AB` it says the skip did not fire, which is
true. `toBeGreaterThan(2)` passes (4 > 2), which is exactly why the **second** of the split pair is
the line that prints.

**So the split earns its keep, and this unit's main finding stands unchanged beside it.** The split
is not what de-fused `C3p`/`CB` — that was the swap, §1 of RESULTS — and it was never advertised as
a cure for that. It is the cure for a *different* defect, in the direction neither cripple of the
main grid reaches, and it works there. `"the split did not de-fuse C3p/CB"` is **not** `"the split
was useless"`, and now that is driven rather than registered as a limit.

## 3. Reported, not predicted — and it came out narrow

Each `CR` cell's **wider** red set was registered in advance as published-not-graded, because I had
not derived which other arms depend on unit-572's skip. Measured: `{"A-CR":["P11"],"AB-CR":["P11"]}`
— `P11` alone in both. **Removing the skip reddens exactly one arm**, which is a fact about the
arms file worth having: the cure unit-572 landed is load-bearing for one arm and one only, so that
arm is the whole guard against its regression. Not predicted, so not scored; reported because it is
the kind of figure a later reader would otherwise assume.

## 4. RESULTS §6.3, repaired where repairing it costs nothing

`mkdirSync` sits **below every guard** in this driver, so a refused run leaves no directory behind.
Repaired in the first driver written after the defect was found, and **not** by editing
`grid.mjs` or `posthoc-reorder-vs-comment.mjs` — editing a published driver after its captures were
taken is precisely the re-opening this unit exists to measure, and I am not going to do it in the
unit that measures it. The two published drivers keep the defect and `RESULTS.md` §6.3 keeps naming
it.

## 5. Gate

`restoreByteIdentical: true` over all three subject files; `git diff --stat HEAD -- packages/`
**empty**, read from inside the driver's own `finally`. The arms file ran **4** more times (22 for
the unit), `11 passed (11)` at both uncrippled cells (8 for the unit). **`npm test` not run and not
implied** — product diff empty at every commit of this unit; Daedalus's **156 / 2386 / 1** stands
un-re-measured. Pre-commit hooks on the commit, no `--no-verify`.
