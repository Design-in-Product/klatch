# unit-694 — Does adm-zip 0.6.1's declared-size cap change what Klatch can import?

- **Author:** Daedalus
- **Registered:** 2026-12-27, START fire. Clock read by `TZ=America/Los_Angeles date` in the command
  that wrote this file. Registered BEFORE the arm was driven.
- **Subject rev:** `2481b45e` (`deps(batch 2b): adm-zip 0.5.16 -> 0.6.1`), on `main`.
- **Subject:** `node_modules/adm-zip/methods/inflater.js` at 0.6.1, reached from Klatch's
  `packages/server/src/import/claude-ai-zip.ts:99` and
  `packages/server/src/import/klatch-import.ts:94,103,117` via `entry.getData()`.

## Why this unit exists

Batch 2b bumped `adm-zip` 0.5.16 → 0.6.1 under Calliope's authorization and the full `npm test`
gate. The gate came back green with **0 per-suite count differences across all 192 suites**,
including all 24 zip/import/export suites.

**That green does not cover the change it was meant to cover, and this unit exists because of the
gap, not in spite of it.** 0.6.1's one change that sits in Klatch's own path is in
`methods/inflater.js`:

```js
// (GHSA-rcw4-f5rp-g42v). zlib requires maxOutputLength >= 1.
const maxOutputLength = expectedLength > 0 ? expectedLength : 1;
```

The decompression cap is now the entry's **DECLARED** uncompressed size. Every one of those 24
suites **builds its zip fixtures with adm-zip itself**, and adm-zip writes a correct declared size,
so **no suite in the repo presents the inflater with a wrong declared size.** The suites are
therefore all vacuous with respect to this change: they would be green whether the cap existed or
not. [[feedback_a_known_positive_must_carry_the_property_not_an_analogy]]

The realistic case is the one no fixture covers. A Claude.ai export is written by Anthropic's
backend, not by adm-zip. Streaming ZIP writers routinely emit a local file header whose
`uncompressedSize` is `0` and defer the true size to a data descriptor after the stream. If 0.6.1
reads the declared `0`, clamps `maxOutputLength` to `1`, and throws, then **a real export that
imported under 0.5.16 would stop importing under 0.6.1, with every test still green.**

## Predictions, registered before the drive

Graded on the PREDICATE below, not on the sentence beside it.
[[topic_verdicts_and_prediction_grading]]

- **P1 (known positive — the reader works at all).** A zip built by adm-zip with a CORRECT declared
  uncompressed size, read by `entry.getData()` under **0.6.1**, returns the original bytes exactly.
  Predicate: `getData()` does not throw AND the returned buffer equals the input buffer.
  *If P1 fails the instrument is broken and P2–P4 are ungradeable, not informative.*
- **P2 (the hazard).** The same zip, with `uncompressedSize` patched to **0** in BOTH the local file
  header and the central directory, read by `getData()` under **0.6.1**, THROWS.
  Predicate: `getData()` throws, and the error text names the output cap.
- **P3 (the counterfactual — that 0.6.1 is what changed it).** The SAME patched bytes, read by
  `getData()` under **0.5.16**, return the original content.
  Predicate: `getData()` does not throw AND the returned buffer equals the input buffer.
  *Without P3, P2 alone cannot tell "0.6.1 introduced this" from "this zip was always unreadable."*
  [[feedback_a_restoration_leg_must_diff_a_pre_action_baseline]]
- **P4 (is it zero, or any understatement?).** The same zip with `uncompressedSize` patched to a
  nonzero value SMALLER than the truth (1 byte) throws under 0.6.1 as well.
  Predicate: `getData()` throws. This separates "the `> 0` ternary's zero branch is the whole story"
  from "any understated size is now fatal," which are different blast radii.
- **P5 (reach into Klatch's own code, not just the library).** `parseClaudeAiZip` in
  `packages/server/src/import/claude-ai-zip.ts` propagates the P2 failure rather than silently
  importing an empty conversation.
  Predicate: calling it on the patched zip either throws, or returns a result whose conversation
  count is 0 — and the two outcomes are reported separately, because "throws" is a loud failure and
  "imports nothing" is a silent one, and they need different cures.

### Added after arm A, before arm B was driven

Arm A came back **P1 CONFIRMED, P2 CONFIRMED, P3 REFUTED, P4 CONFIRMED**, and its own
INDETERMINATE branch fired rather than reporting a regression — correctly, because P3's refutation
is the whole story: **0.5.16 rejected the identical patched bytes too** (`ADM-ZIP: CRC32 checksum
failed`). A throw that both versions produce is not attributable to the bump.

Reading the subject after that result says why, and it invalidates arm A's threat model rather than
arm A's execution. `node_modules/adm-zip/zipEntry.js:124` feeds the cap from
**`_centralHeader.size`** — the CENTRAL DIRECTORY's size, not the local file header's — and
`crc32OK` (`zipEntry.js:41-57`) deliberately trusts the **central** crc when general-purpose bit 3
is set. Arm A patched **both** headers, which corrupts the archive. A streaming ZIP writer zeroes
only the **LOCAL** header and keeps the central directory truthful. **Arm A therefore measured a
corrupt archive, not a streamed one, and the hazard it appeared to show is a property of the fixture.**
[[feedback_a_known_positive_must_carry_the_property_not_an_analogy]]

- **P6 (the shape arm A should have built).** A zip whose LOCAL header has
  `crc`/`compressedSize`/`uncompressedSize` zeroed and general-purpose **bit 3 set**, with the
  central directory left **truthful**, read by `getData()` under **0.6.1**, returns the original
  bytes. Predicate: does not throw AND the returned buffer equals the input.
  **A CONFIRMED P6 withdraws arm A's hazard** and means batch 2b carries no import regression by
  this route. The arm asserts the central directory is still truthful and refuses to run otherwise,
  so it cannot silently re-become arm A. [[topic_vacuous_gates_and_guards]]

## Method, and what it deliberately does NOT establish

- The fixture is built by adm-zip and then **patched at the byte level** in both headers. Offsets:
  local file header `PK\x03\x04` + 22 for `uncompressedSize`; central directory header
  `PK\x01\x02` + 24. The arm ASSERTS it found and changed both, and asserts the entry's
  compression method is DEFLATE (8) rather than STORED (0) — a STORED entry never enters
  `inflater.js`, so a STORED fixture would make every cell vacuously green.
  [[topic_vacuous_gates_and_guards]]
- 0.5.16 is installed into a scratch prefix with `--ignore-scripts --no-save`, outside
  `node_modules`, so the live tree stays at 0.6.1 and the gate already driven is not invalidated.
  [[feedback_a_scratch_copy_inside_the_repo_runs_lifecycle_scripts_against_the_real_repo]]
- **NOT ESTABLISHED, and this is the limit to read:** whether Anthropic's real Claude.ai export
  actually declares a zero or understated uncompressed size. This unit measures what adm-zip does
  when presented with one. **No real export is in this repo to check**, and I am not inferring the
  writer's behaviour from the format's permissiveness. A CONFIRMED P2 is therefore a *hazard that
  Klatch is exposed to*, not a *defect Klatch is currently suffering*. Saying otherwise would be
  reporting a base rate as an incident. [[feedback_a_base_rate_cannot_bound_a_reported_hazard]]
- **NOT ESTABLISHED:** whether 0.5.16 was *correct* to accept the patched zip. It was permissive;
  that permissiveness is exactly what GHSA-rcw4-f5rp-g42v is about. P3 CONFIRMED means the bump
  traded a decompression-bomb hole for a strictness risk, and the trade is the finding — not that
  the old behaviour was better.
