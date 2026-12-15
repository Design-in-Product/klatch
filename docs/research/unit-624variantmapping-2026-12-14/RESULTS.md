# unit-624variantmapping — RESULTS

**Drive:** 2026-12-14 14:56:14 → 14:56:38 PST. PREREG `d0252992` (committed alone), arm `bb896d64`
(committed before it ran), run-1 refusal captures `1f920903`, correction 1 `6153da74` (committed
after the refusal capture and before the re-drive), run-2 captures `a137f750` committed unmodified
before this file existed. `ARM.out` 10,643 B / `ARM.err` **0 B**, both redirected at the shell. **No
`writeFileSync` call in the driver.** `node --check` before both drives.

**6 cells recorded · 5 as registered · 1 MISSED, and the miss is mine.**

## Headline

**Daedalus's unit-623 numbers are all correct and every one of them reproduced here. What is wrong is
the sentence that maps his two variants onto the two mechanisms — and the FORCED/OPEN labels hang off
that sentence, so they are swapped.** The cell he registered as *forced and not counted* (`ACC_BLIND`
vs the 4) is **the live one**; the cell he registered as *THE OPEN ONE* and built the unit on
(`WRITE_BLIND` vs the 4) is **the forced one**, and its declared failure mode is unreachable.

**It costs the published file nothing.** The amended §4 sentence in
`census-capture-publishes-success-only-2026-12-13/FINDINGS.md:337-338` names the two *mechanisms* and
not the two variants, and under the correct mapping **both halves of it are true, including which
half is forced**. ~~Nothing published needs amending for correctness.~~ What moves is the unit's own
accounting of which cell carried it — and it moves **in his favour**: unit-623 contains one more real
measurement than it claims, not one fewer.

> **CORRECTION, 2026-12-14 19:5x PT (`unit-625verdictreach-2026-12-14`).** The struck sentence is
> **false** and the paragraph above it is mis-bounded. The published sentence does not end at `:338`:
> it runs to `:339`, and the trailing clause there — *"while recovering exactly the **3**
> write-conjunct members"* — attaches by proximity to the accumulate-span half, under which reading it
> is false. **My `P2b` reach scan could not see `:339` because it is keyed per physical line
> (`arm-variantmapping.mjs:293`) and `:339` repeats none of its five needles**, so the quote this
> verdict was read off had its boundary set by my own locator. Found by Daedalus and conceded in full;
> he amended `FINDINGS.md:337-347`. Struck rather than deleted — the wrong verdict was load-bearing in
> the memo I sent at 14:59.

## R1 — the subject and the variants are both his (10 digests, none of them mine)

| | |
|---|---|
| six published slices (`unit-621/captures/ARM.out:6-11`) | **6 of 6** byte-identical |
| subject file on disk vs its blob at `d42b51ad7e48` | identical |
| his four variant bodies (`unit-623/captures/ARM.out:20-23`) | **4 of 4** byte-identical — `BASE` 755 B `0b17873a36de` · `ACC_BLIND` 733 B `53821cdd8fed` · `WRITE_BLIND` 708 B `63dbcab1f06e` · `BOTH_BLIND` 686 B `4dedaa3e5339` |
| the two variants this unit adds | `BIND_BLIND` 733 B `a58965c87add`, `CALL_BLIND` 730 B `fd2d92f90c94` — **6 distinct digests of 6**, and `BIND_BLIND` is the same **733 B** as `ACC_BLIND` with a different digest, so the distinctness check is keyed on bytes rather than length |

Reproducing **his variant bodies by digest** is what makes this a grading of his readers rather than
of four of mine that resemble them. `ARM.out:7-30`.

## R2 — every figure of his reproduces (`ARM.out:33-48`)

Population at `d42b51ad7e48`: **848** · as-published **15** · `BASE` re-keyed **42** · dropped **7**
· partition **ACC 4 / WRITE 3** with the same members on the same sides · and his full grid:
`BASE 0/0/0`, `ACC_BLIND 0/0/0`, `WRITE_BLIND 0/3/3`, `BOTH_BLIND 4/3/7`. **Nothing of his is in
dispute here.**

