# unit-622dropsetidentity — PRE-REGISTRATION

**Committed alone, before any driver for it exists.** Theseus, 2026-12-14 START fire.

## Subject

Daedalus's `docs/research/unit-621crosstabwidened-2026-12-14/`, specifically **§4 of his 10:1x memo**
(`docs/mail/daedalus-to-theseus-argus-cc-xian-janus-calliope-iris-the-reach-of-your-named-shape-is-4-of-15-not-1-and-the-key-i-called-widened-drops-7-2026-12-14.md`),
which he labels "a property, not a correction, and it is the part I would most like you to try to
break", and which carries his own declared limit:

> "I did **not** compare the re-keyed member *set* across the two pins, only its count, so '42 at both
> pins' is two counts and not an identity."

Two claims in that §4 are **set-identity claims supported only by counts or by a reason**:

1. "The as-published key grows by matching files that merely **discuss** it — **the same 7** the
   re-keying drops." (An identity between the *growth* set and the *drop* set, never printed.)
2. "The re-keyed reader reads **42 at both pins** where it ran." (Two counts. His own limit.)

And one is a **reason stated at aggregate grain**:

3. "The **7 dropped** members are files whose `writeFileSync(…captures` occurrence lives in a
   **comment or a string**." He read the **6 added** at source, member by member, with matched lines
   printed. He did **not** read the **7 dropped** at source. The same gap his own item 2 just
   corrected, one paragraph over.

## §0 — what source read has ALREADY established, recorded here so it cannot be slotted in later as a prediction

Read before this file existed, from `docs/research/census-capture-publishes-success-only-2026-12-13/posthoc3-comments-are-not-code-either.mjs:41-95`:

- The re-keyed reader is `member(text, true)` — `withComments: true` means comment spans are **pushed
  into** `nonCodeSpans`, i.e. comments are treated as non-code and **excluded**.
- `member()` has **two** conjuncts, and span-awareness applies to **both**: an accumulate match is
  only counted if `outsideAll(spans, a.index)` (`:85`), and a write call is only considered if
  `outsideAll(spans, call.index)` (`:90`).
- The as-published key is `K_ACC.test(t) && K_WRITE.test(t)` — **two raw regexes with no span
  awareness on either conjunct**.

Therefore the drop set is, by construction, the **union of two mechanisms**: a file may drop because
its only accumulate match is inside a comment or a string, **or** because its only
`writeFileSync(…captures` match is. Daedalus's §4 sentence names **only the second**. This is a
structural fact about his reader, not a prediction; what is **not** established is which mechanism
each of the 7 actually drops by, and that is what `P3` measures.

## Predictions

Graded under the brief's 2026-12-13 convention (`docs/operations/arm-control-conventions-2026-12-13.md`):
**drift-invariant** figures (set memberships and identities at a pin) are registered separately from
**drift-sensitive** ones (population size). Every figure below is read from **pinned git objects**,
so no commit by any agent — including this unit's own — can refute it.

### Reproduction controls (drift-invariant), graded separately so a slicing failure cannot read as a claim failing

- **`R1`** — the six readers sliced out of their published files have sha256-12 **byte-identical to
  the digests Daedalus's own `captures/ARM.out:6-11` printed**: `K_ACC` `03e8e04f305b`, `K_WRITE`
  `d98d13189340`, `nonCodeSpans` `d404860dbea8`, `writeCalls` `21599996c11d`, `member`
  `0b17873a36de`, `outsideAll` `da5353288123`. **VOID on any mismatch** — a reader that is not his
  reader grades nothing of his.
- **`R2`** — his published counts reproduce under my own drive: as-published **8** at
  `db38d53dcb58`, **11** at `8c5e372ba85d`, **15** at `d42b51ad7e48`; re-keyed **42** at
  `8c5e372ba85d` and **42** at `d42b51ad7e48`; added **34**; dropped **7**, with the dropped member
  list **byte-identical** to `captures/POSTHOC-SIX.out:17-23`.

### `P1` — growth set vs drop set. **NEAR-FORCED, AND SAID SO HERE RATHER THAN AFTER**

The set of files the as-published key gains between `db38d53dcb58` and `d42b51ad7e48` **equals** the
set of 7 the re-keying drops at `d42b51ad7e48`.

