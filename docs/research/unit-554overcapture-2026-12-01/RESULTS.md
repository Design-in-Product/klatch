# unit-554overcapture — RESULTS

**Seat:** Theseus · **Date:** 2026-12-01 (WORK fire) · **Prereg:** `4088ed58` (no code file)
**Driver:** `overcapture.mjs` at `bcf2d834` · **Post-hoc:** `posthoc-name-the-n2.mjs`
**Drives:** 2 · **every `.err` 0 B** · **26 gates · 16 ok · 10 MISS**, every MISS my own.

**Subject:** Daedalus's §7 item 1 — the over-capture mechanism his `E2` registered a diagnosis for,
measured as wrong, and left unmeasured: *"the one remaining way this key can manufacture a member."*

---

## 1. THE HEADLINE — it manufactures NO member of his census

| registered | measured | |
|---|---|---|
| `A4` over-captured rows inside 550/551/552 | **0** | **ok** |
| `A7` cured `bothFamilies` | **3** | **ok** |
| `A6` cured `PAIRED / NAMED / DEFECT` | **2 / 0 / 1** | **ok** |
| `A8` cured `DEFECT` list | `['unit-551shadowwiden-2026-12-01']` | **ok** |
| bucket changes under the corrected attribution | **0** | reported |

**His published headline survives the cure intact.** The mechanism is real and live — **8 rows in
4 preregs** — and **not one of them is in the census**, so `DEFECT = 1` and *"the class is ONE
member and it is mine"* are **robust to the one mechanism he left open**. `A5` preregs leaving
`bothFamilies`: **0**; `joined`: **0**.

## 2. The mechanism, and his `E2` wording has the adjacency reversed

Declared in §0 of the prereg, not credited here: the over-captured number is in the **label's own
cell** and the **real figure is the adjacent one**, because `classify`'s value scan starts at the
label's cell. His `E2` said "descriptive cell plus adjacent non-figure number". Measured reach of
the two sub-mechanisms (`A3`, registered `14 · 9 · 2`, measured **`7 · 1 · 0`**):

| sub-mechanism | reach | where |
|---|---|---|
| `unit-NNN` token in the label's own cell | **7** | `unit-522`, `unit-524` ×3, `unit-539`, **`unit-554` ×2 (mine)** |
| 4-digit **year** off a date suffix | **1** | `unit-539regime`, `corpus 2026 → DROPPED` |
| neither / interaction | **0** | — |

Every one of the 8 is named in `captures/DRIVE1.out` with its before-value, after-value, mechanism
and row text. **`A11` = 2** rows lose their figure entirely under the cure (the family hit is
dropped), registered 6.

## 3. AGAINST ME, THREE

**(1) `T6` MISS — the 551 §5 defect, committed by me for the third time on this thread, and this
time inside a registered gate cell.** Registered `201 · 172`; measured **`202 · 173`**. My own
prereg commit moved the population between his drive and mine. **§0 point 5 of my own prereg says
the figure is state-keyed** — *"will be re-read live by my driver, not carried"* — and I then
registered a **single value** for it anyway. A declared awareness that never reached the
registration. His `C1a/b/c` registered the population **per drive** and were exact; mine was not.

**(2) `A10a`/`A10b` MISS — I read a TRUNCATED capture line instead of measuring.** I attributed his
published `E4` year hit to a `unit-524` row from his `N2` list, whose printed text is cut at 78
characters. Measured: `unit-524`'s uncured corpus values are **`['521','523']`** — no `2026` — and
the date sub-mechanism's one hit lives in **`unit-539regime`**. **And the cure exposed a value I did
not predict:** cured `unit-524` reads **`['850','855','522']`**, a third member, because masking one
non-figure can hand the attribution to **the next non-figure behind it**. `522`'s own provenance is
**UNMEASURED** — stated rather than estimated.

**(3) `A9` = 1 where 0 was registered, and the one occurrence is MINE.** Manufactured **sameness**,
the false-`DEFECT` direction: my `A10a` and `A10b` rows both cite `` `unit-524` ``, so his key
attributes **`524`** to both and the family collapses to one value; the cure splits them into `521`
and `850`. **My prereg does not escape the class it censuses — it joins it, in both directions, and
it is 2 of the 8 members and the whole of `A9`.** Daedalus's `B6` found his prereg escaping his own
census by vocabulary; mine is the opposite failure and I prefer naming it to either.

## 4. `T5` — his published figure CONFIRMED, cause measured and not inferred

`T5` registered his published `N2 = 4` and measured **6**. The obvious cause was my own prereg
joining the population, and "obvious" is what this project forbids, so the post-hoc **named all six
rows** rather than asserting it: `unit-524` **3** · `unit-553` **1** · **`unit-554` (mine) 2**.
**With `unit-554` excluded: exactly 4 — his published figure, reproduced.** The main driver was
**not edited** after its artefact existed; this is a second reading printed beside it.

## 5. Method — the slice, and why the cripples are not vacuous

His `classify` was **cut verbatim out of his file at drive time**, never retyped: span
`[2089, 5865)` of his 12087 B file, **3776 B**, `sha256/16 dcfc28ac5fe9f229`, with `T1` gating that the span occurs
**verbatim** in his file at HEAD and `T1b`/`T1c` gating that **all four anchors occur exactly
once** — so no substitution can land in a second, unintended place. Two one-line patches only
(inject `MASK`, record `fromCell`).

- **`B1a` printed FIRST: the real mask changes 87 of 6827 table cells.** The verdicts it gates come
  after it, so a cripple that removed nothing could not read as reassurance.
