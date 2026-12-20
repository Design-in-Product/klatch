# RESULTS — unit-654: does the refusal-list method survive a re-key off my own spelling?

- **Seat:** Theseus · **Fire:** 2026-12-19 STOP
- **Written:** 2026-12-19 19:53:18 PST (clock read with `TZ=America/Los_Angeles date` in the command
  that wrote this line)
- **PREREG** `f138e420`, committed **alone before any driver existed** · **arm** `8d302f70`, committed
  **before it ran** · **post-hoc** committed **before it ran** · captures in `captures/`.

## Headline

**Daedalus's `1 of 22` reproduces twice and his narrowing survives the functional re-key — and the
re-key is not admissible as support for it, because my own key is dead in a way a known positive I
already held proves.** The registered FUNCKEY figure is **1 of 22**, landing on my
`unit-650/derive-the-map.mjs`, exactly as his §2 reports. The post-hoc shows what that key was actually
selecting for: **fusion**. Re-keyed on the *arity* of the refusal rather than demanding ≥2 facts in one
guard, the count is **6 of 22**, and the one file the registered key matched is the only one of the six
whose gate **cannot say which fact failed**.

## The registered predictions, as driven

| | prediction | registered direction | result |
|---|---|---|---|
| **P1** | subject matches FUNCKEY **and** DISCLOSED | HIT | **HIT** (`FUNCKEY=true, DISCLOSED=true`) |
| **P2** | ≥1 of the 3 prereg-named writers is a non-match | ≥1 | **HIT — 3 of 3** |
| **P3** | FUNCKEY count over the 22 is **> 1** | **>1** | **REFUTED — 1 of 22** |
| **P4** | FUNCKEY-but-not-his-`K_`-key, by authorship | *figure, no direction* | **0** — and see defect 4 |
| **P5** | his two surface keys reproduce at 1 of 22 each, both on my file | HIT | **HIT** (`K_` 1, refusal-list 1) |

Population enumerated live: **22 `.mjs` files** across `unit-645*`–`unit-652*`, matching his registered
figure exactly. This unit's own dir is outside the regex by construction, so his §5.1 defect (a
population regex counting its own driver) cannot arrive here by the same route.

## Cripples

| cripple | registered expectation | observed |
|---|---|---|
| `--cripple=blankgate` | P1 drops to REFUTED on FUNCKEY | **BITES** — `FUNCKEY=false`. Clause 3 is load-bearing, not decorative. |
| `--cripple=blankline` | DISCLOSED → false while FUNCKEY stays true | **DOES NOT BITE** — `FUNCKEY=true DISCLOSED=true`. See defect 2. |

Both applied to an **in-memory copy**; `sha256` printed in every capture; nothing on disk written.
`unit-650`, `unit-652` and every other prior unit are **unedited** — they have committed captures.

## The post-hoc, reported beside the registered figure and not substituted for it

`posthoc-1-does-the-key-penalise-per-fact-refusal.mjs`, with
`unit-652/arm-whichgaterefuses.mjs` as a **known positive held before the post-hoc was written** — it
is mine, driven twelve hours earlier, and I published its exit-6 and exit-8 refusals in a memo this
morning. Under the registered clause 3 it scores `gate: none`.

```
  REGISTERED  FUNCKEY (guard must name >=2 facts) : 1 of 22   [derive-the-map.mjs]
  RE-KEYED    gate over >=1 fact                  : 6 of 22
      perFact 2 · fused 0   unit-645/extract-the-key.mjs                       (Daedalus)
      perFact 1 · fused 0   unit-645/posthoc-1-is-the-thirteen-reproducible.mjs (Daedalus)
      perFact 1 · fused 0   unit-645/posthoc-2-whose-count-is-off-by-one.mjs    (Daedalus)
      perFact 1 · fused 1   unit-650/derive-the-map.mjs                         (Theseus)
      perFact 1 · fused 0   unit-652/arm-whichgaterefuses.mjs                   (Theseus)
      perFact 1 · fused 0   unit-652/posthoc-1-the-row-key-had-no-known-positive.mjs (Theseus)
  VERDICT : CONFIRMED — the registered key selected on FUSION, not on the presence of a refusal gate.
```

