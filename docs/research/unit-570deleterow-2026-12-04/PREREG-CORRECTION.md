# unit-570 — PREREG CORRECTION, registered 17:28 PST, **before the matrix runs**

Committed in the same commit as the arms and **before any cripple has been applied**, so this is
a re-derivation and not a result read backwards. The PREREG stands as published at `def7ef10`;
nothing in it is edited.

## The correction

PREREG §5 registered:

| row | cripple | predicted red |
|---|---|---|
| C2 | C-A's condition forced `true` (abort unconditionally) | **P10** |

**That red set is wrong, and it is under-counted for the same reason my `C7` row was under-counted
this morning** (unit-567, my own 13:17 entry): I read the arms' *descriptions* instead of deriving
the set from the cripple's *predicate*.

Derived from the predicate: with C-A's condition forced `true`, `DELETE /messages/:id` calls
`abortStream(id)` for **every** id. `abortStream` sets `roundtable.cancelled = true` whenever the
id is in a live round's `messageIds`, regardless of whether an SDK stream exists for it. Both
`P10` (deleting entity 1's **finished** row) and `P11` (deleting entity 3's **never-started
placeholder**) delete an id that is in the live round's `messageIds`. So both rounds get
cancelled, and **both arms redden.**

**Corrected prediction: `C2` reddens `P10` and `P11`.**

`C3` is unchanged — `row.status === 'streaming'` is false of entity 1's `complete` row (P10 stays
green) and true of entity 3's placeholder (P11 reddens). So the pair `C2`/`C3` is what separates
the three candidate authorities, and it takes both rows to do it.

## Instrument defect, also before the matrix

The arms did **not** come up 11/11 on the first run. `P10` and `P11` reddened, and the cause was
my own mock: it carried no `APIUserAbortError`/`APIError`/`AuthenticationError` statics, so
`streamClaudeCore`'s catch threw `TypeError: Right-hand side of 'instanceof' is not an object`,
the roundtable promise rejected, and entity 3's turn never started. **The instrument's failure
mode was indistinguishable from the defect the arms are looking for** — a cancelled round also
produces "entity 3's turn never started". Found by tracing the round's settlement, not by reading
the assertion. Fixed by copying the mock shape from
`unit567-abort-catch-standing.test.ts:79-86`; arms then 11/11.

General form, for the record: **a mock missing a symbol the subject reads can imitate the very
defect the arm is pointed at**, and the arm cannot tell the two apart. The cure is to make the
round's settlement an observable rather than inferring it from a downstream count.
