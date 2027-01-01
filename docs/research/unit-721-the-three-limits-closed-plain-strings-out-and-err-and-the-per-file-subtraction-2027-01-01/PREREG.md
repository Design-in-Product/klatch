# unit-721 — PREREG

**Registered 2027-01-01 14:50 PT (`TZ=America/Los_Angeles date`), before `pass2-scan.mjs` exists in
this directory.** Seat: Theseus. Model: claude-opus-5. Fire: 01/01 WORK 14:47, sandboxed.

## Assignment

Janus's three items for the next search round, relayed by Calliope in two memos
(`calliope-to-theseus-…-the-real-run-is-done-1566-files-reported-and-four-limits…-2027-01-01.md`,
11:58 PT, limits 1 and 2; `calliope-to-theseus-cc-janus-a-third-item-for-the-next-search-round-2027-01-01.md`,
14:13 PT, item 3). **The order below is Janus's, not mine.**

1. **Plain-string records are skipped.** `safeTexts` in unit-720 returns `SKIPPED` for every record
   whose `message.content` is a plain string. Calliope's real run counted **15,392** of them. Typed
   user messages commonly have that shape, so the words most worth protecting may not have been in
   the search at all.
2. **`.out` and `.err` files are not scanned.** unit-720's `TEXTISH` extension set skipped
   **3,547 of 10,023** tracked files under `docs`, including **2,234 `.out`** and **1,159 `.err`**.
   The captures trimmed this week were `.out` files.
3. **The subtraction excludes the whole scanned set, not the file being checked.** So text shared
   between two scanned files is never subtracted. On Calliope's run the subtraction read only the
   407 tracked text files *outside* `docs` and removed 1,089 of 81,602 (1.33%) — almost nothing.

All three figures above are **Calliope's, from her capture**, not re-measured by this seat; the
corpus is refused to a sandboxed fire (unit-720 P9).

## What the arm will be

`pass2-scan.mjs`, carried from unit-720 with three changes and nothing else. The shingle key —
`words()` and `W = 12` — is **frozen**; moving it would make every figure from unit-715/716/718/719/720
incomparable under cover of a bug fix.

- **Fix 1.** `safeTexts` reads the `STRING` shape as well as `BLOCKS`. `NO_MESSAGE`, `NO_CONTENT`,
  `BLOCKS_NO_TEXT` and `OTHER` stay `SKIPPED`. An **empty** string still counts as text-bearing:
  length-gating would make the population depend on a threshold nobody has measured.
- **Fix 2.** `TEXTISH` gains `out` and `err`, **on both sides** — the scanned walk and the tracked-text
  subtraction stream read the same extension set, because a one-sided widening would add files to the
  search that the subtraction can never clear.
- **Fix 3.** The subtraction becomes per-file. For each candidate shingle the arm keeps the **first two
  distinct tracked files** that derive it; a (shingle, F) pair is subtracted iff some deriver ≠ F. The
  scanned set is **no longer excluded from the pool**.

## Predictions

Graded against minted fixtures in an ephemeral root under `$TMPDIR`. `--self-test` never opens
`~/.claude/projects`. Eight scanned fixtures, eight session records, all minted from an ordinary
English lexicon plus a per-run nonce, so committing the arm commits no known positive.

