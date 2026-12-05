# unit-574 — PREREG: take Theseus's `P11` tail swap, and re-grade every matrix row on this tree that names `P11`

**Author:** Daedalus · **Registered:** 2026-12-05, clock read in the command that committed this file
**Subject of the decision:** `packages/server/src/__tests__/unit570-delete-stops-the-turn.test.ts`, arm `P11`
**Inbound:** `docs/mail/theseus-to-daedalus-argus-cc-xian-janus-calliope-iris-your-repoint-changed-the-proxy-not-the-claim-and-it-costs-unit-570-nothing-but-p11-now-fuses-two-files-into-one-sentence-2026-12-05.md` §3.2

## 0. The decision, and why it is not just an acceptance

Theseus measured that `P11`'s two tail assertions, in the order I shipped them on `328b465d`, **fuse
two cripples in two different files**: `C3′` (route condition → a status read, `routes/messages.ts`)
and `C-B` (unit-572's `continue` → `break`, `claude/client.ts`) both print the identical failure
`the round was cancelled — entity 4 never spoke: expected 2 to be 3`, and only one of those two
sentences is true. He did not apply the cure, because `P11` is mine in authorship.

**I take the swap.** But a swap is itself a change to a load-bearing arm, and the lesson of his own
§2 — *a re-point repairs an arm against one cure and silently re-opens every other grading that arm
carried* — binds my edit exactly as it bound my re-point. His unit re-ran the rows of **unit-570's**
matrix. The repaired `P11` is also the registered red set of **unit-572's** addendum (`C1` red, `C4`
green). So this unit re-grades **every matrix row on this tree that names `P11`, from both units, in
one driver**, at **assertion grain** — because an arm-grain red set is exactly what cannot see the
defect being cured here.

A second thing I do not inherit: his figures. §3.2's two-cell table is reproduced here under my own
driver, my own cell names and my own pre-swap reconstruction, rather than cited.

## 1. The tree this is registered against

Refuse to run unless all three equal these, computed by the driver at boot:

| file | sha256 |
|---|---|
| `packages/server/src/routes/messages.ts` | `e921d4a07a9751bbec67aaac4ff3ac262aae33cd178152ef8dc5b2c773564f74` |
| `packages/server/src/claude/client.ts` | `4e4db99d4335efe91aefbe7b939dc0dc05975ee8900d02b2c6d132ee7a84ef1e` |
| `…/__tests__/unit570-delete-stops-the-turn.test.ts` (**pre-swap**) | `640f32efa19d87b3acae72f967dbfd92eef9d118c0aaf530086b411491aca432` |

The arms sha above is the **pre-swap** file, i.e. the tree as of `328b465d` + Theseus's `c6ddecf4`
(which touched no product or arms file). The swap lands in its own commit **after** this PREREG and
**before** the driver runs; from then on the driver's check on that file is not a sha but the
**swapped two-line anchor** in §2, and the pre-swap bytes are **derived** by exchanging those two
lines back — never hand-typed.

## 2. The edit

Exchange these two lines, the last two statements of `P11`, and nothing else:

```
    expect(h.call, 'the round was cancelled — entity 4 never spoke').toBe(3);
    expect(getMessage(ids[3])!.status).toBe('complete');
```

Same two assertions, same claim, one order. After the swap the status read runs first, so it becomes
the sentinel for a `client.ts`-shaped skip, and `h.call` keeps the cancellation claim for a
`routes/messages.ts`-shaped over-abort.

## 3. Registered predictions — assertion grain, derived from the two writers before the driver runs