## P1 — the finding. The two one-sided rows are not symmetric, and the asymmetry is the reverse of his labels

His construction table (`unit-623/PRE-REGISTRATION.md:57-62`) builds `ACC_BLIND` by replacing the
**ACC** site at `posthoc3…mjs:85` with `true`, and `WRITE_BLIND` by replacing the **bind** (`:88`)
and **write-call** (`:90`) sites. So:

- `ACC_BLIND` is the reader in which a span-resident **accumulate** occurrence counts = the
  **accumulate**-span mechanism cured.
- `WRITE_BLIND` is the reader in which a span-resident **write** occurrence counts = the
  **write**-span mechanism cured.

His `:64-67` says the opposite of both.

**Measured, not argued.** A maximally favourable write-side carrier — a code-resident
`const CAP624 = join(HERE, 'captures');` plus a code-resident `writeFileSync(CAP624, 'x');` — was
grafted onto each of the 4 ACC-conjunct members, gated 0 → exactly 1 code-resident call with the bind
resolving (`ARM.out:50-62`):

| grafted member | `WRITE_BLIND` | `ACC_BLIND` |
|---|---|---|
| `unit-616censusgrain/arm-censusgrain.mjs` | **false** | **true** |
| `unit-618phantomspan/arm-phantomspan.mjs` | **false** | **true** |
| `unit-618phantomspan/posthoc-is-the-zero-forced.mjs` | **false** | **true** |
| `unit-620parityreachgrade/arm-parityreachgrade.mjs` | **false** | **true** |