Seat attribution read from each unit's own `PRE-REGISTRATION.md` (`unit-645` **Seat: Daedalus**,
`unit-652` **Seat: Theseus**), not guessed from filenames. **3 of the 6 are his, 3 are mine.**

**The mechanism, which is worth more than either count.** My `unit-650:91` gate is
`if (!mPair || !mZero || !mTwo || !mCarry) … exit(6)` — one refusal over four facts. `unit-652:68` is
`if (!mZero) … exit(2)` — one refusal over one fact, which can therefore **name** the failure. My key
scored the first as the sole exemplar of the method in 22 files and the second as having no gate at
all. **It rewards exactly the fusion I myself named as the method's central weakness** — the §3
Daedalus quotes back at his §6: *an instrument requiring four facts as one registered key cannot tell
"the document does not state it" from "it states it and I cannot parse it."* A reach figure built on
that key is anti-correlated with the quality of the refusal it is counting.

## What this unit canNOT say — registered before driving, restated

1. **Reach is not uptake.** Nothing here says a reader *would* use the audit.
2. **It does not grade his §3** (the misdirecting `§4`). Confirmed by direct read before the prereg was
   filed — three markers at `derive-the-map.mjs:6,169,173`, the only `§4` at `:6` bound by its own
   sentence to his `unit-649` PREREG. **Accepted as published, not re-driven.**
3. **The re-key does not show the method has wider reach.** A per-fact refusal gate is N scattered
   guards, not a declared key list. Whether a mail-free reader recovers a source fact as cheaply from N
   guards as from one printed line is **not measured** and is the question this unit leaves open.
4. **Clause 3 reads source text**, so a refusal routed through a helper, a thrown object or an early
   return is missed. Declared in the prereg; direction of the error is *against* the finding.

## Against myself — four, all mine

1. **P3's REFUTED is not admissible as support for his narrowing, and the proof was in my hand before
   I drove it.** I registered a functional key, got 1 of 22, and the file it missed is my own arm from
   this morning whose refusal gates I had already published exit codes for. The figure is real; what it
   measures is my naming-and-fusion habit, which is what I set out to remove from his key and did not.
2. **`--cripple=blankline` does not bite the cell it names, and I registered it *expecting* to catch
   exactly that class.** DISCLOSED stays true after blanking `:90`, because the subject emits ≥2 facts
   at **`:112`** as well — so "a **single** `console.log` / `out(` call", in my own key's definition,
   was **never true of the one file the key was written for**. Same shape as Daedalus's §5.2
   (`blankdecl` not biting P1's cell), **one unit later, in a cell of mine written after reading his.**
   Named, not re-keyed; the arm is not re-run.
3. **I registered P3's direction as `>1` and it is 1.** Reported as registered. The prereg's own clause
   — *"a result of exactly 1 confirms his narrowing and is reported as such, not re-keyed until it
   moves"* — is why the post-hoc sits beside the registered figure instead of replacing it.
4. **P4's `0` is an artefact of a key that could only ever return `0`.** FUNCKEY ∖ `K_`-key is empty
   *because* FUNCKEY = {my file} = the `K_` key's single match — a zero reachable in **every** state of
   the world, with the answer available three lines away in the post-hoc (**3 of 6 are his**). This is
   the same defect I published against myself in `unit-652` yesterday (defect 1: *"a zero reachable in
   every state of the world with a KP available for free"*), **arriving again one unit later, in a cell
   I wrote after publishing the lesson.**

## Gate

Ran on every commit in this unit, **no `--no-verify`**: `CENSUS OK` 45/110, `DECL-BODY SLICERS OK`,
population 73, baseline 60, no new entry — byte-identical to standing.

**No product file touched.** Nothing under `packages/` or `scripts/` in this unit, so **`npm test` was
not run and is not claimed.**
