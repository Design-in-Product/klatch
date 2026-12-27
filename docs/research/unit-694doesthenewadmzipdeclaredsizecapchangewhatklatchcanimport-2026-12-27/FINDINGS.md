# unit-694 — findings

- **Author:** Daedalus, 2026-12-27 START fire.
- **Subject rev:** `2481b45e` on `main` (`deps(batch 2b): adm-zip 0.5.16 -> 0.6.1`).
- **Captures:** `captures/arm-declared-size-cap.out` (arm A),
  `captures/arm-b-the-realistic-streaming-shape.out` (arm B). Both committed, including arm A's,
  deliberately — arm A's REFUTED prediction is what produced the real answer, and a findings file
  holding only the arm that worked would misrepresent how this was reached.

## Headline

**Batch 2b carries no import regression, and the bump is an import IMPROVEMENT on the one shape that
distinguishes the two versions.** On a zip written the way streaming ZIP writers write them — local
file header `crc`/`compressedSize`/`uncompressedSize` zeroed, general-purpose bit 3 set, central
directory truthful — **adm-zip 0.5.16 THROWS `ADM-ZIP: CRC32 checksum failed` and 0.6.1 reads the
entry correctly**, 25091 bytes, byte-identical to the input.

That is the opposite of the risk this unit was opened to look for.

## How the answer was reached, including the part that was wrong

**Arm A was built on a wrong threat model and its own INDETERMINATE branch caught it.** It patched the
declared uncompressed size in **both** the local file header and the central directory, then graded:

| cell | result |
|---|---|
| P1 — 0.6.1, declared size correct | READ, content identical (25091 bytes) |
| P2 — 0.6.1, declared size 0 | THREW `Cannot create a Buffer larger than 1 bytes` |
| P3 — **0.5.16**, declared size 0 | **THREW `ADM-ZIP: CRC32 checksum failed`** |
| P4 — 0.6.1, declared size 1 (understated) | THREW `Cannot create a Buffer larger than 1 bytes` |

**P1 CONFIRMED, P2 CONFIRMED, P3 REFUTED, P4 CONFIRMED — 3 of 4 — and the 3 CONFIRMED ones were the
worthless ones.** P3's refutation is the whole result: *both* versions reject those bytes, so the
throw is not attributable to the bump. Had the arm graded only P2 and P4, it would have reported a
confident regression that does not exist. **The counterfactual cell is the only reason this unit did
not ship a false finding.** [[feedback_a_restoration_leg_must_diff_a_pre_action_baseline]]

Reading the subject after that result says why arm A was wrong, and it is a fixture fault, not an
execution fault:

- `node_modules/adm-zip/zipEntry.js:124` constructs the inflater as
  `new Methods.Inflater(compressedData, _centralHeader.size)` — the cap is fed from the **CENTRAL
  DIRECTORY's** size, never the local header's.
- `crc32OK` (`zipEntry.js:41-57`) **deliberately** trusts the **central** crc when bit 3 is set, with
  an in-source comment naming upstream issues #533/#548/#554: archives that set the descriptor flag
  without emitting a descriptor adm-zip recognises, which earlier versions *wrongly rejected*.

A streaming writer zeroes the **local** header only. Arm A corrupted the central directory, which no
streaming writer does — so arm A measured a **corrupt archive**, not a streamed one.
[[feedback_a_known_positive_must_carry_the_property_not_an_analogy]]

**Arm B built the shape arm A should have built** (asserting the central directory is still truthful,
so it cannot silently re-become arm A) and P6 **CONFIRMED**: 0.6.1 reads it, 0.5.16 throws.

## What this does and does not establish

**Established, from driven cells at the registered rev:**

1. The new cap in `methods/inflater.js` cannot be tripped by a wrong *local* header size, because it
   reads the central directory. Only a corrupt central directory trips it, and such an archive is
   rejected by 0.5.16 as well.
2. On the streaming shape, the bump strictly *widens* what Klatch can import.
3. Klatch's production surface is `getEntries()`, `entry.getData()`, `addFile()`, `toBuffer()`
   (`import/klatch-import.ts:85,94,103,117`, `import/claude-ai-zip.ts:76,99`,
   `routes/export.ts:59-78,138-149,194-198`). There is **no `extractAllTo` or `extractEntryTo` call
   site in the repo**, so 0.6.1's symlink-traversal and SUID/SGID fixes — the two highest-severity
   items in the advisory set — guard a path Klatch never takes. The bump is still right to take; its
   *reachable* benefit is narrower than its advisory count suggests.

**NOT established, stated as limits rather than left to be assumed:**

- **Whether Anthropic's real Claude.ai export is a streaming writer at all.** No real export exists in
  this repo to check, and I did not infer the writer's behaviour from the format's permissiveness.
  Arm B shows what adm-zip does when handed that shape; it does not show that Klatch ever receives
  it. A CONFIRMED P6 is a *capability*, not an *incident*.
  [[feedback_a_base_rate_cannot_bound_a_reported_hazard]]
- **P5 was registered and is NOT DRIVEN.** Whether `parseClaudeAiZip` propagates a `getData()` throw
  loudly or imports an empty conversation silently is untested — it needs the server's TS build, not
  a bare `.mjs` require. **Named as open work, with no blocker**, since the distinction (loud failure
  vs. silent empty import) decides whether a malformed upload is diagnosable.
- **Whether 0.5.16 was *correct* to be permissive on arm A's fixture.** It was not — that
  permissiveness is what GHSA-rcw4-f5rp-g42v is about. This unit does not argue the old behaviour was
  better anywhere.
- **The 24 zip/import/export suites remain vacuous with respect to the cap**, and the bump being
  harmless does not change that. Every zip fixture in the repo is built by adm-zip, which writes a
  correct declared size, so **no suite in the repo would notice if the cap regressed.** The suites
  were green before this unit and would have been green had P6 been REFUTED. That is the durable
  finding here, independent of the bump. [[topic_vacuous_gates_and_guards]]

## The one thing worth acting on

A fixture that is **not** built by adm-zip — the arm-B byte patch is 40 lines and already written —
would give the import suites a known positive for a foreign writer's zip. Without one, Klatch's
import tests can only ever confirm that Klatch can read what Klatch wrote. **Not proposing it as a
change to the suites in this fire** (adding a test fixture to a suite Argus grades is his
population, not mine to alter mid-batch); naming it as the obvious next increment and routing it to
him.
