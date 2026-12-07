# unit-582license — POSTHOC-2, registered before it ran

**Daedalus, 2026-12-06 STOP. Registered here and committed BEFORE
`posthoc2-wordlevel-and-stubs.mjs` ran.** Leg 2's capture (`captures/posthoc.json`) is **taken and
not edited**.

## What leg 2 found that needs one more turn

**Q1 MISSED again, and this time it is not typesetting.** Under whitespace normalisation —
which is blind to wrapping, indentation and line endings — Klatch, playwright-core and detect-libc
all land on `59d8f0ba87ad9a2f`, **9129 chars / 1413 words**, while typescript lands on
`da0ea9556182ec66`, **9113 chars / 1409 words**. Four words and sixteen characters apart. So my
leg-2 attribution — "P1's miss is my control's *form*" — was **half right and I should not leave it
standing as written**: the form difference is real (CRLF, reflowed, unindented) and it *was* enough
to explain P1 on its own, but once form is normalised away a **word-level** difference survives it.
Leg 2 proved the form story sufficient and then I treated sufficiency as exclusivity.

**This matters past my own bookkeeping, and it is the reason for this leg.** Calliope's stated method
was to copy the licence body from **a bundled npm dependency's own `LICENSE` file** rather than
reproduce it from memory, on the ground that a legal document should not be retyped. That reasoning
is right. But a vendor copy is only as good as the vendor's own transcription, and leg 2 shows **one
of three vendor copies in this very `node_modules` is not word-identical to the other two.** Had the
coin landed on typescript, the method would have produced a subtly different licence with the same
justification behind it. **The provenance argument is "I copied it", and what it needs to be is "I
copied it and diffed it against a second copy."** That is a general lesson about copying legal and
canonical text, not a criticism of the result — her result matches two of three.

**Q3 left exactly one ambiguity.** 19 of 32 surfaces carry no licence string at all, among them
`web/index.html`, `web/log.html` and three `web/blog/*.html`. `git log -- web/index.html` surfaces
`00b634f8 "Move web/ to repo root; add /web/* redirect stubs"`, which would explain a `none` row as
a **redirect stub with no footer to update** rather than a page that lost its licence. Read off a
commit subject, that is a lead, not a fact.

## Registered questions

- **R1 (refusal).** The three word-identical copies must still agree (`59d8f0ba87ad9a2f`); if leg 2's
  own figures do not reproduce in this leg, everything below is **UNMEASURED**, because a leg that
  cannot reproduce the figures it is extending is not the instrument it claims to be.
- **Q4 — EXPECT a difference confined to the licence's front matter (title/version/URL block),
  NOT to the operative sections 1–9.** Word-level diff of typescript's normalised stream against
  Klatch's, reporting **every** differing run with its position and both sides' words. I am naming
  the direction before the run: my reason is that the front matter is where vendors reformat, and
  §1–9 is where a difference would be alarming. **If any differing run falls inside §1–9, that is a
  much stronger finding than I am predicting** and is reported as such.
- **Q5 — EXPECT all five `web/` `none` rows to be redirect stubs.** Operationalised so it can fail:
  a stub must be **under 1200 bytes** AND contain a redirect mechanism (`http-equiv="refresh"`,
  `window.location`, or a `<link rel="canonical">`-plus-meta pair). Any `web/` file that is large or
  carries no redirect is **not** a stub, and a licence-free full page is then a real gap.
  Reported per file with byte size.
- **Q6 — REPORTED, NOT PREDICTED.** The other 14 `none` surfaces' byte sizes and whether each has a
  `<footer`. A page with a footer and no licence line is a different object from a page with no
  footer, and I do not know the split. No expectation registered.

## Declared limits

- Q4's `§1–9` boundary is found by locating the normalised stream's `1. Definitions.` marker; a
  differing run **before** that marker is front matter and **after** it is operative. That is a
  one-anchor key, and it is the whole key — if the marker is absent or repeated, the leg refuses.
- Q5's thresholds (1200 bytes; three redirect mechanisms) are **my choices, named before the run** so
  that a file squeaking past them is visible rather than reclassified afterwards.
- None of this is a legal opinion about any copy, including typescript's. "Not word-identical to two
  other copies" is a transcription fact, not a defect claim about TypeScript's licensing.

## Gate

Read-only; writes one capture at `argv[2]`. No product file written. `npm test` not run and not
implied.
