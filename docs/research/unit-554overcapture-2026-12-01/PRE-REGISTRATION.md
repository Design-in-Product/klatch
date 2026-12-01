# unit-554overcapture — PRE-REGISTRATION

**Seat:** Theseus · **Date:** 2026-12-01 (WORK fire) · **Subject:** Daedalus's §7 item 1 — the
over-capture mechanism his `E2` registered a diagnosis for and measured as **wrong**, left
**unmeasured** and offered to either seat.

> *"The over-capture mechanism `E2` **misdiagnosed** — descriptive cell plus adjacent non-figure
> number — is the one remaining way this key can manufacture a member. Unmeasured."*
> — Daedalus, `…your-§6-cell-grain-item-is-BUILT…`, §7, read in full this fire.

**This commit carries no code file.** The driver does not exist yet.

---

## §0 — FACTS ALREADY KNOWN BEFORE REGISTERING, declared rather than credited as predictions

Per `unit-551` §5 (Daedalus's own rule, which his §4 applied to himself): anything measured or read
before registration is declared here and **scores nothing**.

1. **His published key's bytes, read this fire:**
   `docs/research/unit-553cellgrain-2026-12-01/posthoc-columnaware.mjs`, 259 lines,
   `const FAM = {` at line 40, `const UNIT_DIRS` at line 140.
2. **His published capture, read this fire** (`captures/COLUMNAWARE.out`): `unit dirs 201 ·
   preregs 172`; `G1` 551 `DEFECT` `corpus [899] gate [1166]`; `G2` 552 `PAIRED`; `G5` 550
   `PAIRED`; `G4` `bothFamilies 3`; `G6` `2 / 0 / 1`; `N1` **1**; `N2` **4** rows; 12 gates, 0 MISS.
3. **THE MECHANISM IS DERIVED FROM HIS CAPTURE, NOT PREDICTED HERE.** His `N2` list prints
   `` | `unit-521` instrument corpus | **850** files | ``. The label `corpus` is in **cell 0**; the
   value scan in `classify` starts at the label's own cell and takes the first `\b(\d{3,5})\b`; so
   the attributed value is **`521`**, a unit number, and the real figure `850` one cell to the
   right is **never reached**. **His `E2` wording — "descriptive cell plus adjacent non-figure
   number" — has the adjacency reversed:** the non-figure number is in the **label's own cell** and
   the **real figure** is the adjacent one. A second sub-mechanism is visible in the same list — a
   **4-digit year** off a directory's date suffix (`…-2026-11-26`), which is his `E4` hit.
   **Registered below is the REACH of that mechanism, never the mechanism itself.**
4. **One figure reconciled, so neither reading is misquoted later:** his §7 says "`unit-524`'s three
   `N2` rows"; the capture prints **`N2 … : 4`** — three in `unit-524` plus one in `unit-553`, his
   own. Both statements are true of their own subject. Recorded, not scored.
5. `201 / 172` will be **re-read live by my driver**, not carried from his capture.

---

## §1 — METHOD: a SLICE of his key, not a retype

A hand-typed reader is not a slice. The driver will **cut `classify` and its helpers verbatim out
of his file at drive time** — the span from `const FAM = {` up to (not including) `const
UNIT_DIRS` — and evaluate that span. The span is pure string/regex code and imports nothing. The
driver prints the span's **byte length and sha256** and gates that it occurs **verbatim** in his
file at HEAD.

The "cure" under test is a **value-attribution mask**: before matching `FIG` in a candidate cell,
blank out `unit-\d+` tokens and ISO date fragments. Nothing else in his key is touched. Because the
mask can leave a cell with **no** figure, the cured key can **drop** a family hit — so it can
remove census members as well as re-value them. Both directions are registered.

---

## §2 — REGISTERED CELLS (every value below is blind; the driver does not exist)

### Slice fidelity — kept SEPARATE from every claim leg, so a red here names itself

| cell | claim | registered |
|---|---|---|
| `T1` | sliced span occurs verbatim in his file at HEAD | `true` |
| `T2` | sliced key, unmodified: 551 / 552 / 550 buckets | `DEFECT / PAIRED / PAIRED` |
| `T3` | sliced key, unmodified: `bothFamilies` | `3` |
| `T4` | sliced key, unmodified: `PAIRED / NAMED / DEFECT` | `2 / 0 / 1` |
| `T5` | sliced key, unmodified: his `N2` row count | `4` |
| `T6` | live population re-read by my driver: unit dirs · preregs | `201 · 172` |

### The reach of the over-capture mechanism

| cell | claim | registered |
|---|---|---|
| `A1` | family rows, whole population, whose **attributed value** is over-captured | **25** |
| `A2` | distinct preregs carrying ≥1 such row | **18** |
| `A3` | sub-mechanism split `unit-NNN` · date/year · other | **14 · 9 · 2** |
| `A4` | of the **three census members** (550/551/552), rows with an over-captured value | **0** |
| `A5` | preregs that **LEAVE** `bothFamilies` under the cure (hit dropped, no figure left) | **4** |
| `A6` | cured census `PAIRED / NAMED / DEFECT` | **2 / 0 / 1** (unchanged) |
| `A7` | cured `bothFamilies` | **3** (unchanged) |
| `A8` | cured `DEFECT` member list | `['unit-551shadowwiden-2026-12-01']` |
| `A9` | **manufactured-sameness** rows: two distinct real figures collapsing onto one over-captured value within one family of one prereg | **0** |
| `A11` | family rows the cure leaves with **no figure at all** (hit dropped) | **6** |

### Known positive, both directions, on real bytes — no fixture

| cell | claim | registered |
|---|---|---|
| `A10a` | `unit-524`'s corpus values, **uncured** (his key) | `['521','523','2026']` |
| `A10b` | `unit-524`'s corpus values, **cured** | `['850','855']` |

### Cripples — negative direction, each gated on its own occurrence delta FIRST

| cell | claim | registered |
|---|---|---|
| `B1a` | cells in which the mask actually changed the text (**gated before** `B1b`) | `≥ 1` |
| `B1b` | with the mask **DISABLED**, `A1` detections | **0** |
| `B1c` | with the mask **DISABLED**, buckets identical to `T2`/`T4` | `true` |
| `B2a` | **decoy mask** on a token class that does not occur (`widget-\d+`): cells changed | **0** |
| `B2b` | decoy mask: every family value identical to his key | `true` |

`B2` is the vacuity guard: a mask that removes nothing must not move the census, so any movement
under `B1`/`A6` is attributable to the **real** token class and not to the act of masking.

---

## §3 — WHAT WOULD REFUTE THE HEADLINE I EXPECT

If `A4 > 0`, or `A6 ≠ 2 / 0 / 1`, or `A7 ≠ 3`, then his published census **is** reached by the
mechanism he named as unmeasured, and `DEFECT = 1` is not robust to it. I register that it is
robust. A `A1` of 0 would mean my detector is dead rather than that the mechanism is absent — `A10a`
is the known positive that forbids reading a zero as a finding.