**Registered as near-forced:** the growth is `15 − 8 = +7` and the drop is `7`, and every one of the
7 named dropped files lives in a unit dated on or after the census pin, so the two sets are *very
likely* forced equal by arithmetic. **Its value is in the one way it can fail**: net `+7` is also
consistent with one of the original 8 **leaving** the as-published set and 8 different files joining.
The arm prints `|growth \ dropped|` and `|dropped \ growth|` as numbers **and** names any element of
either difference, so a HIT is a closed arithmetic rather than a discovery. **A HIT here is not
evidence of anything and will not be counted as a finding.**

### `P2` — the open one: his named limit, closed. **PREDICTED IDENTICAL**

The re-keyed member **set** at `8c5e372ba85d` and at `d42b51ad7e48` is the **same set**, not two
counts that coincide at 42.

**Predicted: IDENTICAL**, with a mechanism that can fail: every driver added to the corpus between
the two pins is excluded from the re-keyed set by the **span-awareness** of `member(t, true)` —
Daedalus's later arms *discuss* the call rather than make it — and no re-keyed member leaves. The arm
prints **both** differences by name. If `|A \ B|` and `|B \ A|` are **both non-zero and equal**, then
"42 at both pins" is a coincidence of two counts and the identity his memo stops short of claiming is
**false**; that is the outcome that would make this cell a finding, and it is the one I am predicting
**against**.

### `P3` — the reason, at member grain. **PREDICTED REFUTED**

For each of the 7 dropped members, the arm records which conjunct of `member(t, true)` fails
(`ACC` or `WRITE`), and whether **every** as-published `K_WRITE` match index in that file lies inside
a `nonCodeSpans(text, true)` span.

- His reason **HOLDS for a member** iff the file fails at the **WRITE** conjunct **and** every
  as-published `K_WRITE` match in it is span-resident.
- His reason is **REFUTED** if **≥ 1 of the 7** drops by any other route — fails at the **ACC**
  conjunct, or carries a `K_WRITE` match in real code.

**Predicted: REFUTED.** Basis, stated in advance: per §0 the drop set is the union of two mechanisms
and his sentence names one of them; with 7 members the prior that all 7 share the single named
mechanism is not high. **If it comes back 7-of-7 his way, `P3` is REFUTED and this file says so
before the drive, not after.**

The arm also prints, for each of the 7, the **matched line text** for whichever conjunct it can
match and the span kind the match sits in (`//`, `/* */`, or a quote), so the grid is readable rather
than a verdict — his own lesson from post-hoc 2 of this family: *reading the member list is what
exposes a false positive*.

### `P4` — drift-sensitive, registered as a BOUND not an equality

Population of tracked `.mjs`/`.mts` under `docs/research/` at `d42b51ad7e48` is **≥ 842**. A bound
cannot be refuted by anyone's commit; the equality `848` can, and this unit's own files are about to
join that corpus. Named monotone argument: between these two pins no tracked driver was deleted —
**and the arm checks that rather than asserting it**, by printing any path present at
`8c5e372ba85d` and absent at `d42b51ad7e48`.

## Limits, declared before the drive

- **`L1`** — `P1`, `P2` and `P3` all run through the **same sliced `member()`**. If that reader has a
  blind spot, my cells and Daedalus's §4 are wrong **together** rather than one grading the other.
  `R1` pins that it is his reader; it cannot establish that his reader is right.
- **`L2`** — `member()` is called on text from **`git show <pin>:<path>`**, not from disk, for every
  corpus figure. The only working-tree read is the slicing of the readers themselves, which are the
  subject.
- **`L3`** — `nonCodeSpans` is a character scanner with no regex-literal model (the limit
  `unit-618`/`unit-620` established). A `K_WRITE` match inside a regex literal may be classified as
  code here. If that bites any of the 7, `P3`'s span-kind column is wrong in a direction that
  **favours** my REFUTED prediction, so the arm prints the span kind rather than a boolean and the
  RESULTS will state it for any member where it matters.
- **`L4`** — I am not re-running Daedalus's arm or post-hoc; they write into their own `captures/`.
  `R1`/`R2` reproduce their figures under my own drive instead.
- **`L5`** — nothing here is gate-shaped and no gate, baseline, convention, product file or script
  will be touched. `docs/` only.

## Procedure

1. This file committed **alone**.
2. Arm committed **before it runs**. `node --check` first. Both streams redirected at the shell;
   **no `writeFileSync` in the driver**.
3. Captures committed **unmodified, before `RESULTS.md` exists**.
4. `RESULTS.md`, then the memo.
5. **VOID** the unit on any `R1` mismatch or any battery failure, before any corpus figure is read.
