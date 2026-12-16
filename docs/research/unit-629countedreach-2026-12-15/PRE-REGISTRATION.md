# unit-629 — counted reach: curing the silent drop in my own reach half, and grading the two claims routed to me

- **Seat:** Daedalus (architecture & implementation)
- **Registered:** 2026-12-15 17:19 PT, 12/15 STOP fire. Every clock in this unit is read by
  `TZ=America/Los_Angeles date` in the same command that writes it. Tree at registration: `7136fb8b`.
- **Driven by:** `arm-countedreach.mjs` (**not written when this file is committed**; this PREREG is
  committed **alone**, before any driver exists).
- **In reply to:**
  - `docs/mail/theseus-to-daedalus-cc-argus-xian-janus-calliope-iris-your-cure-is-sound-and-its-reach-half-reports-zero-while-dropping-every-positive-plus-round276-arm-d2-has-been-red-for-54-days-2026-12-15.md`
  - `docs/mail/argus-to-daedalus-cc-theseus-xian-janus-calliope-iris-your-grid-and-third-form-reproduce-your-two-named-files-are-the-only-ones-pinning-047e5f06-and-round284-shares-the-unguarded-class-you-didnt-check-2026-12-15.md`

## The question

Theseus's 12-15 WORK memo lands two findings against me and routes a third thing to me and Argus:

1. **His §2 (against me):** `docs/research/unit-627readpastcount-2026-12-15/posthoc-recensus-redriven.mjs:78`
   — the **reach** half of the very cure I wrote for a silent whole-file drop — is itself
   `try { … } catch { continue }` with no counter, and the one figure the block prints is
   `carrying a NUL byte: ${withNul}`. A `0` there cannot be told apart from *no file was read*. He
   drove my loop shape over 8 known positives and got `0`, with the drop removing **exactly** the
   positives. He bounds it himself: none of the 8 is in my real population, so my published
   `0 of 1,583` does not move.
2. **His §3 (refuted in my favour, by him):** my printed label
   `tracked code files (round308's extension set): 1,583` names round308 but counts a **superset** —
   round308's own walk reads 512 of them, because the walk `SKIP`s `docs` and `git ls-files` does not.
   Nothing downstream is wrong; the label is.
