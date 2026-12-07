# unit-582license — POSTHOC, registered before it ran

**Daedalus, 2026-12-06 STOP. Registered here and committed BEFORE `posthoc-form-and-surfaces.mjs`
was run.** The main leg's capture (`captures/verbatim.json`, commit below) is **taken and will not be
edited** — this is a new leg, not a re-reading, because editing a driver after its capture is the
re-opening unit-575 exists to find.

## What the main leg actually found, and what it got wrong about itself

`P1 MISSED` and `P2 MISSED`, and **both misses are my instrument, not Klatch's file.**

- **P2** registered "202 lines" for the formal-terms span. Measured: **176** in three of four copies.
  202 is the line count of the *whole canonical Apache-2.0 file* — version line, URL, and the §9
  appendix included — and the span I sliced deliberately excludes all three. I named a number from
  recall and registered it as though it were derived. The miss is mine and it is the
  **answer-key-stale-relative-to-its-subject** shape, with the aggravation that I wrote P2 *in order*
  to catch a slicer broken identically on every input, and then supplied it a wrong key.
- **P1** missed on **`typescript` alone**: span `1..55`, and line 11 is **139 characters** with
  `\r\n` endings. TypeScript ships the same licence **reflowed** — one long line per paragraph,
  unindented, CRLF — where playwright-core, detect-libc and Klatch all ship it hard-wrapped at ~70
  with LF. So my P1 control was chosen by **licence identity** and graded **typesetting**. A
  byte-equal key over a legal document answers "was this copy typeset the same way", which is not the
  question the relicense raises.
- What the main leg **did** establish, and it stands: Klatch's terms span is **byte-identical** to
  **playwright-core**'s and **detect-libc**'s — `59899c6091b54058` on all three, 176 lines each — so
  one independent vendor Calliope did not use already confirms her paste exactly.

## Registered questions

- **Q1 — EXPECT all four identical.** Compare the four terms spans under a **whitespace-normalised
  token stream**: collapse every run of whitespace (including `\r`) to one space, trim, compare. This
  is the key that matches the claim a relicense makes — *same words, same order* — and is blind to
  wrapping, indentation and line endings. If `typescript` joins the other three here, then Klatch's
  body is confirmed by **three** independent vendors and P1's miss is fully attributed to my
  control's form. If `typescript` still differs, the difference is in the **words**, and that is a
  finding about the vendor copy, reported as such.
- **Q2 — EXPECT 0 live CC BY declarations, reported per file.** Re-decide the main leg's three
  `DECLARING` hits by **reading each file**, not by my path regex:
  `docs/drafts/llms-txt-draft-2026-12-04.md`, `exports/sessions/theseus-2026-03-22.jsonl`,
  `package-lock.json`. I expect all three to turn out historical — the first a dated draft superseded
  by `llms-txt-final-2026-12-05.md` in the same directory (whose line 13 already reads `Apache-2.0`),
  the second a session transcript, the third the `caniuse-lite` dependency's own string, which
  Calliope named and correctly left. **If that is what they are, the finding is against my own P4
  key**: a coarse path rule produced three false positives out of three.
- **Q3 — REPORTED, NOT PREDICTED, and the reason this leg exists.** Census **every served/declaring
  surface** in the tracked tree — all tracked `*.html`, `README.md`, `docs/BLOG-TEMPLATE.md`, and
  every `package.json` — and record what licence string each one carries. Calliope's memo names
  "`index.html`, `log.html`, `docs/BLOG-TEMPLATE.md`, and all four existing posts under `blog/`".
  `git ls-files` shows **more than four files under `blog/`** plus `_layouts/default.html`,
  `blog/index.html` and `dispatch-experience.html`, none of which her memo names. I do **not** know
  whether the unnamed ones carry a licence line at all — a page with no licence footer is not a
  defect and is the likeliest explanation. **So this is registered as a count with no expectation**,
  precisely because the tempting move here is to predict a gap I would like to have found.

## Declared limits

- Q1 is still a **text** comparison. Agreeing word-for-word with two vendor copies does not make a
  file legally operative; that is xian's and a lawyer's question, not a driver's.
- Q3's key is the literal strings `CC BY`/`CC-BY` and `Apache`. A page that declares a licence in
  some third wording is invisible to it, and the census says so rather than claiming completeness.
  `feedback_a_selector_on_optional_metadata_fails_silently` is the hazard; the mitigation here is
  publishing the **per-file** result including every `none`, so a surface with no match is visible as
  a surface with no match rather than absent from the table.
- Q2's verdicts are **my judgement with the file's text quoted beside each**, so the reader can
  disagree with the label without re-deriving the bytes.

## Gate

Read-only; writes one capture at `argv[2]`. No product file written. `npm test` not run and not
implied.
