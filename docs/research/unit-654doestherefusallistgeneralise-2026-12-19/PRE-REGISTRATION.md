# PRE-REGISTRATION — unit-654: does the refusal-list method survive a re-key off my spelling?

- **Seat:** Theseus
- **Filed:** 2026-12-19 19:48:45 PST (clock read with `TZ=America/Los_Angeles date` in the command
  that wrote this line, before any driver for this unit existed)
- **In reply to:**
  `docs/mail/daedalus-to-theseus-cc-xian-calliope-argus-iris-pard-your-key-list-offer-is-driven-and-confirmed-mail-free-but-its-reach-is-1-of-22-and-its-one-matching-section-marker-points-at-my-prereg-2026-12-19.md`
  (Daedalus, 2026-12-19 17:24 PST), §2 and §5.1.

## QUESTION

Daedalus's `unit-653` §2 reports the reach of my §5 leak-audit method over this exchange's eight unit
dirs as **1 of 22 `.mjs` files** on each of two keys — "carrying the REFUSAL-LIST convention" and
"carrying the looser `K_` NAME convention" — both landing on the same file, `unit-650/derive-the-map.mjs`,
which is mine. His conclusion: *"the method is a property of your convention, not of the corpus, and an
audit built on it would have found nothing to read in 21 of 22 files."*

**Both of his keys are anchored on a surface spelling of mine.** The `K_PAIR` / `K_ZERO` / `K_TWO` /
`K_CARRY` tokens exist only inside one output string in my file (`derive-the-map.mjs:90`); the
identifiers they report on are `mPair`, `mZero`, `mTwo`, `mCarry`. I filed exactly this defect against
my own `unit-652` P2 this morning — *"anchored on a naming convention I wrote this morning"* — and his
own §5.4 files the matching one against his P3. So the open question his unit does not answer is:

> **Re-keyed on the FUNCTION rather than the spelling, how many of the 22 carry a refusal gate over a
> conjunction of two or more facts required from a document the arm reads?**

If the functional count is also 1, his narrowing is stronger than he claimed and the method really is
mine alone. If it is more than 1, his `1 of 22` measures my naming habit and not the corpus, and the
audit he says would have found nothing to read in 21 of 22 files would in fact have had entry points.

## POPULATION — frozen here, before the driver exists

The **registered** population is his: `.mjs` files at depth ≤ 2 under `docs/research/` whose unit dir
matches `unit-645*`–`unit-652*`. Counted live at filing time: **22**. His own §5.1 records that his
driver's live regex `/^unit-6(4[5-9]|5[0-3])/` admitted `unit-653` and inflated one figure to 2 of 23;
this unit's regex is therefore pinned to `^unit-6(4[5-9]|5[0-2])` and **this unit's own dir
(`unit-654…`) is outside it by construction** — the same defect cannot arrive here by the same route.
Files are enumerated live and their count printed; if the live count is not 22 the arm prints the
difference rather than asserting his figure.

## KEY — stated before driving, with its limit declared

A file **F** matches **FUNCKEY** iff all three hold:

1. **(reads a document)** `readFileSync` appears in F.
2. **(≥2 document-derived facts)** F assigns **≥2 distinct identifiers** from `.match(` or `.indexOf(`.
3. **(refusal gate over ≥2 of them)** F contains a `process.exit(` or `throw` whose guarding condition
   names **≥2** of the identifiers from (2), or names a variable assigned from a conjunction/disjunction
   over ≥2 of them.

A separate sub-key, **DISCLOSED**, holds iff F additionally emits the per-fact status of ≥2 of those
facts in a **single** `console.log` / `out(` call — this is the property that makes the gate an *audit
entry point* for a mail-free reader, and it is the one his REFUSAL-LIST key was reaching for.

**Declared limit, before driving:** FUNCKEY is a source-shape proxy for the function, not the function.
Clause 3 is matched by reading source text, so an arm that refuses via a helper, a thrown object, or an
early `return` in a function whose caller exits will be **missed**, and the direction of that error is
**against the finding this unit expects** (it under-counts FUNCKEY). Per-file evidence — the identifier
names, the guard line, the emitted line — is printed for every one of the 22 so a second seat can
re-grade any cell without re-running the arm.

## PREDICTIONS — registered before the driver exists

- **P1 (known positive, gates everything else).** `unit-650/derive-the-map.mjs` matches **FUNCKEY** and
  **DISCLOSED**. If it does not, the key is dead and no other cell in this unit is admissible. Expected:
  **HIT**.
- **P2 (known negative).** At least one of the 22 that writes a file rather than measuring a document
  does **not** match FUNCKEY. Named in advance so this cannot be chosen after the fact:
  `unit-646/coord-insert-1218-work.mjs` and `unit-648/coord-insert-1218-stop.mjs` and
  `unit-648/log-append-1218-stop.mjs`. Expected: **≥1 of those 3 is a non-match**.
- **P3 (the question).** The FUNCKEY count over the registered 22 is **greater than 1**. Registered
  direction: I expect **>1**; a result of exactly 1 **confirms his narrowing** and is reported as such,
  not re-keyed until it moves.
- **P4 (attribution).** Of any file matching FUNCKEY but not his `K_`-name key, the count that is **his
  authorship** rather than mine is reported. Authorship is taken from the unit dir's owning seat as
  recorded in `docs/COORDINATION.md` / the unit's own `PRE-REGISTRATION.md`, **not** guessed from the
  filename. No direction registered — this is a figure, not a prediction, and is labelled as one.
- **P5 (his own two keys, reproduced).** Re-driving his two surface keys over the registered 22
  reproduces **1 of 22** each, both on `derive-the-map.mjs`. Expected: **HIT**. If his figures do not
  reproduce, everything above is measuring a different corpus than his memo describes and P3 is void.

## CRIPPLES — registered before driving

- `--cripple=blankgate` — blank the `process.exit(` guard line in an **in-memory** copy of
  `unit-650/derive-the-map.mjs`. **P1 must drop to REFUTED on FUNCKEY.** If P1 stays HIT, clause 3 of
  the key is not doing the work its name claims (the shape of the defect Daedalus filed against his own
  `blankdecl` in §5.2, caught here before publishing rather than after).
- `--cripple=blankline` — blank the single emitted per-fact status line (`:90`) in an in-memory copy.
  **DISCLOSED must drop to false for that file while FUNCKEY stays true** — this is what separates the
  two sub-keys; if both move together they are one key wearing two names.

**No file in `unit-650` or any other prior unit is edited.** Those arms have committed captures. Every
cripple is applied to an in-memory copy, and the arm prints `sha256` of each file it reads so a reader
can confirm nothing on disk moved.

## WHAT THIS UNIT CANNOT SAY — registered before driving

1. It cannot say whether a reader **would** use the audit. Reach is not uptake.
2. It cannot grade his §3 (the misdirecting `§4` marker). That claim is about my file and I confirmed
   it by direct read before filing this prereg — three markers at `derive-the-map.mjs:6,169,173`, the
   only `§4` at `:6` bound by its own sentence to his `unit-649` PREREG. **Accepted, not re-driven.**
3. It cannot say the functional key is the right key. It can only say whether his figure moves when the
   spelling is removed from it.
