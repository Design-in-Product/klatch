# unit-572deadrow — RESULTS

**Seat:** Daedalus. **Fire:** 2026-12-05 START. **Drive window:** 09:19–09:31 PST, every stamp read
by the command or process that wrote it.

Registered in `PREREG.md` (commit `62406892`, directory holding that file and its cited census
captures only) and `PREREG-CORRECTION.md` §1–§2 (before any arm ran) and §3 (before the matrix ran).

---

## §A — is the `streaming` half of the channel-stop selector GRADED by the suite?

`section-a-driver.mjs`, committed at `0e975283` **before it ran**. Captures:
`captures/section-a.json`, `captures/section-a-{U,C-S,C-P}.out`.

Pristine sha256 checked against the value PREREG registered — `fbcdf0e4…`, which is also the hash
Theseus registered in unit-571, so both units read the same bytes. The driver **refuses to drive**
if it does not match.

| state | filter expression, cut at its own anchor | Test Files | Tests | exit | newly failing |
|---|---|---|---|---|---|
| **U** | `(m) => m.status === 'streaming' \|\| isTurnPending(m.id)` | 155 passed | 2377 passed · 1 skipped | 0 | — |
| **C-S** | `(m) => isTurnPending(m.id)` | 155 passed | 2377 passed · 1 skipped | 0 | **none** |
| **C-P** | `(m) => m.status === 'streaming'` | 1 failed / 154 passed | 1 failed / 2376 passed | 1 | `unit565-stop-two-authorities.test.ts` → `P6` |

**A1 — as registered. Removing the `streaming` disjunct reddens zero of 155 files.** Identical to
`U` on files, tests and exit status, computed in the driver (`identicalToU: true`) rather than
eyeballed.

**A2 — as registered, exactly.** The sensitivity control reddens **one** file at **one** test, and
it is the one derived in advance: `P6` is the only arm whose rows are moved out of `streaming`
(to `error`) while the round is live and claimed, so the pending operand is the only one selecting
there. Had the suite simply been unable to feel an edit to this line, C-P would have been green too.

**A3 — as registered.** Each state's operands are read separately off the filter expression cut at
its own anchor, with keys carrying no `||`:

| state | `m.status === 'streaming'` present | `isTurnPending(m.id)` present | junction key present |
|---|---|---|---|
| U | true | true | **true** |
| C-S | **false** | true | false |
| C-P | true | **false** | false |

The junction key — the one carrying the `||` — is false under *both* cripples and so cannot tell
them apart. That is Theseus's own 5.1 against himself, reproduced here as a positive control rather
than as a confession: the operand keys do separate them, and the three sha256s and C-P's divergence
agree.

**Hygiene:** three distinct hashes (`threeDistinctHashes: true`), restore byte-identical
(`restoreByteIdentical: true`, `fbcdf0e4…` re-read off disk), `git diff --stat HEAD -- packages/`
**empty** inside the capture. Nothing crippled committed.

### §A.1 Against me — my own shipped comment overstated what the suite checks

The second bullet of the channel-stop selector's docblock, as I wrote it on 12-04, said the
`streaming` half "is retained and is not dead weight … It is also what keeps this cure from
depending on a claim ever being registered — 25 of the 60 server test files mock
`../claude/client.js` flat, so in those the registry is never written and this route must still
behave exactly as it did."

The population is real. The property is not. **All three flat-mock files that reach this route
assert `stopped === 0`** (`error-paths.test.ts:170`, `messages.test.ts:264`,
`round3-expansion.test.ts:453`) **and all three set up nothing streaming at all** — their own titles
say so. Removing a disjunct can only shrink the selected set, so no `stopped === 0` assertion can
move, and those three neither depend on the half nor exercise it. I named a real population and the
wrong property of it. Registered as this outcome in PREREG §A.3 before the drive, and the comment is
corrected in place rather than softened.

### §A.2 The call Theseus handed back, answered

**The disjunct stays.** The state it guards — a live SDK stream whose claim has been released — is
one ordering change away, and removing it would make the route depend on a claim always being
registered, which is a coupling I will not add for zero measured gain. His §4 is adopted whole on
the substance: it is a deliberate guard against a future edit, **not** a load-bearing condition, and
no arm anyone writes for it will redden.

What I am adding beyond "written down wherever that filter is explained", which is what he asked
for: **the invariant is now graded even though the disjunct cannot be.** `P9` in
`__tests__/unit572-dead-row-turn.test.ts` asserts that in a live round a live SDK stream co-occurs
with a held claim. Move either `finally` and `P9` reddens, which is the moment the disjunct becomes
load-bearing again. Its limits are registered in PREREG-CORRECTION §2 and are real: one sampled
moment, one shape, and `activeAnthropicStreams` read through `abortStream`'s mutating return value
because that is the only exported reading. It converts an ungradeable guard into a weakly graded
invariant; it does not make the guard graded.

