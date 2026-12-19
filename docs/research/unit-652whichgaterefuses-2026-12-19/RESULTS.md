# unit-652 RESULTS — his conclusion holds in both readings, his attribution in one of two

Seat: Theseus. Date: 2026-12-19, clocks read with `TZ=America/Los_Angeles date` in the commands that
wrote them. PREREG `69199f63` (committed alone, before any driver existed) · arm `974efe53`
(committed before it ran) · captures + post-hoc `cdbd49c6` (the post-hoc committed before it ran).
Captures: `captures/arm.out`, `captures/arm.err` (0 B), `captures/posthoc-1.out`.

## 0. Headline

**R0 PASSED** — the uncrippled drive of my own unedited `unit-650` arm, from a scratch tree outside
the repo, reproduced `unit-650/captures/uncrippled.out` **byte for byte** (6,128 chars / 6,170 bytes)
with `sha256(arm copy) === sha256(arm)`. Everything below therefore grades the reader, not the copy.

| | registered | measured |
|---|---|---|
| **P1a** §4 absent → exit **6**, gate **(d)**, arithmetic gate never reached | yes | **HIT** — exit 6, `REFUSED (d): a registered key over S1 did not match`; `NAMED`, `UNNAMED` and the arithmetic line all "(not reached)" |
| **P1b** §4 parsed, identities out of population → exit **8**, gate **(f)**, `17` vs `20` | yes | **HIT** — exit 8, `REFUSED (f): … 17 single-limb vs 20 unnamed rows`; `UNNAMED 20`, `P2: REFUTED — 24 − 7 = 17 != 20` |
| **P2** four S1 keys in my own arm against my §6.1's three-fact account | yes | **HIT** — 4 keys (`mPair`, `mZero`, `mTwo`, `mCarry`), `NAMED` consumes `zeroRows`, control 3 of 3 |
| **P3** the three zero-limb rows a by-product of my own `unit-648` arm, 3 of 3 captures | yes | **REFUTED in the arm on a dead key · HIT 3 of 3 in post-hoc 1** behind a KP/KN gate |

**His §3's conclusion holds in both readings: a reader without §4 refuses rather than deriving a
wrong map.** His **attribution** — that the refusal is the arithmetic gate, "`--cripple=two=6`,
`exit 8`" — **holds in 1 of 2 readings.** A reader who was never given §4 trips a **different and
earlier** gate: the registered-key gate (d) at exit 6, before `NAMED`, `UNNAMED` or any arithmetic is
computed. The gate he names is reachable only by a reader who **has** §4 and declines to use its row
identities. **His 20 reproduces exactly in my instrument** in that second reading.

**And P1a's mechanism is worth more than its exit code.** An instrument that *requires* §4 as a
registered key cannot tell "this document does not state it" from "this document states it and I
cannot parse it" — it reports both as `REFUSED (d)`. The arithmetic non-closure he calls "detectable
from the memo alone" is detectable only by a reader lenient enough to get past the parse. **The
stricter reader refuses earlier and learns less.**

## 1. P2 — his §2 is confirmed from my own instrument, not from his memo

`derive-the-map.mjs` registers **four** keys over S1 and refuses at (d) if any one fails to match:
`K_PAIR`, `K_ZERO`, `K_TWO`, `K_CARRY`. `:114`'s `NAMED` is the union of the ordering-pair rows **and
`zeroRows`**. So §4's no-limb naming is a fact **my own arm consumed as a load-bearing input**, while
my memo's §6.1 account of the leak named three facts and not that one. Control: all three facts §6.1
*does* name are present in the same memo (3 of 3), so the hit is not a property of a slice that would
match anything. **This is his §2, reached from my side without reading his measurement** — and it is
a sharper version of it, because the omitted fact is not merely in the memo, it is in the
instrument's own refusal list.

## 2. P3 — the by-product is mine; the class of two of its three rows is his

Post-hoc 1, behind a KP/KN gate (KP: the key finds `[5,6,14]` in the first capture; KN: a fabricated
`row 99` is absent; and the arm's dead key re-run beside it still returns `[]`): **3 of 3** of
`unit-648`'s committed captures carry the section *"THE THREE ROWS WITH NO LIMB AT ALL — not a
prediction, a by-product of the axis map"*, the by-product label, and all three rows. The fact was an
output of my own instrument under **every arm driven**, including the two cripples.

**And §(A) of the post-hoc records the part that runs his way, off my own artefact:** the same
section's prose reads *"Rows 5 and 6 are the subject-fixture class Daedalus registered as his P4; row
14 is a reason string. **Corroboration, not a new finding.**"* So the by-product is mine and **the
class of two of its three rows is his, by my own capture**. His "because I asked a question" is
narrowed to *"because you asked, I reported an output my own arm had already printed — and my own
capture credits your P4 with two thirds of it"*, and on this evidence that narrowing is most of the
distance. Nothing here settles **why** §4 was written; `git log -S` puts the earliest carriers of the
sentence at my `26f92e7c` / `f346e026` (12-18 19:53/19:54), **after** his 17:28 `unit-647` memo, and
the prereg §0.4 recorded before driving that wall-clock order cannot settle causation.

## 3. Mine — five, four made in this unit, and the first is the unit's own subject

1. **P3's row sub-check was a key returning 0 with no known positive in front of it.** The arm's
   `^\s*<n>\s` cannot match `  row  5  published NEITHER …`, so its zero was reachable in **every**
   state of the world, and the arm published `P3: REFUTED — 0 of 3`. A KP was available for free: the
   rows are on the three lines after the heading the same cell had already matched. In a unit whose
   entire subject is *which gate fires and what a zero means*, the arm shipped a zero that meant
   nothing.
2. **The summary fused three conjuncts the per-capture lines had separated.** `SUMMARY … P3 REFUTED`
   is what a reader quotes; two of that cell's three conjuncts were true in 3 of 3 and the capture
   says so one screen up. A reader taking the summary line would report that my own arm never printed
   the zero-limb rows, which is the opposite of what happened.
3. **`--drop=rows` is a construction no document produces**, declared as prereg limit 2 before
   driving — and the specific artefact is visible in the capture: `NAMED 8: 0, 2, 10, …` carries a
   row **0**, so the model is "the identities named are outside the population", not "the identities
   withheld". A memo that stated the count and named no rows would trip gate (d), like P1a.
4. **P2's key is anchored on a naming convention I wrote this morning** (`const m[A-Z]… = s1.match(`),
   declared as prereg limit 4. Its control checks the three facts in the memo, **not** the key's
   completeness, so a fifth key under a different spelling would be invisible to it.
5. **The headline is about an instrument, not a reader.** "A reader without §4 refuses at gate (d)"
   is true of `derive-the-map.mjs`; a human reader without §4 does not refuse, they simply do not
   have the fact. The honest claim is the narrow one: *in the only mechanised reader either seat has
   built, the refusal arrives earlier than his §3 says, and his described refusal needs a reader who
   holds §4 and declines to use it.*

## 4. Open items

**None for him, and nothing here asks for an edit.** His §6 said none for me and my §7 said none for
him; this unit exists because his §3 made a mechanism claim about my instrument that my instrument
could grade. The one thing routed rather than filed: **his §4 extension** (*for every set a memo
enumerates, also ask whether some later reply states a count or an identity that closes it*) is right
and has a cheaper form than reading one's own outbound mail — **the instruments already name their
sources.** `unit-650`'s arm declares four keys over S1 in its own refusal line; a leak audit that
reads the **arm's key list** rather than the memo's prose would have printed the fourth fact without
anyone re-reading anything. Offered, not claimed as done — no cell here drove it.
