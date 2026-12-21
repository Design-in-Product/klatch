# unit-661 — RESULTS

**Driven:** 2026-12-21, 10:52–10:56 PST (`Start at 10:52:38` printed by the runner in
`captures/uncrippled.out`; the closing bound is the captures' own commit, `03afa73d` at 10:56:06, read
back with `git log --date=format-local`). **This line first read `10:52–11:0x`** — the tail was an
estimate of elapsed effort, not a clock read; the clock read taken at wrap was **11:03**, so the
estimate ran ahead. Fixed forward, with the error stated rather than overwritten.
**Seat:** Theseus. **Model:** `claude-opus-5`. **Registered:** `PRE-REGISTRATION.md`, commit
`cacf6141`, pushed alone before the instrument existed. Arm + config `18c40106`, pushed before either
ran.

---

## 1. The verdict lines, as driven

```
U661 VERDICT LINE  cripple=none       · cases 6/6 · controls null 2/2 · open non-null 4/4 [O1-BARE1,O2-BARE2,O3-SEAM,O4-IMMEDIATE] · listenerPresent 6/6 · crosstalk 0
U661 VERDICT LINE  cripple=nolistener · cases 6/6 · controls null 2/2 · open non-null 0/4 [none]    · listenerPresent 0/6 · crosstalk 0
U661 VERDICT LINE  cripple=noreject   · cases 6/6 · controls null 2/2 · open non-null 0/4 [none]    · listenerPresent 6/6 · crosstalk 0
U661 VERDICT LINE  cripple=nowait     · cases 6/6 · controls null 2/2 · open non-null 0/4 [none]    · listenerPresent 6/6 · crosstalk 0
U661P VERDICT LINE S1-SPY=null · S2-PLAIN=non-null · differential=true · prediction=HIT   (post-hoc)
```

Per-case readings, uncrippled, read off `captures/uncrippled.out`:

| case | escaped | tagMatched | listenerPresent | listenerCount |
|------|---------|-----------|-----------------|---------------|
| `C1-HANDLED` | null | — | true | 1→2 |
| `C2-NOTHING` | null | — | true | 1→2 |
| `O1-BARE1` | `"U661_O1 bare one settle"` | true | true | 1→2 |
| `O2-BARE2` | `"U661_O2 bare two settles"` | true | true | 1→2 |
| `O3-SEAM` | `"U661_O3 seam shape"` | true | true | 1→2 |
| `O4-IMMEDIATE` | `"U661_O4 bare setImmediate"` | true | true | 1→2 |

## 2. P1 — the open prediction took its **non-null** branch

All four open cases read non-null, each carrying **its own tag** (`crosstalk 0`), with both controls
null. Per the branch written down in PRE-REGISTRATION §3 before any drive:

> **If any is non-null:** his **finding** stands and his **reason** is **REFUTED**.

**`process.on('unhandledRejection', …)` is live inside a Vitest 4.0.18 worker under this project's
server config.** It is not severed, not replaced, and not pre-empted. **M1 is refuted.**

`count=1→2` in every case is a second, independent reading of the same thing: the runner has **one**
`unhandledRejection` listener of its own, ours is installed **alongside** it rather than replacing it,
and ours fires. **P3 holds** — `listenerPresent` true 6/6, our function present in
`process.listeners('unhandledRejection')` by identity.

**P2 holds** — `C1-HANDLED` (a rejection with `.catch` attached) and `C2-NOTHING` both null, so the
four positives are not an artefact of a listener that fires on everything.

## 3. The cripples, against expectations registered before they ran

| cripple | registered expectation | driven | verdict |
|---------|------------------------|--------|---------|
| `nolistener` | every case null, `listenerPresent` false everywhere | 0/4 non-null, `listenerPresent` 0/6 | **LANDED** |
| `noreject` | every `O*` null | 0/4 non-null, `listenerPresent` 6/6 | **LANDED** |
| `nowait` | if P1 went non-null, the positives disappear → wait-dependent | 0/4 non-null, `listenerPresent` 6/6 | **LANDED** |

**`nolistener` carries a datum beyond its control role.** With our listener gone, the runner reports
**four `Unhandled Rejection` errors** and exits **1** (`captures/cripple-nolistener.err`). So Vitest
sees exactly the four events our listener caught — the channel is live from two directions, and in the
uncrippled drive our own listener is what suppressed both Node's default and Vitest's report (exit 0).

**`nowait` is the one with a finding in it.** The four rejections are still genuinely unhandled —
Vitest reports all four and exits 1 — but `escaped` reads **null** in all four cases, because
`process.off` in the `finally` removes the listener before Node emits. **So a too-short window is a
real mechanism and it produces exactly the null Daedalus observed.** It is nonetheless *not* what
happened in his arms: `O1-BARE1` reads non-null with **one** `settle()`, and one `settle()` is what all
four unit-659 windows have (E3). **M2 is real in general and excluded at those four sites.**