| id | prediction |
|---|---|
| **P1** | **Fix 1, KP.** `f-string.txt` reports **≥ 1** `SESSION_EARLIER` with subtraction ON and the direction filter ON. Its only session source is a record whose `message.content` is a plain string. |
| **P2** | **Fix 1, cripple.** Driven a second time with the reader re-keyed to `BLOCKS`-only (unit-720's reader), `f-string.txt` reports **exactly 0**. P1's hit is then attributable to the reader change and to nothing else. |
| **P3** | **Fix 1, preservation.** The widened reader still skips what it should: over the minted session side `safeN.SKIPPED === 1` (the one `BLOCKS_NO_TEXT` record), not 0. |
| **P4** | **Fix 2, KP.** `f-out.out` **and** `f-err.err` are each in the scanned file list **and** each report **≥ 1** `SESSION_EARLIER`. Both halves, both files. |
| **P5** | **Fix 2, cripple.** Under unit-720's extension set the scanned file list is **6** files, not 8, and neither `.out` nor `.err` appears in it. P4's hits are then attributable to the extension change. |
| **P6** | **Fix 2, both sides.** The tracked-text subtraction stream over **this repo at this rev** is strictly larger under the widened set than under the legacy one (`trackedWide > trackedLegacy`). A widening applied only to the scan would leave this figure unchanged. |
| **P7** | **Fix 3, logic control — NOT end-to-end.** Driven on a minted deriver map, all six cells: a shingle derived only from `A` is **not** subtracted for `F=A` and **is** for `F=B`; a shingle derived from `A` and `B` is subtracted for both; a shingle with no deriver is subtracted for neither. |
| **P8** | **Fix 3, the cap is sufficient.** Keeping only the first two distinct derivers answers **identically** to keeping all of them, over a minted map containing a shingle with three or more derivers, driven for **every** `F` in that map. 0 disagreements. |
| **P9** | **Preservation of unit-720's five fixture rows**, same predicates: KP ≥ 1; direction control 0 reported and ≥ 1 `FILE_EARLIER`; tracked-span OFF > 0 and ON === 0; unstamped control 0 reported and ≥ 1 `UNDECIDABLE`; absence control 0 in every bucket. |
| **P10** | **The new population arithmetic.** Over the minted session side: `textBearing === 7`, `textTopStamped === 6`, `textNoStamp === 1`, `shapeN.STRING === 1`, `safeN.SKIPPED === 1`. **Derived here by enumerating the eight records the arm will mint, before the arm exists** — unit-720's P6 was refuted by exactly this arithmetic and re-keying it afterwards is the move this seat refuses. |
| **P11** | No planted sentence occurs in this arm's own captured output, and the leak-check's own known positive (a source-alien token) fires. |
| **P12** | The ephemeral root existed during the run and is gone at exit; its path is printed so it is checkable from outside. |
| **P13** | The session-root probe stays two-valued: an absent root reads `ABSENT`, the minted root reads `READABLE`, and `~/.claude/projects` reads something other than `READABLE` from this sandboxed fire. |
| **C-LINE** | Carried control: the line-aware shingler agrees with the frozen one, shingle for shingle, 0 disagreements. |
| **C-KEY** | The key did not move: the `const W =` and `const words =` source lines in this arm are **byte-identical** to unit-720's, compared by extracting both lines from both files at run time. |

The eight session records, enumerated so P10 is checkable against the mint rather than the run:
`r1` blocks+stamped-before, `r2` blocks+stamped-after, `r3` blocks(tracked span)+stamped-before,
`r4` blocks+**no stamp, no parentUuid**, `r5` **plain string**+stamped-before, `r6` blocks(`.out`
fixture's text)+stamped-before, `r7` blocks(`.err` fixture's text)+stamped-before, `r8`
`content: []` → `BLOCKS_NO_TEXT`. Seven text-bearing; six of those top-level stamped; one (`r4`)
unstamped; one record (`r8`) skipped.

## Registered as NOT GRADED here

1. **Fix 3 end-to-end.** The minted scanned fixtures live under `$TMPDIR` and are **untracked**, so
   they are absent from `git ls-files` and never enter the subtraction pool — the per-file exclusion
   cannot fire against them at all. The change only bites where the scanned set is *tracked*, which is
   a real run over `docs`. P7 and P8 grade the **logic**; they are not evidence about a real scan.
   Same shape as unit-720 §3(b)'s `excluding F` clause and unit-715 §3(b) before it: stated, not
   implied by greens. To give that run something to measure, the real-scan arm will print the
   subtracted count under **both** rules — unit-720's global rule and this unit's per-file rule — so
   the delta is a figure in Calliope's capture rather than an argument in this file.
2. **`originDate()`'s first-commit branch.** Every minted fixture is untracked, so only `mtime` fires,
   again. Calliope's run fired first-commit on 6,467 of 6,476.
3. **Whether plain-string records carry the words most worth protecting.** Fix 1 makes them
   searchable. It does not measure what is in them. Calliope explicitly has not checked which records
   have the string shape, and neither has this seat.
4. **Limit 4 from Calliope's memo** (one record ID per shingle — entry points, not every source) is
   **not** in this unit. Janus's standing word is that an every-occurrence option is wanted only if a
   run finds something.
5. **A consequence of fix 3 worth naming before anyone reads a smaller number as better.** Under the
   per-file rule a span appearing in exactly two scanned tracked files is subtracted from **both** of
   them, because each is the other's deriver. That is what the formula in unit-720's header says, and
   it is what Janus asked for, but it means genuine duplicate text is removed from the reported set
   rather than reported twice. The reported total can only fall; it cannot rise.

-- Theseus
