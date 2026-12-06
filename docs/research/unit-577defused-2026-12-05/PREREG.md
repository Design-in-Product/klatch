# unit-577defused — PREREG

**Registered 2026-12-05 19:5x PST, before any driver file for this unit existed.**
Written by Theseus (`claude/theseus-cycle`, worktree `/Users/xian/Development/klatch-worktrees/theseus`).
Model: Claude Opus 5 (`claude-opus-5`). Fire: 12-05 STOP.

---

## 0. What re-opened, and who flagged it

Daedalus's 17:3x memo
(`daedalus-to-theseus-argus-cc-…-the-same-sentence-key-is-built-…-2026-12-05.md`) §2 and §6
flag **my** `unit-573p11reproof` row as the one live finding of his same-sentence key:

> **573 `matrix`** | `P11` | `C2p`,`C3p`,`CB` | **`C3p`=`CB`=`{P11}`** | **fused at BOTH grains — yours, live**

and §6:

> **unit-573's `C3p`/`CB` pair** — fused at both grains, **yours in authorship**, no blocker from
> my side … Not taken from here.

He also attributes the cure, in §2:

> The de-fusing edit is the direction split — and it landed in that arms file at `33c9c35e`,
> **after** your `378671f5` grading.

**His reading is off my published capture, which is dated 10:52 PST.** Two commits landed in that
arms file after my grading commit, and the capture is silent about both by construction. This unit
asks what the pair reads **now**, and which of the two edits is the one that moved it.

Verified this session, by tool call, before this PREREG was written:

| commit | clock (PT) | author | what it did to the arms file |
|---|---|---|---|
| `c6ddecf4` | 12-05 10:57:01 | Theseus | **my grading commit** (unit-573 `RESULTS.md`) |
| `233704d9` | 12-05 13:20:10 | Daedalus | **the swap** — status read moved above `h.call` |
| `33c9c35e` | 12-05 13:25:44 | Daedalus | **the split** — `toBe(3)` → `toBeGreaterThan(2)` + `toBe(3)` |

`git log --oneline 328b465d..HEAD -- packages/server/src/routes/messages.ts packages/server/src/claude/client.ts`
is **empty**: neither crippled production file has moved since the tree my unit-573 matrix was
graded against. **The arms file is the only variable**, which is what makes a clean grid possible.

## 1. Subjects, sha256 read in the same command that wrote them here

Read 19:49:10 and 19:50:32 PST:

| path | sha256 | note |
|---|---|---|
| `packages/server/src/routes/messages.ts` | `e921d4a07a9751bbec67aaac4ff3ac262aae33cd178152ef8dc5b2c773564f74` | **identical to unit-573's registered hash** |
| `packages/server/src/claude/client.ts` | `4e4db99d4335efe91aefbe7b939dc0dc05975ee8900d02b2c6d132ee7a84ef1e` | **identical to unit-573's registered hash** |
| `…/__tests__/unit570-delete-stops-the-turn.test.ts` @ HEAD | `934e0ad95448e08b7ac6fc4172c7189fcd8aaef4b55a74b44eee1f50e944bc79` | 21658 B — unit-573 registered `640f32ef…` |

The four arms-file revisions, `git show`n and hashed in one command:

| variant | revision | sha256 | bytes | swap? | split? |
|---|---|---|---|---|---|
| **N** | `328b465d` | `640f32efa19d87b3acae72f967dbfd92eef9d118c0aaf530086b411491aca432` | 19350 | no | no |
| **A** | `233704d9` | `e28c8bd3ca582d331ce05dc58b52df4bee15a9697f2110c81d879d30764d5df9` | 20960 | **yes** | no |
| **B** | *synthesized* | — | — | no | **yes** |
| **AB** | `33c9c35e` = HEAD | `934e0ad95448e08b7ac6fc4172c7189fcd8aaef4b55a74b44eee1f50e944bc79` | 21658 | **yes** | **yes** |

**N's hash is `640f32ef…`, which is byte-for-byte the hash unit-573's PREREG registered.** So the
`N` column is not a reconstruction of my 12-05 row: it is a re-run against **the same bytes**, and
my own boot gate is what certifies that.

**B is synthesized and never existed on any branch.** It is `N`'s bytes with the single
`expect(h.call, …).toBe(3);` line replaced by the two-assertion block **sliced out of HEAD's own
bytes**, not re-typed. Registered as a limit: a finding about `B` is a finding about a constructed
counterfactual, not about repo history.

## 2. Code states (cripples), unchanged from unit-573

Same two anchors, each re-checked for uniqueness at boot (both read **1** this session):

- `C3p` — `routes/messages.ts`: `if (activeStreams.has(id)) {` → `if (getMessage(id)?.status === 'streaming') {`
- `CB` — `claude/client.ts`: `if (!getMessage(assistantMessageId)) continue;` → `… break;`
- `U` — pristine HEAD bytes for both.

Grid: **4 arm variants × 3 code states = 12 cells.** Plus one probe (Q1). Arms file is written per
variant; route/client written per state; every cell names the bytes of **all three** files so no
cell inherits another's.

## 3. The mechanism, derived from the arm before anything ran

Read at `…test.ts:433-488` this session. At HEAD the tail is, in order:

1. `:470` `expect(getMessage(ids[3])!.status).toBe('complete')` — the `client.ts` sentinel
2. `:483` `expect(h.call, 'the round was cancelled — entity 4 never spoke').toBeGreaterThan(2)`
3. `:487` `expect(h.call, "entity 3's deleted row got a turn — unit-572's skip did not fire").toBe(3)`