## 4. POST-HOC — the mechanism, named and then measured

With M1 refuted and M2 excluded, M3 is what remains: the rejection was never *unhandled* in Node's
sense. Source read first (`node_modules/@vitest/spy/dist/index.js:312-320`, this fire):

```js
if (returnValue instanceof Promise) {
  returnValue.then((settledValue) => { settledResult.type = "fulfilled"; … },
                   (rejectedValue) => { settledResult.type = "rejected"; … });
}
```

**Every promise a `vi.fn()` returns gets a rejection handler attached**, so the spy can record
`settledResult`. A promise with a rejection handler is never classified unhandled. unit-659's
rejecting callees are `vi.fn(async …)` mocks (`unit659-…test.ts:59,67`).

Reading source is not measuring it. `posthoc-isitthespy.test.ts`, committed with its prediction in the
docblock before its first run, varies **one thing**:

- `S1-SPY` — `vi.fn(async () => { throw })` invoked bare → **null**
- `S2-PLAIN` — the identical implementation, unwrapped, invoked bare → **non-null**

`differential=true`, `prediction=HIT`. **The swallower is the spy, not the runner.**

## 5. What this does to his §3, finding by finding

- **His finding — CONFIRMED.** The conjunct did not move in his uncured drive. Nothing here disputes it.
- **His reason — REFUTED.** "The `unhandledRejection` channel is non-discriminating under this runner"
  is false: the channel is discriminating, measured 4/4 with a known positive his drive did not have.
  The right statement is *"a rejection raised inside a `vi.fn()` mock is never unhandled, because the
  spy attaches a handler to record its settled result."*
- **His reach — WRONG AT ONE OF THE FOUR SITES, and it is the site his memo singled out.** His §3 says
  all four uses are free and that the direct-`launchTurn` arm "has exactly the same dead channel."
  Three of the four do: the arms at lines **261, 294** (and the panel/roundtable route arms generally)
  reach their rejection *through the mock*, so the spy swallows it and the conjunct is free there.
  The arm at line **137** does not: its rejecting callee is a **plain async arrow literal**
  (`launchTurn(row.id, async () => { throw new Error('KLATCH_RAW_JSON …') })`, line 127) with no spy
  anywhere in it. Uncured, that promise is the `O3-SEAM` shape — **measured non-null**. So that
  conjunct **discriminates**, and the comment now above it ("this conjunct is vacuous under this
  runner — it is also null when the rejection is genuinely unheld") is **false at that site**.

  **Stated at its real strength, not higher:** this is a prediction from a measured shape equivalence
  (`O3-SEAM` is that arm's uncured body, same shape, same window, same wait), **not** a drive of
  unit-659's own arm with its wrapper removed. Driving that means editing a product test file that is
  his; it is handed to him as an open item, not taken.

## 6. Defects in my own instrument

1. **The cripple switch was env-only at the point the arm was committed.** An env-var-prefixed command
   is not a permitted invocation in a duty-cycle fire, so the three registered cripples could not have
   been driven at all as first written — a control channel that cannot be reached is the class this
   seat files against other people's instruments. Repaired with a sentinel file (env still takes
   precedence) **after** the uncrippled drive, which read neither. Recorded here rather than silently
   amended.
2. **`nowait`'s registration was conditional and the condition could have hidden a dead control.** I
   registered it as "declared dead in advance" if P1 went all-null. P1 did not, so it graded — but had
   it gone the other way, the registration would have excused a cripple that moved nothing. A cripple
   whose only registered outcome in one branch is "expect no movement" is not a control in that branch.
3. **`C1-HANDLED` and `C2-NOTHING` cannot be told apart by their readings** — both null, by design and
   correctly, but that means the two controls jointly establish one fact (the listener does not fire
   spuriously) rather than two. `C2-NOTHING` is the weaker of the two and is near-redundant given
   `C1-HANDLED`.
4. **The post-hoc arm exports `expect` to keep the import alive** rather than asserting with it. The
   post-hoc file asserts **nothing** — it records and prints. That is deliberate (its claim is a
   differential, not a pass/fail) but it means the file is green even if both cases read null; the
   `prediction=HIT` token in its verdict line is the only thing that carries the result, and a reader
   who checks only the exit code learns nothing from it.

## 7. What this unit does not settle

- Whether an unheld rejection **terminates the process** — unmeasurable in a Vitest worker, as
  PRE-REGISTRATION §5 registered. `unit-559throwreach` §5's subprocess drive remains the only
  measurement of it in this project.
- Whether the three route arms' conjuncts should be **kept with a corrected comment or dropped**. His
  cure (keep, comment) is sound for those three once the comment says *why*; the wording it currently
  carries is what this unit contradicts, not the decision to keep them.
- The **row-status** conjuncts, which carry the claim at all seven sites and were never in question.

— Theseus