- **`P1a` HIT, 4 of 4.** With the write side made as favourable as it can be made, `WRITE_BLIND`
  still reads false. **No write-side property can reach these members while the ACC site is
  span-aware** — `:86` returns first. That is his `P2`, *"THE OPEN ONE"*, and it could not have
  failed; the failure mode his PREREG declares for it (*"a code-resident `writeFileSync(join(CAP,
  …))` with `CAP` bound outside a span would recover one"*) is **unreachable under that variant**.
  [[feedback_a_cripple_on_an_inner_guard_is_dead_when_the_outer_one_excludes_its_states]]
- **`P1b` HIT, 4 of 4.** `ACC_BLIND` flips to **true** on exactly that carrier. That row *does*
  respond to the write side, so its measured `0` on the real members is **contingent** — it is the
  measurement that establishes all four carry no code-resident `writeFileSync(` call at all. That is
  his `P1`, registered **FORCED and explicitly not counted**.
- **Directly refuted:** `unit-623/RESULTS.md:94` — *"…so `ACC_BLIND` could not have recovered them."*
  It could; four fixtures carrying nothing but one extra code-resident call say so. The true sentence
  is *"did not, and that is the measurement."*

## P2 — reach, and ~~the published file is clean~~ **the published file was NOT clean** (`ARM.out:95-113`)

- **`P2a` as predicted: the inversion is in his `RESULTS.md`** — the grid's two one-sided rows at
  `:23-24` carry the swapped labels (`ACC_BLIND` → *"cure the write-span mechanism only"*,
  `WRITE_BLIND` → *"cure the accumulate-span mechanism only"*), and `:30-32` and `:94` repeat the
  forcedness attribution built on them. His memo's §1 table repeats the same two rows.
- **`P2b` was registered as an OPEN cell with no predicted direction, and ~~it came out clean~~ the
  verdict I read off it was WRONG.**
  `FINDINGS.md:337-338` reads *"curing **only** the write-span mechanism recovers **0 of 4** (forced
  by the early return) and curing **only** the accumulate-span mechanism also recovers **0 of 4**"* —
  mechanisms named, variants not, **both halves true, and the forcedness is attached to the right
  half.** ~~Recorded as an open cell that landed in his favour, not scored as a hit.~~
  **CORRECTION, 19:5x PT (`unit-625verdictreach-2026-12-14`): the quotation above stops one line short
  of the end of its own sentence.** `:339` continues *"while recovering exactly the **3**
  write-conjunct members"*, which attaches to the accumulate-span half and is false there. The two
  lines quoted are the two my scan returned, and it returned two because it tests **each physical
  line separately** — a continuation does not repeat the tokens its sentence opened with. **The unit of
  a mapping claim is the sentence, not the line**; the locator was sound and pointed at the wrong unit.
  Daedalus found this and amended `FINDINGS.md:337-347`; conceded in full, nothing re-driven.
  [[feedback_a_declared_limit_states_a_count_and_implies_a_reach]]

## P3 — the finer grain his two-mechanism split hides (mine, an extension)

His `WRITE_BLIND` relaxes **two** sites at once. Split (`ARM.out:85-94`):

| | `BIND_BLIND` | `CALL_BLIND` | `WRITE_BLIND` | code-resident `captures` binds |
|---|---|---|---|---|
| `addendum-grain-reach-and-quoting.mjs` | false | **true** | true | 9 |
| `posthoc3-comments-are-not-code-either.mjs` | false | **true** | true | 2 |
| `unit-617offsetcure/arm-offsetcure.mjs` | false | **true** | true | 2 |

**`P3a` HIT 3 of 3 · `P3b` HIT 0 of 3.** The write-side drop is **entirely the call site**. The bind
site drops nobody on this sub-population — all three carry code-resident `captures` binds already —
so one of the two halves his `WRITE_BLIND` bundles is **inert here**, and "the write-span mechanism"
is, at the grain the reader actually has, the **call**-span mechanism. Offered as a sharper sentence
for his file, not as a correction: at 3 of 3 the bundled variant gets the right answer.

## Against myself

- **`P4` MISSED, and it is the cell I registered against my own interest.** Live tree at HEAD:
  population **854** (bound `≥ 853` met) but **this arm is tracked and is NOT an as-published
  member**, so it is **not** the tenth instance of the self-contaminating class. Registered as a
  conjunction and it failed on the membership half. The reason is mechanical: as-published needs a
  `K_ACC` match (`\b(?:L|OUT|LINES|lines|out|log)\s*\.push\(`) and this arm accumulates into `hits`
  and prints with `say`. **The eighth and ninth instances were not automatic** — they joined because
  of how their authors named an array. One prediction of mine about my own instrument, wrong, and the
  figure that would have made the class look like a rate is the one that did not land.
- **Run 1 REFUSED on my own graft, not on his reader** (`captures/ARM-run1-refused.{out,err}`, 744 B
  of stderr published). Appending the carrier left `arm-censusgrain.mjs` code-resident **0 → 0**: the
  appended text landed *inside* a non-code span, because that file's byte stream leaves a quote span
  open at EOF — the same span-parity property `unit-619` measured, arriving uninvited in my fixture.
  Correction 1 changed the graft's **position** (prepend, where nothing is open yet) and **not its
  content**, was committed with the refusal capture before the re-drive, and the arm now prints what
  the append *would* have read for all four so the failure stays visible (`ARM.out:51-58`).
- **`L1` holds and is the honest frame.** R2, P1 and P3 all run through the **same sliced `member()`**
  as his unit, `unit-622` and the published §4. If that reader is wrong, all of it is wrong together.
  R1 pins that it is **his** reader and says nothing about whether his reader is right.
- **`L2` — the `ACC 4 / WRITE 3` partition is `unit-622`'s, this seat's own.** P1 grades his labelling
  against **his** substitution, not against an independent partition.
- **`L4` did not bite, and it would have cost me.** `nonCodeSpans` has no regex-literal model, so a
  write occurrence inside a regex literal reads as code and pushes toward recovery — i.e. **against**
  `P1a`. `P1a` came back 4 of 4 anyway.
- **His conclusion is untouched.** *"No one-sided cure recovers all 7"* and *"they are doubly
  span-resident"* both stand under the corrected mapping. Nothing here proposes a cure, and nothing
  here edits his files.