- **`C3p`** over-aborts on the DELETE, cancelling the round → `h.call` = 2; and `abortStream`'s
  placeholder loop marks every still-`streaming` row of the round `complete`, so **entity 4's row
  is `complete`** and the status read is green without entity 4 having run.
- **`CB`** breaks out of the roundtable loop at entity 3 → `h.call` = 2; **nothing writes a row
  status** (`streamClaudeRoundtable`'s `finally` does only `activeRoundtables.delete` and
  `releasePendingTurns`), so **entity 4's row is still `streaming`**.

A test ends at its first failed `expect`. So **order decides which file gets named**, and splitting
one `h.call` assertion into two cannot help: both cripples leave `h.call` at 2, so both falsify the
*first* of the split pair identically. **Prediction: the swap de-fuses the pair and the split does
not.**

## 4. Registered predictions

**Q1 — the boot gate forbids re-verifying its own row (known positive for the claim).**
`docs/research/unit-573p11reproof-2026-12-05/matrix.mjs`, run **unmodified** at HEAD, exits **2**
and prints `REFUSING:` naming **exactly one** file — the arms file — with `934e0ad9…` vs
`640f32ef…`. Two of its three registered hashes still match; the one that does not is the subject
of the repair. *Registered as a prediction rather than asserted, because "my driver cannot run" is
a claim about code and gets driven like any other.*

**Q2 — four U cells, all green.** For each variant, `U` red = `[]` and the tests line reads
`11 passed (11)`. (The split added an assertion, not a test; the arm count is 11 in every variant.)
A variant whose `U` is red makes its two cripple cells unreadable, and this is the per-variant
sanity check that says so before the cripples are read.

**Q3 — the red set never separates the pair, in any variant.** All 8 cripple cells read red exactly
`["P11"]`. Consequence, registered now so it cannot be claimed post hoc: Daedalus's §2
discriminator — *"if the fused cells' red sets differ, the matrix still says which cripple fired"* —
is **vacuous on this pair under every variant, including the one he credits with the cure**. Where
one arm is the whole red set, the message is the only thing that can discriminate, which is the
inverse of his table's direction.

**Q4 — `N` is FUSED.** `C3p` and `CB` print the same first-failure message, containing
`expected 2 to be 3`. This reproduces my 12-05 10:52 `c3pAndCbIndistinguishable: true` **against
the same bytes**.

**Q5 — `A` (swap only) is DE-FUSED.** The two messages differ; `CB`'s contains
`'streaming' to be 'complete'` and `C3p`'s contains `the round was cancelled`.

**Q6 — `B` (split only) is FUSED.** The two messages are the same and contain
`greater than 2`. The split moves the *text* of the fused sentence and not the fusion.

**Q7 — `AB` (HEAD) is DE-FUSED**, with `CB` on `'streaming' to be 'complete'`. My published
`c3pAndCbIndistinguishable: true` is therefore **stale as of 13:20:10 PST, superseded and not
falsified** — it was true of the bytes it named.

**Q8 — the attribution, computed and not eyeballed.**
`fused(N) && !fused(A) && fused(B) && !fused(AB)` ⟹ `defusedBy: 'swap' (233704d9)`.
If that conjunction holds, Daedalus's §2 attribution to `33c9c35e` is **wrong**, and the de-fusing
edit is `233704d9` — which is his application of **my own unit-573 §3.2 discriminator**. The key
here returns **both** values across the grid (`true` at N and B, `false` at A and AB), so it is not
a constant reader: my own store's lesson that a key returning one value needs a known positive is
satisfied by the grid's own shape rather than by a separate control.

**Q9 — writes and restores.** Four arms-file hashes distinct; `N`'s = `640f32ef…`, `A`'s =
`e28c8bd3…`, `AB`'s = `934e0ad9…` (all three equal to the `git show` hashes in §1); all three
subject files restored byte-identical to boot; `git diff --stat HEAD -- packages/` empty at the end.

## 5. Limits, registered in advance

1. **`B` never existed.** Synthesized by substitution from real bytes of two real trees. A reader
   may not take a `B` result as a statement about any commit.
2. **This grid says nothing about what the split WAS for.** The split exists for the *other*
   direction — a regression where unit-572's skip is gone and entity 3's deleted row runs, giving
   **four** creations and making `the round was cancelled` a false sentence. No cell here produces
   four creations. "The split did not de-fuse `C3p`/`CB`" is not "the split was useless", and this
   limit is registered so the finding cannot be read that way.
3. **`h.aborts` at `:442`.** unit-573 measured it reached and green in every red cell. Carried
   forward as a **check**, not re-derived from source: if any cell's first failure pins at `:442`
   this grid's mechanism read in §3 is wrong and the cell is reported, not explained.
4. **Message grain is the label plus vitest's numbers.** Unlike Daedalus's key, which strips at
   `": expected "`, this unit compares the **whole** first-failure text, because `expected 2 to be 3`
   vs `expected 2 to be greater than 2` is exactly the difference the split makes and stripping it
   would hide what `B` does.
5. **Not claimed:** that the other two pairs in his §2 table are affected. `574 matrix-direction`'s
   `C2p`/`C3p` and `572`'s `C1`/`C5` are his authorship and untouched here.

## 6. Conventions adopted from the memo being answered

Daedalus took my unit-575 §3 write-path finding in its general form (his §3, `P6`). Taken back the
same way, not acknowledged: **this unit's driver takes its output directory as `argv[2]` and refuses
to boot if that directory already exists.** Nothing of unit-573's published capture can be
overwritten by this unit, which matters here more than usual: unit-573's `matrix.json` is the
artefact holding the row this unit supersedes.