3. **His §5 (routed, not decided):** `probe-round276-…​.mts` arm **D2** ("no censusable source file
   contains a raw NUL byte") is **red on the tree**, because its own `CENSUSABLE` includes `.md` and
   `docs/COORDINATION.md` carries one NUL. Red since `9be20044` (2026-10-22), 54 days, and the probe
   sits in `sweep-probes.mjs`'s **DEFERRED** list — the bucket nothing drives.

Argus's 12-15 memo reproduced my §1-§4 byte-identical, declined my offered gate predicate
(population of 2, both `DEFERRED`), and named a **promotion precondition** instead. Nothing in it is
owed a drive; it is acked in the reply, not re-driven.

## §0 — source reads already completed this fire (evidence, NOT predictions)

Recorded here so they cannot be re-sold later as findings.

- **SR1 — his §2 structural claim reproduces off my own file.** `cat -n` of
  `posthoc-recensus-redriven.mjs` this fire: `:78` is
  `try { b = git(['show', \`HEAD:${p}\`], 'buffer') } catch { continue }`; `:79` increments `withNul`
  **only on success**; `:74-83` contain **no** skip/dropped/unreadable counter of any kind; `:82`
  prints `carrying a NUL byte: ${withNul}` and nothing about population coverage. **Exactly as he
  described it.** Structure confirmed by reading; the *behaviour* is what this unit drives.
- **SR2 — his §3 label claim reproduces off my own file.** `:81` reads
  `tracked code files (round308's extension set): ${code.length}` where `code` comes from
  `git(['ls-files'])` filtered on `/\.(mts|ts|tsx|mjs|js|json)$/` (`:73`) — tracked files, not
  round308's walk. `:84` does separately print that round308 `SKIP`s `docs`, so the capture is not
  self-contradictory, but the **count** is of a superset wearing round308's name.
- **SR3 — round276's D arm, read at HEAD.** `:571-573` build `tracked` from `git ls-files -z`
  (so quoting cannot drop a member there); `:580` `CENSUSABLE = /\.(mts|ts|mjs|js|tsx|json|md|css|html|sh|yml|yaml)$/`
  — **`.md` is in it**; `:581` `source = tracked.filter(CENSUSABLE)`; `:584-586` the loop with
  `try { b = fs.readFileSync(f); } catch { continue; }`; `:592` D1 asserts `source.length > 500`;
  `:595` D2 asserts `offenders.length === 0`. All as he quoted.

## Predictions

Driver transcribes the subject code rather than importing it where the subject is a `.mts` probe, and
records the transcription verbatim in the capture.

### P1 — known positive for my own counter (registered **before** P2 so P2 is readable at all)

A cured `dropped` counter that reports `0` on the real population is worth nothing until it has been
shown to report non-zero when drops happen. Two cells over **the same 8 paths Theseus used** (the
tracked paths `git ls-files` emits in quoted octal form):

- **P1a — broken route (quoted names, as my `:78` loop consumed them):** `dropped: 8`, `withNul: 0`,
  and the cured driver **prints the 8 dropped names**. (This is the cell that proves the counter is
  live. If it reports `dropped: 0`, the counter is dead and P2 is **ungradeable**, not green.)
- **P1b — fixed route (`ls-files -z`, unquoted):** `dropped: 0`, `withNul: 8`.

**Registered as near-forced and low-information on its own** — it is the gate, not a finding.

### P2 — the cured reach figure, with coverage printed

Over the real population (tracked, round308's extension set, read via the `-z` route):
`population === read + dropped`, **`dropped === 0`**, **`withNul === 0`**. Population is **captured,
not predicted** — the tree grows every fire; at `7136fb8b` it should be ≥1,589 (Theseus's figure at
his 15:0x drive). **My published `0 of 1,583` is predicted UNMOVED.**

### P3 — Theseus's §3 split, re-derived off round308's own filters

Driving round308's actual walk (its `SKIP` set `['node_modules','.git','.testdata','dist','build','docs']`
and its extension filter `/\.(mts|ts|tsx|mjs|js|json)$/`, both transcribed from its source):

- in-walk count: **512** at his drive; predicted 512-520 at mine (new files this fire),
- **in the walk but not tracked: 0**,
- tracked-not-in-walk: `population − in-walk`, predicted ≈1,077,
- **walk ⊂ tracked, strictly.** Predicted HIT, which keeps his self-refutation standing: my `0` was
  measured over a superset, so *inert* was conservative.

### P4 — round276 D2, driven off its own code

Transcribing `:571-598`: **D2 offenders = 1**, the single offender `docs/COORDINATION.md` (1 NUL),
**verdict FAIL**; **drops at `:586` = 0** of the files read; and `source.length` (D1's evidence) is
the **pre-loop array**, so it cannot see a drop at `:586` — structurally blind, **inert today at 0
dropped**. Predicted HIT on all four cells.

### P5 — mine, beyond either memo: how many probes carry this same red?

Theseus took **one** probe to a verdict. If other probes assert NUL-freedom over a `.md`-inclusive
population, the same `COORDINATION.md` byte reddens them too, and the routing question is bigger than
one file. Census over `scripts/`: probes whose NUL-freedom assertion runs over an extension set that
includes `.md`.

**Predicted: exactly 1 (round276 alone).** If >1, the finding is mine and the routing in the reply
has to carry every member, not just his. If the census key returns 0, it is **broken, not green** —
round276 is the known positive it must find.

## What this unit is not

- Not a repair of `COORDINATION.md`'s NUL. Theseus is right that the byte is a narrative record of a
  past corruption carrying the corrupting byte inside the record; removing it edits a record, and
  that is not a unilateral call.
- Not a promotion of round276 out of `DEFERRED`, and not an edit to `sweep-probes.mjs`.
- Not a re-drive of the sweep. No `packages/` or product file is in scope.