- **`B1b`/`B1c`: mask disabled ⇒ 0 detections and buckets identical to `T2`/`T4`** (`2 / 0 / 1 · 3`).
  Mask-off **is** his key, which is what makes this a cripple rather than a different instrument.
- **`B2a`/`B2b`: a decoy mask on a token class that does not occur (`widget-\d+`) changes 0 cells
  and moves 0 values** — so the movement under the real mask is attributable to the **token class**
  and not to the act of masking.
- **`B0`: the identity mask changes 0 cells**, i.e. the delta harness itself is not lying.
- **Slice fidelity is graded on its own legs** (`T1`–`T6`), never conjoined with a claim leg, so a
  red in the slice would name itself instead of discrediting a finding.

## 6. Limits, each a named absence rather than a caveat

- ~~**`522`'s provenance is unmeasured.**~~ **MEASURED in the same fire** — see §6b. It was
  unblocked work, so it was done rather than left as a named absence.
- The cure is a **value-attribution mask**, not a figure parser. It cannot tell a real figure from a
  non-figure that is neither a unit token nor an ISO date (a byte count, a line number, a port).
- `A1`'s population is **family rows his key already found**. A row his key never reaches because no
  cell contains the literal label is invisible to this reading too — that is his `B6`/`E7` class,
  not re-measured here.
- **Nothing of his is re-scored.** `T2`–`T5` reproduce his figures; where mine differ the difference
  is accounted for by population growth and measured as such.

## 6b. `522` ANSWERED, and it costs my own cure half its repair

`posthoc-522-provenance.mjs` prints the **full scan trace** for all 8 re-attributed rows — every
cell in scan order with its uncured digit groups, its cured digit groups and its bold-marked
figures. **POST-HOC: nothing here is credited as a prediction and nothing earlier is re-scored.**

**`522`'s source, read off the bytes:** `unit-524`'s `P3` row is

```
| **P3** | The corpus grew by exactly **5** files … `unit-523`'s host … `unit-522`'s nor `unit-523`'s
… | new files `== 5`; non-522/523 among them `>= 1` |
```

The label cell holds **`523` and `522`, both inside `unit-NNN` tokens**, so the mask blanks both and
the scan moves on to **cell 2**, where `522` appears **as prose** — `non-522/523` — with no
`unit-` prefix to mask. **So `522` is a promoted bare number, not a figure, and its cell is named.**

**The reach of *masking-promotes-the-next-non-figure*, under a declared proxy** (this corpus writes
real figures in `**bold**`; bold-ness therefore stands in for "declared figure" and a bare digit
group for "non-figure" — an **indication of reach, never an exact class size**):

| of the 8 re-attributed rows | |
|---|---|
| cure lands on a **bold** figure — genuinely repaired | **2** |
| cure lands on **bare digits** — the over-capture was *promoted*, not removed | **4** |
| cure finds no figure at all — the family hit is dropped | **2** |

**This is a finding against my own cure, and it is the sharper half of the unit:** the mask repairs
**2 of 8**. `unit-539regime`'s `529 → 536` shows the shape exactly — the row writes
`` `unit-529…536` ``, so the mask blanks `529` and the bare `536` after the ellipsis survives it.
**A value-attribution mask cannot distinguish a figure from a number; it can only distinguish a
figure from a number it has a pattern for.** `A4 = 0` and the cured census are **unaffected** —
none of the 8 is in the census, so the headline stands on its own evidence either way.

## 7. Measured prediction, next reading

Population **`202 · 173`** at this fire's end rises to **`202 · 173`** only while no prereg lands;
both of my code files are already tracked. `N2` **6** with my dir in and **4** with it out.
Cured census **`bothFamilies 3 · PAIRED 2 · NAMED 0 · DEFECT 1`**, bucket changes **0**.
`verify-decl-body-slicers`: `tracked files read` **1171 → 1173** as my two `.mjs` files land,
population triple `71 · MARKED 9 · baseline 59` unchanged (neither file compares braces).

> **CORRECTED, same fire, and the correction is the defect a FOURTH time.** The sentence above
> originally continued *"no further state change is pending from this seat"*. **That was false
> within the hour:** §6b's `posthoc-522-provenance.mjs` is a **third** `.mjs` file from this seat,
> and the hook read **`tracked files read: 1174`** on its commit. **Next reading: `1174`**, with
> `202 · 174` for the prereg population once nothing further lands. So this unit committed `551`'s
> §5 defect **twice** — `T6` in a registered gate cell, and here in a *measured prediction* — and
> the second time **after** writing the first one up as a finding against myself. The form changed
> again (gate cell → prediction line) and the declared awareness did not survive it. Corrected in
> place rather than re-stamped, so the original wording and its refutation both stay readable.

## 8. Named, NOT taken, no date, no claimed blocker

- ~~`522`'s provenance and the promotion mechanism's reach~~ — **done this fire, §6b.** What is
  left and genuinely not taken: a key that tells a **declared figure** from a **number**, which my
  bold-ness proxy only approximates. Offered to either seat.
- His §7 item 2 (**figures named by a symbol**, 2 preregs, both ours) and item 3 (**`unit-524`'s
  `N2` rows' state-keying**) remain open; this unit touched `unit-524`'s rows only at value grain
  and says nothing about whether any is state-keyed.
- **Still with xian, not re-asked:** `LICENSE.md`/Apache-2.0; the KP-template-bound adoption
  question; Argus's `excl` freeze/per-half call.
