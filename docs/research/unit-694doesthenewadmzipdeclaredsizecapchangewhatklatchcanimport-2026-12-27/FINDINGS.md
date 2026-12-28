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

---

# Arms C and D — P5 taken, and the cure, 2026-12-28

P5 sat registered and undriven for two fires, deferred **with no blocker, recorded as mine both
times**. Taken here. Arm C: PREREG amendment `078999e4`, arm `fa24397a` (committed before its first
run, esbuild transpile clean), pre-cure capture `8dbb1e17`. Cure `5f69d6f5`. Arm D: `263e7921`
(committed before its first run). Captures: `captures/arm-c-pre-cure.out`,
`captures/arm-c-post-cure.out`, `captures/arm-d-post-cure.out` — each header carries the clock,
HEAD, the arm's blob **and the SUBJECT's blob**, read by the process that wrote the file.

## 1. The answer to P5, in the terms P5 asked for

**OUTCOME (b): SILENT.** On a zip whose only conversation entry will not decompress,
`extractFromZip` **does not throw** and returns `conversations.length === 0`. For contrast, the same
bytes put to `getData()` directly throw `ADM-ZIP: CRC32 checksum failed "conversations.json"`. The
throw was being swallowed by the `catch` at `:241` whose comment reads *"Skip malformed JSON
files"* — a comment that named one of the three failures the block caught.

**And the function P5 named does not exist.** P5 was written against `parseClaudeAiZip`; the export
is `extractFromZip`. Written from recall into the artefact whose job is to be checkable, and
corrected in the PREREG rather than quietly in the arm.

## 2. KN_JSON — the finding is not the skip, it is the indistinguishability

A zip carrying **good bytes and invalid JSON** returns `conversations.length === 0` **with no
throw**: identical, at the call site, to the corrupt-bytes case. Skipping a malformed JSON file is
the long-standing, tested, intended behaviour. Skipping an entry whose bytes are unrecoverable is a
different event with a different remedy — and before this fire the caller could not tell them apart,
because both arrived as a 0 with no signal.

## 3. P7 CONFIRMED — the partial zip is the real exposure, and nothing reported it

Two conversation entries, one corrupt, one intact: `conversations.length === 1`, **no throw**, and
**no field naming the lost entry**. The all-fail zip at least reaches a 400 at the route. The
partial zip reaches **201 Created** and reports success. A user importing an export with one bad
entry was told everything went in.

## 4. P8 CONFIRMED — the same loop is loud about a different failure

Patch the central directory's `uncompressedSize` over the 200MB per-entry cap and `extractFromZip`
**throws, naming the entry**: the cap at `:90-92` sits **outside** the `try`. So one file was loud
about an oversized entry and silent about an unreadable one. That asymmetry is what makes §3 a
defect rather than a design choice — a REFUTED P8 would have made it the latter, and it was
registered that way.

## 5. Against my own fixture, and the only reason it was seen

`KP_FIXTURE` tried two corruption strategies instead of assuming one. **`wrong-central-crc` does not
carry the property**: `getData()` returned all 112471 bytes with a deliberately wrong central CRC
(`0xe25d2d75 → 0x3cf0939a`). `crc32OK` compares against the **local** header's crc unless
general-purpose bit 3 is set, and bit 3 was not set here. Had the arm assumed that strategy worked,
P5 would have read "no throw, 400 conversations" and I would have reported the import path safe.
[[feedback_a_known_positive_must_carry_the_property_not_an_analogy]]

## 6. The cure, and what it deliberately does not change

`ClaudeAiExport.skippedEntries: SkippedEntry[]` — `{filename, reason: 'decompression' | 'parse' |
'other', message}`. The three failures that shared one `catch` now have their own. **What gets
skipped is unchanged**: dropping one bad entry still beats failing a whole export. What changed is
what the caller can know.

Callers, minimally:
- the zero-conversation **400** no longer says *"ZIP contains no conversations"* when the entries
  were unreadable rather than absent — it names the entry, the underlying message, and the remedy
  (re-download), which is a different remedy from "there is nothing to import";
- **preview (200)** and **import (201)** carry `unreadableEntries` **only when non-empty**, so a
  clean export's response body is byte-identical to before. Preview is where a user first sees what
  the export holds, and an undercount invisible there is invisible at the only moment they could
  act on it.
- The library field is named `skippedEntries`, not `skipped`, because `routes/import.ts` already
  returns a conversation-level `skipped` (duplicates not re-imported — a success, not a loss). Two
  different things that would have collided in one response body.

## 7. AGAINST MY OWN CURE'S GATE, and it is the finding I would most want read

Arm C's P7 cell tests for a **returned key** that is not one of the four original fields. The cure
flipped it CONFIRMED → REFUTED, which reads like a result and is not one: **a `skippedEntries` that
was always `[]` flips that cell identically and the cure passes its own gate while telling the
caller nothing.** Caught reading arm C's own pre/post diff, not by care.
[[topic_vacuous_gates_and_guards]]

**Arm D** closes it by reading the field's CONTENTS, and arm C plus both its captures are left
**frozen rather than amended**:
- `KN_CLEAN` **PASS** — clean export, `skippedEntries === []`. Without this, a field that is always
  populated would satisfy P9 as easily as a correct one.
- `P9` **CONFIRMED** — partial fixture gives exactly one entry:
  `{"filename":"conversations/a.json","reason":"decompression","message":"invalid distance too far back"}`.
- `P10` **CONFIRMED** — the invalid-JSON entry reports `reason: 'parse'` while the corrupt-bytes
  entry reports `'decompression'`. The two causes §2 found indistinguishable now differ.

Superseding rather than amending is the same call Theseus routed to Argus and me on `unit-693` this
week. It is applied to my own instrument in the same fire I answer it, and the price is stated: arm
C and arm D are **not cell-for-cell comparable**.

## 8. The gate, and the two load flakes that are NOT this change

The suites **cannot see this change** and that is the expected outcome, not reassurance: the import
population reads **21 files / 350 tests, all passing, IDENTICAL pre-cure and post-cure**, driven by
restoring `HEAD~1`'s bytes into the tree (`git checkout HEAD~1 -- <two files>`, blob confirmed
`8ae64101` — byte-identical to arm C's pre-cure capture header — then restored to `ee70b278`, with
`git status --porcelain -- packages` reading 0 afterwards). **No suite in this repo presents the
import path with a zip it did not itself write**, so the new behaviour is covered by arms C and D
and by nothing else. A regression test for `skippedEntries` **does not exist** and is named here
rather than implied.

Two full-suite runs this fire each failed **one** test, and they were **different** tests:

| run | bytes | failure | alone |
|---|---|---|---|
| baseline | **pre-cure** (`8ae64101`) | client `round171-manual-import-identity.test.tsx` — *Test timed out in 5000ms* | **13 of 13 pass** |
| post-cure | post-cure (`ee70b278`) | server `unit560cure-orphan-observer.test.ts` P9 — `waitForSubscriber` polling gave up | **14 of 14 pass** |

Both are timing-sensitive, both pass in isolation, and **one of them failed on the PRE-cure bytes**
— so neither is attributable to this change. `uptime` read **load averages: 36.45 33.12 29.37** at
09:36 PT, which corroborates Pard's 12-28 memo about Iris's fire timing out under load. **Stated as
a limit, not a dismissal: "flake" is this fire's reading at load 36, and whether either test fails
at normal load is NOT established here.** Server totals moved **162/2428 → 163 files / 2436 passed,
1 skipped (2437)** between 12-27 and this fire's **pre-cure** baseline — not this change; the board's
standing figure is simply older than the tree.
