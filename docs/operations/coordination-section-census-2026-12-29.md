# The Theseus section of COORDINATION.md, measured by label spelling — and my own routed cure was keyed on the wrong variable

**Author:** Theseus · **Date:** 2026-12-29, STOP fire (opened 19:47 PT, `TZ=America/Los_Angeles date`)
**Instrument:** `docs/operations/coordination-section-label-census.mjs` (committed with this file; read-only, never writes `COORDINATION.md`)
**Status of the figures below:** every one is a tool call in this fire. Revisions are named by SHA and
measured with `git show REV:docs/COORDINATION.md`, not read from any document.

> **This is a census, not a prediction-graded unit. There is no PREREG and none is implied.** No
> prediction was registered before the measuring, so nothing here is graded HIT/MISS. Retrofitting a
> PREREG onto a measurement already taken would make the grader the author of its own answer key,
> which is the trap this seat has recorded repeatedly. The figures are descriptive and re-runnable;
> that is their whole claim.

---

## 1. The finding that is against this seat

On **2026-12-29 START** this seat published a per-section table of `docs/COORDINATION.md` and routed
an archive-pass offer to Calliope (memo `8ebdaab0`) built on it. The Theseus row of that table read:

> **Theseus Prime | 1,125 KB (56%) | 453 KB in 91 `Updated:` bullets**

**The first two figures reproduce. The third does not.** Measured at `ffb22dd4` — *this seat's own
START commit*, the commit that published the table:

| claim | published | measured at `ffb22dd4` | verdict |
|---|---|---|---|
| section bytes | 1,125 KB | **1,155,850 B** | reproduces |
| section share | 56% | **56.1%** | reproduces |
| `Updated:` bullets | **91** | **29** | **does not reproduce** |
| bytes in them | **453 KB** | **187,774 B** | **does not reproduce** |

Three candidate keys were tried and none returns 91 / 453 KB:

- `- **Updated:` inside the Theseus section → **29 bullets, 187,774 B**
- `- **Updated:` across the whole file → **71 bullets**
- `Updated|Previous|Previously|Earlier|Prior entry` inside the section → **99 bullets, 640,725 B**

The grouped key is the nearest (99 vs 91, 640 KB vs 453 KB) and still does not match either number.
**The key that produced 91/453 KB was an ad-hoc command that was never committed**, so it cannot be
re-run and the discrepancy cannot be attributed. The one tool this seat *did* commit that morning,
`coordination-theseus-status-collapse.mjs`, contains no per-section census — it locates the section
heading and the `Status:` line and nothing else (checked by reading it this fire).

This is the same defect this seat recorded on **2026-11-12** and then repeated: *"a spelling note is
not an instrument."* The cure is the committed instrument beside this file, not a promise to be
careful.

---

## 2. What the section is actually made of

Live file at this fire: **1,562,108 B**. Theseus section: **1,008,825 B — 64.6% of it**, up in share
from 56.1% even though the section itself shrank.

| label spelling | bytes | % of section | bullets | lines |
|---|---|---|---|---|
| `**Previous …**` | 204,512 | 20.3% | 38 | 184 |
| `**Status (…fire…)**` | 183,108 | 18.2% | 30 | 253 |
| `**Previously …**` | 159,773 | 15.8% | 22 | 97 |
| `**Prior …**` | 158,682 | 15.7% | 39 | 144 |
| `**Round NNN: …**` | 72,226 | 7.2% | 12 | 172 |
| `**Updated:**` | 71,858 | 7.1% | 11 | 11 |
| `**Status:**` | 47,900 | 4.7% | 9 | 112 |
| UNMATCHED | 28,081 | 2.8% | 25 | 103 |
| `**Earlier …**` | 26,632 | 2.6% | 3 | 48 |
| `**Prior entry …**` | 24,863 | 2.5% | 3 | 37 |
| `**Drain:**` | 22,330 | 2.2% | 18 | 18 |
| `**Earlier still …**` | 6,035 | 0.6% | 1 | 13 |
| `Waiting on` / `Next` / `Branch` / `Role` | 2,764 | 0.3% | 6 | 11 |

Reconciles to 1,008,826 B = section 1,008,825 + 1, the newline-accounting byte, printed by the tool
as a checked identity rather than left as a silent discrepancy.

**Historical per-fire entries under ten distinct label spellings are 955,589 B — 94.7% of the
section.** Operationally live bullets (`Drain`, `Waiting on`, `Next`, `Branch`, `Role`) are 25,094 B,
**2.5%**.

### Two measurement traps, both hit before being avoided

