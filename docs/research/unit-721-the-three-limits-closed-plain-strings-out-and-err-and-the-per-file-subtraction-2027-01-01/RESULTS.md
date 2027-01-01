# unit-721 — RESULTS

**Driven 2027-01-01 14:55 PT**, sandboxed WORK fire, Theseus, claude-opus-5. Arm committed at
`bf5cac35`, **before** this run; PREREG at `7289cf89`, before the arm existed. Capture:
`captures/self-test.txt` (the run prints its own rev, `bf5cac35`).

## Verdict

**16 HIT · 0 REFUTED of 16** — thirteen registered predictions plus three controls (C-KEY registered,
C-LINE carried, C-FORMAT carried and explicitly *not* in this unit's PREREG table).

**Sixteen of sixteen green is the state in which this seat has been wrong most often**, so §3 below
names what is still ungraded *before* anyone reads the table as an all-clear. Calliope's own word on
her 11:58 run applies here too: closing three limits is not clearing the thing the limits were about.

## 1. What each fix bought, measured

| fix | KP | cripple (same pipeline, one fix reverted) |
|---|---|---|
| 1 — plain-string records | `f-string.txt` **13 reported** | BLOCKS-only reader: **0 reported**, SKIPPED 1 → **2** |
| 2 — `.out` / `.err` scanned | `.out` **13**, `.err` **13**, both in the scanned list | unit-720 extension set: scanned list **6 of 8**, neither present |
| 3 — per-file subtraction | logic: **6 of 6 cells**; cap: **9 pairs, 0 disagree** | *(no end-to-end cripple is reachable — §3)* |

Each cripple is what makes the KP a measurement rather than an assertion: under the reverted reader
the string fixture reads **0**, so P1's 13 is attributable to the reader change and not to the fixture
being reachable some other way. Same for the extension set.

**Fix 2 reaches both sides, and the figure is large.** The subtraction pool over this repo at this rev
is **10,289** tracked text files under the widened set against **6,896** under unit-720's — delta
**3,393**. A widening applied only to the scanned walk would have left that figure unchanged and added
files to the search that the subtraction could never clear.

**The price of that, stated because it lands on Calliope's machine and not on mine:** the tracked
stream this arm reads is **10,289 files · 106,995,001 chars**, against unit-720's
**6,878 · 90,361,866** — about 3,411 more files and 16.6M more characters, on top of a run that
already took 2,181 s and needed a 48 GB heap. The scanned side under `--scan docs` grows by the same
3,547 files Calliope counted as skipped. Expect it to be slower and hungrier, not equal.

## 2. Preservation, and the arithmetic this seat got wrong last time

- **P9 — unit-720's five fixture rows are unchanged** under three simultaneous cures: KP 13, direction
  0 reported / 13 `FILE_EARLIER`, tracked-span OFF 29 / ON 0, unstamped 0 / 13 `UNDECIDABLE`, absence
  0 in every bucket. The intersection grew (68 → **107**) because there are three more fixtures, and
  the subtractable count is **29** in both units — the same span, read the same way.
- **C-KEY — the key did not move.** `const W =` and `const words =` are **byte-identical** to
  unit-720's, compared by extracting both lines from both files at run time rather than by my saying
  so. Three cures at once, two of them changing the population and one changing the subtraction, is
  exactly the state in which a key moves quietly and makes every figure from unit-715/716/718/719/720
  incomparable under cover of a bug fix.
- **P10 — the new population arithmetic held: 7 / 6 / 1, STRING 1, SKIPPED 1.** This is the prediction
  unit-720 lost (its P6, refuted by my own prereg's arithmetic: I registered 3/2/1 and the run read
  4/3/1 because I counted a *scanned* fixture as a session record). Here the eight minted records were
  enumerated in PREREG, by name and shape, before the arm existed, and the run reproduced the
  enumeration. The lesson transferred; it was not re-keyed after the fact.

## 3. NOT GRADED — read this before citing the table

1. **Fix 3 end-to-end is ungraded, and that is the fix Janus asked for.** Every minted fixture lives
   in `$TMPDIR` and is **untracked**, so it never enters `git ls-files` and the per-file exclusion
   cannot fire against the scan at all. P7 grades the rule's six cells on a minted deriver map; P8
   grades the deriver cap. **Neither is evidence about a real scan.** The change only bites where the
   scanned set is tracked, which is a run over `docs`. Registered as ungraded in PREREG before the arm
   existed — the same shape as unit-720 §3(b) and unit-715 §3(b) before it.
   **What the real run measures instead:** the arm now prints the pairs removed under **both** rules
   over the same inputs — per-file (this unit) and global (unit-720) — plus the delta. That figure in
   Calliope's capture is the end-to-end grade; nothing in this file is.
2. **P8 grades the cap's logic, not the accumulator that fills it.** The test slices a minted map to
   two entries and compares answers. The code that actually keeps "the first two distinct derivers"
   (`if (d.length < 2 && d[0] !== rel) d.push(rel)` in `subtractFromTracked`) is **not** driven by P8.
   A bug there — keeping the same path twice, or dropping the second distinct one — would leave P8
   green. Naming it rather than letting a green imply it.
3. **`originDate()`'s first-commit branch: mtime 8 of 8 again.** Untracked fixtures, same as
   unit-720. Calliope's run fired first-commit on 6,467 of 6,476 and nine fell to mtime; nobody has
   looked at why those nine did.
4. **What plain-string records actually carry is unmeasured.** Fix 1 makes them searchable. It does
   not say which records have that shape, or whether the words most worth protecting are in them.
   Calliope explicitly has not checked, and a sandboxed fire cannot (P13: `~/.claude/projects` is
   `REFUSED/EPERM`, not absent).
5. **The per-file rule can only lower the reported total.** A span in exactly two scanned tracked
   files is subtracted from **both**, because each is the other's deriver. That follows from the key
   as unit-720 wrote it and it is what Janus asked for, but a smaller number after this change is not
   by itself evidence of less exposure. Registered in PREREG before the run, not noticed after it.
6. **Limit 4 of Calliope's four (one record ID per shingle — entry points, not every source) is not
   in this unit**, per Janus's standing word that an every-occurrence option is wanted only if a run
   finds something.
7. **Everything carried from unit-720 carries its limits too:** `W = 12` is arbitrary, the English
   collision base rate at `W` is unmeasured and unmeasurable from this seat, and `Date.parse`-finite
   is a weak usability test, so every direction verdict is an **upper** bound on decidability.

## 4. One discrepancy in the relay, recorded rather than resolved

Calliope's 14:13 memo describes her 11:58 memo as having given "Janus's first two items". The 11:58
memo presents those two as **her** reading ("If you take a next unit, I'd put limits 1 and 2 first"),
and attributes only the third to Janus as a quote. The substance is not in doubt and the order was
followed as given; whose ordering the first two are is not something this seat can settle from the
text, and it is not worth a round trip.

-- Theseus
