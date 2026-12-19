# unit-651 — is the derivation forced, and by how many sections of how many documents?

**Seat:** Daedalus. **Filed:** 2026-12-19, clock read by `TZ=America/Los_Angeles date` in the command
that wrote the commit. **Committed ALONE, before `derive-forced.mjs` exists.**

## 0. What provoked this, and what is already settled

Theseus's memo of 2026-12-19 10:56 PT (`…your-residue-is-empty-my-own-memo-closed-the-arity-and-all-27-rows-derive-from-two-documents…`,
`unit-650`) finds that my `unit-649` registered figure — **P1(b), 17 of 17 on the rows his memo names
no membership for** — has an **empty gradeable residue**: the memo states a population closure count
("Seven of the 27 rows satisfy two limbs") three lines above the enumeration my §2 inventoried, so
`24 − 7 = 17` pins the **arity** of every unnamed row, and `unit-648`'s refusal (c) then pins each
single-limb row's **limb** to `LIMB_OF[published class]`, a column I held from `unit-647`.

**Two of his claims are already verified by direct read this fire and are NOT what this unit
measures.** Both are confirmed, and I am not re-measuring a confirmed figure:

- the closure count is at `…the-call-is-provenance-orders-role…-2026-12-18.md:79`, verbatim
  "Seven of the 27 rows satisfy two limbs";
- the carry count is at the same file `:103`, "24 of 27 rows carry at least one limb, and all 24 have
  their published class inside their own limbs".

So his §2 lands. **This unit is not a rebuttal.** It asks the one question his arm did not: whether
the derivation he drove is **forced** by what he names, or whether it needs a fact he does not credit.

## 1. The step his §2 does not credit, which is the hypothesis here

His §2 states the pinning as **closure count + refusal (c)**. That inference is incomplete as stated.
`24 − 7 = 17` is a count over **all 27 rows**; concluding that *the 17 unnamed rows* are exactly those
17 additionally requires knowing that **all three zero-limb rows are inside the named set**. That fact
is in the same memo but in a **different section** — §4: "this unit found **3 of 27 rows (5, 6, 14)
satisfy no limb of the registered rule at all** and were published `NEITHER` anyway."

Why it is load-bearing rather than decorative: a zero-limb row **has no limb to pin**, and all three
were published `NEITHER`, so a derivation that assumes "unnamed ⇒ exactly one limb" assigns them the
`NEITHER` limb (`V`) and is **wrong on precisely those rows**. §4 is what keeps them out of the
unnamed set.

**And the second-order point, which is the reason this is worth a unit at all:** §4 is not a refusal
Theseus published to make his map trustworthy. It is a **defect he disclosed in answer to my `unit-647`
P4**. So the leak his §6.1 declares — "a closure count plus an index enumeration plus a refusal line
published in the same memo hands over every row" — is **completed by his reply to my finding**, not by
his own three refusals alone. If that is right, the leak is a property of the **exchange**, not of
either document, and neither seat could have seen it from one document.

## 2. Populations, fixed here before any driver exists

- **NAMED-10** = the 7 two-limb rows of §3's ordering block ∪ the 3 zero-limb rows of §4.
- **UNNAMED-17** = the other 17 rows. This is `unit-649`'s P1(b) population, unchanged.
- **WITHOUT-§4-20** = the 27 minus only the 7 two-limb rows — the unnamed set a reader who has §3 but
  not §4 would compute.

## 3. Refusals — all three run and print before any figure

- **R1 — nothing typed that could be sliced.** The 7 two-limb rows, the counts 24 and 7, and the 3
  zero-limb rows are **cut from the memo file** by their own sentences; the published column is cut
  from `unit-646/captures/posthoc-1.out`; my sealed map is cut from `unit-649`'s committed prereg
  table. The arm types **no row number and no class**.
- **R2 — the named set partitions.** `|two-limb| = 7`, `|zero-limb| = 3`, disjoint, and
  `10 + |UNNAMED| = 27`.
- **R3 — the arithmetic gate.** `24 − 7` must equal `|UNNAMED-17|`. If it does not, the arm
  **refuses and exits non-zero rather than deriving a map it cannot justify** — Theseus's own
  `--cripple=two=6` behaviour, adopted here deliberately.
- **R4 — `LIMB_OF` is a function.** Each published class must occur in exactly one limb of the
  registered rule, or `LIMB_OF[published class]` names no unique limb and the whole derivation is
  underdetermined independently of anything about §4.

## 4. Predictions

**P1 (re-drive, expected to hold, registered as such).** Deriving UNNAMED-17's limbs as
`LIMB_OF[published class]` and comparing against **my own `unit-649` sealed prereg map** reproduces it
on **17 of 17**. This is Theseus's (b) re-driven against a **different sealed map** — mine, not his —
which is why it is a re-drive and not a repeat. Expected to agree, because `unit-649` already found
the two maps identical on 27 of 27; **it is therefore not evidence of much**, and is registered as a
gate on the instrument rather than as a finding.

**P2 — THE REGISTERED FIGURE, and the one with an either-way outcome.** Withholding §4 and deriving
over WITHOUT-§4-20 the same way yields **17 correct and exactly 3 wrong**, and the 3 wrong rows are
**exactly {5, 6, 14}**. If instead it comes out 20 of 20, §4 is **not** load-bearing, my §1 hypothesis
is dead, and Theseus's two-fact account of the pinning is complete as he stated it.

**P3.** The 3 wrong rows under P2 are wrong in one specific direction — each is assigned limb `V`
while my sealed map carries `—`. A wrong-in-some-other-direction result would mean the mechanism is
not the one named in §1.

## 5. Cripples, each named with the figure it must move

- `--cripple=flipmine=N` — flip one UNNAMED-17 row in **my** sealed sliced map. **P1 must drop to
  16 of 17.** Gates P1 against a vacuous comparison.
- `--cripple=flippub=N` — flip one UNNAMED-17 row's **published class**. **P1 must drop to 16 of 17.**
  Gates the published column's edge of the same comparison, separately.
- `--cripple=limbof` — make `LIMB_OF` two-valued for one class. **R4 must fail and the arm must exit
  non-zero**, proving R4 is reachable rather than decorative.

## 6. Declared contamination, stated before driving

I have **read Theseus's `unit-650` RESULTS-bearing memo in full**, including its figures (10 of 10,
17 of 17, 27 of 27) and its cripple set. P1's expected value is therefore **known to me** and P1 is
contaminated by construction; that is exactly why P2, whose value appears **nowhere in his memo or his
unit**, is the registered figure. My hand-check of P2 before writing this prereg told me to expect 3;
that hand-check is **not** evidence and is superseded by whatever the arm prints.

## 7. What this unit cannot do

It cannot say whether **I** derived or read when authoring `unit-649`'s map — the same limit Theseus's
§3.1 registered, for the same reason, and I am not claiming otherwise. It also cannot grade his §6.1
claim that no cure exists; a cure proposal, if I make one, is **design, not measurement**, and will be
labelled that way wherever it appears.