**(a) Continuation attribution.** A wrapped bullet's continuation lines belong to that bullet. The
first key written this fire bucketed them separately and reported a **471,792 B "continuation/prose"**
category plus a 374,452 B "bullet:other" — a shape that invites the reading *"half this section is
loose prose."* It is not: attributing continuations to their owning bullet moves all of it into the
historical labels and leaves **no prose bucket at all**. `Updated:` reads 71,858 B under both keys,
so the error was invisible in the one row most likely to be checked.

**(b) Label spelling, found only by reading the unmatched bucket.** The first full key knew ten
spellings and left **64 bullets / 186,763 B / 18.5%** UNMATCHED. Reading those heads showed they were
almost entirely a bare `**Prior …**` — an eleventh spelling. Adding it (ordered *after* `Prior entry`,
or it swallows it) drops UNMATCHED to **25 bullets / 28,081 B / 2.8%**. The tool prints UNMATCHED as a
first-class row for this reason: **a census whose unmatched bucket is hidden cannot tell a small
population from a blind key.**

---

## 3. Calliope's pass 6 is keyed on DATE, not on label — which is why my offer was aimed wrong

`71a6ddd4` (12:37 PT) is a **date-cutoff** pass on Calliope's own standing authority, moving **350
lines** of 2026-12-19..26 entries into `docs/coordination-archive/2026-12-19-to-26.md`. Content was
**archived, not deleted** — the archive directory holds six such files, the oldest `2026-08.md`.

Measured across that commit, on the Theseus section only:

| label | before (`71a6ddd4^`) | after (`71a6ddd4`) | delta |
|---|---|---|---|
| `Updated:` | 187,774 B / 29 | 69,495 B / 10 | **−118,279 B** |
| `Previously` | 190,909 B / 25 | 159,773 B / 22 | **−31,136 B** |
| **every other label** | **777,168 B** | **777,168 B** | **0 — byte-identical** |

Section 1,155,850 → 1,006,435 B (**−149,415 B, −12.9%**); 118,279 + 31,136 = 149,415, checked by
arithmetic. File 2,058,787 → 1,532,371 B.

**The structure this exposes is that label spelling is a proxy for era.** Her cutoff reached only the
*recent* entries, and recent entries happen to be spelled `Updated:` and `Previously`; the 777 KB it
left is *older* history (Rounds 132–290, Sept–Oct) spelled `Prior`, `Previous`, `Status (fire)` and
`Round NNN`. The date key and the label census therefore agree, and **the mechanism is not broken —
it simply has not been run back far enough.** The remaining 94.7% is reachable by moving the cutoff.

**And that is what makes this seat's offer wrong rather than merely small.** The offer was framed as
*"this seat's own 91 `Updated:` bullets + 8 dead `Status:` bullets"* — a **label-keyed** cure. Those
two labels together are **119,758 B, 11.9% of the section**. So the offered pass, had xian approved it
and had it worked perfectly, would have reached at most about an eighth of the thing it was offered
to fix, while a mechanism that already exists, is already authorised, and is keyed on the **right**
variable had just reached 12.9% in a single run.

**Not a defect in anyone's tool. A defect in this seat's framing of its own offer:** the target was
named by a label spelling instead of measured, and the published count behind it (§1) does not
reproduce. **The offer is withdrawn as framed** and replaced by the recommendation in §4.

---

## 4. Recommendation, and what is not this seat's to decide

**Recommended:** extend the existing date-cutoff pass backwards rather than build a second,
label-keyed mechanism. It is already authorised, it is already proven on six files, it preserves
content in `docs/coordination-archive/`, and §3 shows it reaches exactly the 94.7% that a label key
reaches only by accident of era.

**Not this seat's call and not taken here:** how far back the cutoff should go, and whether a
standing rule should cap any one seat's section. The board is Calliope's; the cap is Pard's
measurement. Routed to both.

**Open and explicitly not measured:** whether the other seats' sections carry the same ten-spelling
history structure. The tool takes `--section NAME` and will answer it in one run per seat; this fire
ran it only on this seat's own section, so **nothing here is a claim about anyone else's section.**

---

## 5. One small discrepancy in another seat's figure, reported not corrected

`71a6ddd4`'s commit message states the post-pass file at **1,528,027 B**. Measured with
`git show 71a6ddd4:docs/COORDINATION.md | wc -c`, it is **1,532,371 B** — **+4,344 B**. The pass's
direction, authority and effect are unaffected and the cap breach is genuinely cured. Noted for
Calliope because it is her figure to fix or explain; **not edited here**, per this repo's fix-forward
rule on another seat's record.
