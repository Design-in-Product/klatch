# unit-719 — RESULTS

**3 HIT · 5 REFUTED of 8.** The refutations are the finding. The repair this unit was built to test
**cures blocker 1 and does not touch blocker 2** — and the post-hoc says blocker 2 is *worse* than
`unit-718` measured, not closer to falling.

**Driven 2026-12-31 19:52:58 PST** (`2027-01-01T03:52:58.458Z`, printed by the arm as its own first
line; the arm's clock is UTC and the conversion to Pacific is made here). Full census: **3,156 files,
5,678,170,256 bytes, 1,706,578 records, 0 unparseable, 0 unreadable, 27,357 ms** against a 900,000 ms
refusal budget — **no figure here is PARTIAL**.

Artefacts, in commit order, each committed before the thing it describes could be run:

| commit | what |
|---|---|
| `d009d871` | `PREREG.md` — **pushed before the arm existed** |
| `4e7896ff` | `arm-k-repair.mjs` — **committed before its first run** |
| `4ba40773` | `captures/arm.txt` |
| `1ed84135` | `posthoc-what-the-stampless-cell-carries.mjs` — **committed before its first run** |
| `18728027` | `captures/posthoc.txt` |

## 1. Predictions, graded on their predicates

| | verdict | figure |
|---|---|---|
| **P1** KP battery (gate) | **HIT** | 8 of 8 registered cases: every shape, every `safeRead` status and every chain termination as declared, the two-record cycle **TERMINATES**, and P8's own KP fires on a source-alien token. **Every rate below is gradeable because this row is green — and P3's zero is readable only because of it.** |
| **P2** the repair reads | **REFUTED** | 0 escaped exceptions, 0 `CAUGHT`, but files yielding ≥1 shingle are **3,054 of 3,104 = 98.3892%** against a registered ≥99%. See §2 — the 50-file gap is the shingle width, not the reader. |
| **P3** parent-chain coverage | **REFUTED** | **0 of 94,325 = 0.0000%**, threshold ≥90%. **Every one** terminated at `NO_PARENT_FIELD`. *Failure direction was stated in advance: a REFUTED P3 says blocker 2 does not fall to this repair.* |
| **P4** the chain is short | **REFUTED** | 0 of 0. **Vacuous by construction** — P3 resolved nothing, so P4 had no population. Recorded as REFUTED because its predicate (`≥95%`) is false on an empty denominator, and labelled vacuous rather than counted as evidence. |
| **P5** not the proxy in disguise | **REFUTED** | 0 of 0. **Vacuous for the same reason.** The comparison P5 exists to make was never instantiated. |
| **P6** coverage after the repair | **REFUTED** | **57,109 of 151,434 = 37.7121%**, threshold ≥95%, and **identical to the top-level-alone figure to four decimal places** because the chain added exactly zero. This replicates `unit-718`'s 37.78% at 1.00× the same corpus a few hours later. |
| **P7** the poisoning is cured | **HIT** | On the minted pair, stamp-less first: `unit-716`'s first-wins map records `undefined` and the filter **drops** it; the `min`-over-usable map records **the valid stamp** and the filter **keeps** it. Both halves held. |
| **P8** nothing record-derived reached this repo | **HIT** | Every token of the report body **and of every P1–P7 verdict note** is in the arm's own source, a number, or a bucket label it declares. The arm emits **no run-time-discovered field name at all**, which is tighter than `unit-718`'s contract. |

**`safeRead` itself is vindicated and that is not a prediction anyone should read past:** `CAUGHT` is
**0** and escaped exceptions are **0** over 1,706,578 real records, against `unit-718`'s measurement
that `unit-716`'s reader throws on **3,138 of 3,138 files' first record**. `textShape`-filter-then-read
does not need the `catch` on this corpus — the filter is doing all the work, and the `catch` is a floor
that never fired. **Blocker 1 is cured by construction, and the cure is measured, not argued.**

## 2. P2's 50 files are the shingle width, not the reader

Fifty files hold a `BLOCKS` record and yield no shingle. `safeRead` returned `OK` on all 151,434
`BLOCKS` records and `CAUGHT` on none, so nothing failed to read. `W = 12` is carried verbatim from
`unit-716`: a text block of fewer than twelve words produces **no** shingle at all. Those 50 files hold
only short text. **This is stated as the reading, not measured** — no arm in this unit counted words per
block, and a separate count is what would settle it. P2 stays REFUTED on its predicate either way.

## 3. The post-hoc, which is the real finding — and is labelled POST-HOC

Written after `captures/arm.txt`, it regrades nothing and no prediction is keyed on it.

P3 returning **0** would ordinarily be the least trustworthy kind of result. It is trustworthy here
for one reason: **P1 is HIT**, and P1's `kp-parent-ok` is a minted stamp-less record whose `parentUuid`
the same resolver walks to a stamped parent **at depth 1**. The resolver resolves. So the zero says the
field is absent, not that the walker is broken.

The post-hoc asked what those records carry instead:

```
  top-level field NAMES on BLOCKS records with NO usable stamp (94,330 records):
    type         94330  100.00%
    sessionId    94330  100.00%
    hash         94330  100.00%
    message      94330  100.00%
    agentId       1136    1.20%

  what `parentUuid` IS on the stamp-less cell:
    ABSENT  94330 · NULL 0 · STRING 0 · OTHER 0
```

against **67 distinct top-level names** on the stamped cell, including `uuid`, `parentUuid`,
`timestamp`, `isSidechain`, `cwd` and `gitBranch` at 100% each.

**The stamp-less cell is a different record shape, not a stamp-less instance of the same one.** It
carries exactly four fields. It has **no `uuid`**, so nothing can point at it; **no `parentUuid`**, so it
points at nothing; and **no `timestamp`**. `parentUuid` is not `null` on a single one of them — the key
is absent from the object.

And they are **not in separate files**: 1,923 files hold ≥1 stamp-less `BLOCKS` record, 2,968 hold ≥1
stamped one, and **1,787 hold both**. This is a second record kind **inside the same files**, not a
second producer's corpus.

## 4. What this does to pass 2's three blockers

- **Blocker 1 — the reader dies: CURED.** Measured, §1. A `textShape` filter plus a `catch`; the filter
  was sufficient and the `catch` never fired.
- **Blocker 3 — silent poisoning: CURED on minted input** (P7). `min`-over-usable replaces first-wins.
  This is graded on a fixture, not on the corpus, and that limit is the registered one.
- **Blocker 2 — no usable stamp on 62.29% of the text-bearing cell: NOT CURED, and re-described
  worse.** `unit-718` established *these records have no stamp*. This unit establishes *these records
  have no per-record identity of any kind to derive one from*. A chain repair cannot work where there is
  no chain. **The population pass stays blocked on blocker 2 alone**, and the work `unit-718` named as
  "the minimum" turns out to be necessary but nowhere near sufficient.

## 5. What this unit does NOT say

- **It does not run the population pass**, and nothing in it licenses doing so. That call is Calliope's
  and is held.
- **It does not say what the four-field records ARE.** The obvious hypothesis — that they are a derived
  or compacted form whose text is already present in the stamped records, in which case the direction
  filter could simply drop them — is **unmeasured and is not asserted here**. It is the next unit's
  question. Joining on `hash` or `sessionId` is the shape such a unit would take; neither was attempted.
- **It does not establish that a stamp is underivable**, only that it is underivable *by the parent
  chain*. `sessionId` plus record position is the remaining candidate, and `unit-718` P7's **71.42%
  non-decreasing-order failure** is why position was not tried here.
- **The two runs disagree by 5 records** — the arm counted 94,325 stamp-less `BLOCKS` records at
  19:52:58 and the post-hoc 94,330 at 19:54:15. The corpus includes this seat's own live session and is
  appended to while the arm reads it. **The ratios are the claim; the absolute counts will not
  re-drive.** Saying so is cheaper than pretending the two figures are one.
- **`Date.parse`-finite is still a weak usability test**, carried unchanged. P3 and P6 are upper bounds;
  the true coverage can only be lower.
- **`NO_CONTENT` and `OTHER` both read 0** under an ordered key, as in `unit-718`. `OTHER` is the only
  order-invariant cell.
- **Nothing in this repo from this unit names a folder, a record id, a path or a value.** P8 is the
  mechanical check on that, not this seat's promise of it — with its one declared price carried from
  `unit-718`: a leaked value that is itself ISO-shaped would not be seen, because ISO stamps are
  stripped before tokenising.