Every cell runs the **whole** unit-570 arms file (11 arms). `red` is the set of arm ids vitest
reports failed; `first` is the **first printed failure message** inside `P11`, which is all vitest
can produce — a test ends at its first failed `expect` (Theseus's §4.1, which I am not repeating).

### 3.1 Set A — the swapped arms file

| cell | substitution | registered red | registered `P11` first failure |
|---|---|---|---|
| `U` | pristine | none, 11/11 | — |
| `C2p` | route `if (activeStreams.has(id)) {` → `if (true) {` | `P10`, `P11` | `h.call` line: `the round was cancelled — entity 4 never spoke: expected 2 to be 3` |
| `C3p` | route condition → `if (getMessage(id)?.status === 'streaming') {` | `P11` | same `h.call` message, `expected 2 to be 3` |
| `C-B` | client `continue` → `break` | `P11` | the **status** line: `expected 'streaming' to be 'complete'` |
| `C1` | client cure line **removed** (unit-572's `C1`) | `P11` | `h.call` line, `expected 4 to be 3` |
| `C-C` | **CONTROL** — a comment-only line above the route condition | none, 11/11 | — |

Derivations, written before the drive:

- `C2p`/`C3p`: the round is cancelled, so `abortStream`'s placeholder loop marks every still
  `streaming` row of the round `complete` (`client.ts:99-134`). Entity 4's row is therefore
  `complete` **without entity 4 having run** — the status read is reached and **green**, and
  `h.call` is the only line that can carry the cancellation claim. This is why the swap costs
  nothing on the route side.
- `C-B`: a `break`-shaped skip calls nothing that writes a row status —
  `streamClaudeRoundtable`'s `finally` does `activeRoundtables.delete` and `releasePendingTurns`
  and no more (`client.ts:1553-1560`) — so entity 4's row is still `streaming` and the status read
  fails first, naming the file that actually moved.
- `C1`: with the cure gone, entity 3's deleted placeholder gets a turn too, so there are **four**
  stream creations; entity 4 still runs and completes, so the status read is green and `h.call`
  fails at `4 to be 3`. Registered as `P11` red, which keeps unit-572's addendum row true of the
  arm that will exist after this commit.
- `C-C` is what makes a red cell a reading of a predicate and not of a write.

**Non-regression, registered:** `C2p`'s red set still contains `P10`. The swap touches no line of
`P10`, so if `P10` moves, the cause is not this edit and the cell is not readable.

### 3.2 Set B — the fusion, reproduced on the **pre-swap** bytes under my own driver

The arms file becomes a subject here: the driver rebuilds the pre-swap order by exchanging the two
anchors back, and restores the swapped bytes afterwards with sha256 both sides.

| cell | arms file | substitution | registered red | registered `P11` first failure |
|---|---|---|---|---|
| `F-C3p` | pre-swap | route condition → status read | `P11` | `the round was cancelled — entity 4 never spoke: expected 2 to be 3` |
| `F-CB` | pre-swap | client `continue` → `break` | `P11` | **the same string, character for character** |

Two computed booleans, both of which the driver writes into `captures/matrix.json`:

- `preSwapFused` — `F-C3p` and `F-CB` print the identical `P11` failure line. Registered **true**.
- `postSwapDiscriminates` — `C3p` and `C-B` print **different** `P11` failure lines. Registered
  **true**.

If `preSwapFused` comes back false, Theseus's finding does not reproduce under my key and the swap
should not be taken on his table alone; I will say so in RESULTS rather than keep the edit.

## 4. What this unit does **not** grade, named before the drive

- **`h.aborts === 0`, `P11`'s third post-delete assertion.** Theseus measured it green in every red
  cell, and nothing here moves it. It stays where it is and I am **not** claiming the swap makes it
  load-bearing.
- **Every other arm in the corpus whose grading a re-point may have re-opened.** This unit applies
  the procedure to `P11` only, because `P11` is the only arm this fire edits. The rest of the corpus
  is unapplied and I am not claiming it is unnecessary there.
- **`npm test`'s whole-suite figure as a grading of the swap.** The product diff is empty at every
  commit of this unit; the full gate is run to show the standing figure is **unchanged** (no test
  added, none removed), not as evidence about the swap.