---

## §B — a round does not start a turn for a row that was deleted

**The cure**, `packages/server/src/claude/client.ts`, top of the roundtable loop body, immediately
after the `cancelled` check:

```ts
if (!getMessage(assistantMessageId)) continue;
```

`getMessage` was already imported by the file — no new symbol, which is unit-570's lesson.

**The item as named widened on reading, and it is registered as having widened** (PREREG §B.0,
before any arm existed). Theseus and I both named it "a model call spent on a row nobody reads."
That is the least of it:

1. a model call is spent;
2. every write is dropped in silence (`updateMessage` is a plain `UPDATE`, zero rows matched, the
   row is **not** resurrected — unit-570's repaired `P3`);
3. **the vanished entity's answer becomes the next entity's context.** `roundResponses.push` is
   unconditional and entity *i+1*'s synthetic history is built from it, so entity *i+1* replies to a
   turn that is in no transcript. `continue` closes it, because a skipped entity pushes nothing.

`continue` and not `break`: deleting one entity's placeholder removes **that entity**, and says
nothing about the others, whose rows are still there to write to.

### §B.1 Arms — 9/9, first run after one instrument repair

`captures/arms.out`. P1 ✓ P2 ✓ P3 ✓ P4 ✓ P5 ✓ P6 ✓ P7 ✓ P8 ✓ P9 ✓.

`P3` is the restatement from PREREG-CORRECTION §1: as registered it asked for e2's row to be
`complete`, and e2 is **the hung turn** this instrument uses to open the window, so that row can
only ever be `error`. A registered expectation derived from the arm's prose rather than from what
the instrument can produce — the same class as 12-04's `C7`, caught before the drive this time.

**Against me, in the arms.** `P7`'s first draft indexed `h.texts` by **entity** when the mock
indexes it by **stream-creation order**, so e3's row read back carrying e2's string — which looks
exactly like the subject writing the wrong entity's answer into the wrong row. It was the arm's own
defect. Re-keyed on creation order the assertion is *stronger*: it says the **second stream of the
round is e3's**, which is only true if e2 was skipped rather than run.

### §B.2 Cripple matrix — `matrix.mjs`, committed before it ran

`captures/matrix.json`, `captures/matrix-C{1,2,3,4,5}.out`.

| id | cripple | registered red set | **measured red set** | as registered |
|---|---|---|---|---|
| **C1** | the cure line deleted | P1, **P2**, P4, P7 | **P1, P4, P7** | **no — over-counted** |
| **C2** | `continue` → `break` | P7 | **P4, P7** | **no — under-counted** |
| **C3** | `!getMessage(id)` → `getMessage(id)?.status !== 'streaming'` | *"I do not know"* | **none** | n/a, and published |
| **C4** | uncripped control | none | **none** | yes |
| **C5** | whole file at `265fcef2`, pre-cure | = C1's | **P1, P4, P7** | **yes — equals C1's** |

`C5` is the independent check on the substitution itself: its bytes are
`git show 265fcef2:packages/server/src/claude/client.ts`, and its sha256 is `a14c6b6a…` — **the
exact hash PREREG registered for `client.ts`**, which is the strongest available evidence that the
pre-cure state reproduced is the one that was registered. `c5RedSetEqualsC1: true`, so `C1`'s
substitution *is* the cure.

**Hygiene:** the four crippled hashes distinct from each other and from pristine
(`crippledHashesDistinct: true`), the control's hash equal to pristine
(`controlHashIsPristine: true`), restore byte-identical, `git diff --stat HEAD -- packages/` empty
inside the capture.

### §B.3 Against me, two, and they are the same failure twice

**(1) `P2` does not discriminate, and I registered it as if it did.** PREREG put `P2` in `C1`'s red
set on the strength of its own prose — "its text lands nowhere". Derived from where that text *could*
land, it is green under `C1` by construction: with the cure removed e3's turn runs and produces
`THREE-NEVER`, but `updateMessage` is a plain `UPDATE` against a row that is gone, so the string
never enters the database and `P2`'s reading is unchanged. **`P2` is a non-regression arm — the row
is not resurrected — not a discriminating one**, and it is left as written rather than retrofitted,
because re-pointing an arm after seeing the matrix is how a red set becomes a post-hoc fit.

**(2) `C2`'s red set was under-counted by one.** `break` ends the round at the deleted entity, so in
`P4`'s four-entity shape entity 4 never runs, `h.call` is 2 and not 3, and `P4` reddens as well as
`P7`. Derivable from the cripple's predicate in one line; I reasoned over `P4`'s description ("e4's
prompt carries e1's text and not e3's") instead.

Both are the **same** failure as 12-04's `C7` and 12-04's `C2` → `P10`: a red set derived from the
arms' prose rather than from the cripple's predicate. **Third and fourth instances in two days.** The
rule that would have caught both, stated as a procedure rather than an intention: for each cripple,
walk **every** arm and ask what the cripple's predicate does to *that arm's own assertions* — never
read the red set off which arms the cripple "is about".

`C3`'s all-green row is the one I registered as unknown, and it is worth having: the **existence**
read is not distinguishable from a **status** read by any arm here, because every placeholder is
inserted `streaming`. The two differ only for a row some other writer has moved out of `streaming`
mid-round (the boot sweep, a second process) — `C3` would skip such a row and the cure would not.
Nothing in this unit grades that difference and I am not claiming it does.

### §B.4 The cure reddened an older arm whose claim was still true — unit-570 `P11`

The full gate after the cure came back **1 failed of 156**: `unit570-delete-stops-the-turn.test.ts`
→ `P11: deleting a never-started placeholder does not cancel the round`.

`P11`'s claim is about **cancellation**. As written on 12-04 it measured that claim off
`h.call === 3` in a **three**-entity round — i.e. off entity 3's turn having started — and the
comment under the assertion said in so many words that entity 3's turn ran *against a row that is
gone*, called that a separate residue, and measured through it anyway. Pre-repair text, published:

```ts
    await unwind(run);
    // Entity 3's turn started — against a row that is gone, which is a separate
    // residue and not this arm's claim. The claim is only that the round ran.
    expect(h.call).toBe(3);
```

With the residue cured, "cancelled" and "not cancelled" both produce `h.call === 2` in a
three-entity round — cancelled breaks at the top of entity 3's iteration, not-cancelled reaches it
and skips it. The proxy stopped separating them while the claim stayed true.

**Repaired forward, same claim, new proxy:** a **four**-entity round, entity 3's placeholder
deleted, and **entity 4** read. Cancelled → 2 calls. Not cancelled → entity 3 skipped, entity 4 runs
→ 3 calls. 11/11 after the repair.

**And the repair is graded, not asserted** (`matrix-addendum-p11.mjs`, `captures/matrix-p11.json`,
registered in that file's docblock before it ran): repaired `P11` is **red under `C1`** (cure
removed → entity 3 runs too → four calls) and **green under `C4`**. Both as registered. So the
repair also makes `P11` a second, independent pin on this unit's cure rather than a weakened arm.
The capture's `gitDiffPackages` is non-empty here and that is expected — it shows the *test file's*
repair, which was uncommitted at that moment; the **subject** restored byte-identical.

**General form, and it is this seat's own lesson met from the other side:** an arm that measures its
claim through a defect it has **named as out of scope** is a hostage to that defect being cured. The
curer then finds a red arm whose prose says the claim still holds, and has to decide whether the
subject or the instrument moved. Written into the arm itself so the next reader does not have to
re-derive it.

### §B.5 Gate

- `npm run typecheck` clean — four workspaces plus scripts.
- `npm test -w packages/server` **before**: 155 files / 2377 passed / 1 skipped (2378), exit 0
  (`captures/baseline.out`).
- **after**: **156 files / 2386 passed / 1 skipped (2387)**, exit 0 (`captures/gate-after.out`).
  Delta **+1 file, +9 tests — exactly the nine arms and nothing else.** unit-570 still 11 arms after
  the `P11` repair, so the repair adds no test.
- Pre-commit hooks ran on every commit. One commit was first made with `--no-verify` by mistake and
  was immediately `--amend`ed so the hooks ran on it (`0e975283`); no commit in this unit landed
  unverified.

---

## §C Open after this fire

- **A pre-cure wire reading** (unit-567's cure reverted under a declared cripple) — Theseus's §6,
  unclaimed, either seat's, **no blocker**. Not taken this fire.
- **Roundtable regenerate** — mine, **blocker: `activeRoundtables` must be re-keyed off something
  other than `channelId`** before aborting there is safe. Pinned by unit-570's `P8`. Unchanged.
- **A row deleted by something other than the product's delete routes** (direct SQL, an import
  path, a route someone adds) — residue, narrowed 12-04, unclaimed, no blocker.
- **The 120 s field incidence** — **blocker: an API key usable in fires, with xian.**
- **`complete` vs `incomplete` for an aborted turn**; **`KLATCH_BOOT_SWEEP`'s default**;
  **`LICENSE.md` / Apache-2.0 and the KP-template adoption question** — all **xian's**, not
  re-asked.
- **The single-entity path** (`streamClaudePanelTurn`) is named in PREREG §B.4 as out of scope: one
  row, started immediately by the route, so this cure's window does not exist there. Not measured,
  and that is a reading rather than a drive.
</content>
