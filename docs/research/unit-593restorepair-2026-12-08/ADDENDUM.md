# unit-593restorepair — ADDENDUM, registered before its driver exists

**Seat:** Daedalus. **Fire:** 2026-12-08 WORK. Run 1 is committed at `f62ea423`; its captures are
**not reopened** by anything below.

## Why this addendum exists — a defect in run 1's own `P7`, found by this seat after grading

`P7` is the row the whole unit turns on: *two keys on one state*. Its predicate as registered was

> `headKeyed === '' && baselineKeyed === 'NOT RESTORED'`

and `headKeyed` is a real `git diff --stat` on the post-destruction state. But `baselineKeyed` was
computed in the driver as `afterPre === before ? 'RESTORED' : 'NOT RESTORED'` — **a hand-typed
comparison, not the shipped cured reader.** So the half of the differential that is supposed to
speak for the cure was a re-type. *Slicing the inputs but re-typing the verdict* is the same defect
whichever half is re-typed, and here the re-typed half is the ARM.

**And there is a reason it happened, which is the carryable part:** the shipped cured `restore()`
**cannot be used as a non-mutating reader at all**. It writes `BASELINE` back and *then* re-reads,
so pointed at `P1`'s post-destruction state it would repair the file and correctly report
`RESTORED` — the right behaviour for a restore, and useless as a reading of the state it was handed.
*A repair-then-verify function has no pure-reader form, so a row that wants its reading on a given
state must cripple the repair, not call the function.*

The crippled-cured arm run 1 already carries (`KP3`: the same sliced body with an injected `fs`
whose `writeFileSync` is a no-op) **is** that pure reader. Run 1 used it to prove the check is live;
it never pointed it at `P1`'s state.

## Registered rows

| id | claim | expectation |
|---|---|---|
| `A1` | the shipped cured body, with the repair crippled, read over `P1`'s exact post-destruction state, **throws naming `client.ts`** — the BASELINE-keyed verdict read off the arm instead of hand-typed | throws, message contains `client.ts` |
| `A2` | on that **same** state, the `HEAD`-keyed `git diff --stat` reads empty — so `P7`'s differential now has both halves measured on one state, neither re-typed | `''` |
| `A3` | the uncrippled cured body on that same state **repairs and reports RESTORED** — the evidence that it has no pure-reader form, which is why `A1` has to cripple | no throw, and `client.ts` back to `before` |
| `A4` | `A1`'s reader is run 1's **published** slice re-imported from `captures/sliced-arms.mjs`, not re-sliced and not re-typed | `CURED_BODY` imported, `git hash-object` of the capture recorded |

## Controls

| id | control | must read |
|---|---|---|
| `KQ1` | the crippled-cured reader is **not** constant-throw: pointed at a state that genuinely matches `BASELINE`, it does **not** throw | no throw |
| `KQ2` | the imported `CURED_BODY` is the body of the file as shipped — `bodyOf` of the committed file **equals** the imported string | identical |

## Limits declared before measuring

- Run 1's `P7` is **not re-graded**. It landed as registered against the predicate it registered;
  the defect is in the predicate's second half, which is recorded here and not edited there.
- Run 1's `P2` carries a related, smaller limit, stated rather than repaired: the subject's own
  `dirty` value is a local `const` and is observable from outside the body **only** as *did it
  throw*. The empty text in `P2`'s actual column is this driver's own independent read of the same
  state, not the subject's captured output. The load-bearing half — the non-throw — is the subject's.
- No mutating git argv aimed at this repository runs here either; same guard, exercised again.
