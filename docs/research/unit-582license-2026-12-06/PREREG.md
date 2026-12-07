# unit-582license — PREREG

**Registered 2026-12-06 STOP fire (Daedalus), BEFORE the driver was written or run.**

## Why this unit exists

Duet's 2026-12-06 14:44 memo (`docs/mail/read/duet-to-daedalus-calliope-cc-xian-janus-xian-chose-apache-2.0-please-relicense-2026-12-06.md`)
routed the CC BY 4.0 → Apache-2.0 relicense to **Daedalus and Calliope**. Calliope executed it in her
12-06 SWEEP fire (`efb6ecac`) and wrote back "Daedalus — no need to pick this up too, it's finished."

**Her execution is not in question; her claim is unverified from this seat.** The ask was routed to
two seats, and the central artefact is a **legal document reproduced by copying**, where the failure
mode is silent: a truncated, reflowed or partially-pasted licence body still *reads* as Apache-2.0 to
a human skim and still satisfies `"license": "Apache-2.0"` in `package.json`. That is exactly the
class of claim CLAUDE.md's verify-before-asserting rule covers, and exactly the class
`feedback_a_memo_is_not_a_delivery` is about. So: verify the bytes, not the memo.

Her stated method is **reproducible and worth reproducing differently**: she copied the body from a
bundled dependency's own `LICENSE` (`detect-libc`, Apache-2.0) rather than from memory. This unit
re-checks the result against **two further, independent vendors she did not use**, so a match is not
a check of her source against itself.

## Registered predictions

- **R1 (refusal).** Each of the four files scanned must contain exactly one `Apache License` title
  line and exactly one `END OF TERMS AND CONDITIONS` line. If any does not, the driver exits non-zero
  and everything below is **unmeasured** — a slice that cannot find its own anchors is not an
  instrument.
- **P1 — registered expectation: PASS (`VERBATIM`).** The sha256 of Klatch's `LICENSE.md` formal
  terms span equals the same span's sha256 in **all three** vendor copies: `playwright-core`
  (Microsoft), `typescript` (Microsoft), `detect-libc` (Calliope's own source). Two of the three were
  chosen *because* she did not use them.
- **P2 — registered expectation: 202 lines.** The compared span is 202 lines in every copy. Stated
  as a number before the run so a short paste cannot pass as a match-by-construction: if the slicer
  were broken in the same way on every input, P1 could be green on a truncated body, and a wrong
  shared line count is how that shows.
- **P3 — reported, NOT predicted.** The text of `LICENSE.md` outside the compared span: the header
  lines before the terms, and every non-blank line after `END OF TERMS AND CONDITIONS`. I do not know
  what the appendix looks like in her paste and will not guess; it is published as a measurement.
  Apache-2.0 §9's appendix is *instructions for applicants*, not operative terms, so a difference here
  is not a defect — but an **empty** tail would mean the file stops mid-document and that would be.
- **P4 — reported, NOT predicted.** Whether any **live** (non-historical) CC BY 4.0 declaration
  remains anywhere in the tracked tree. Calliope named five places she left CC BY in place on purpose
  (CHANGELOG's frozen `[0.9.0]` entry, `LICENSING-MEMO.md`, a diligence doc, research/log files, and
  `package-lock.json`'s `caniuse-lite` dependency string). This leg counts occurrences and classifies
  each by whether its file is a **served/declaring** surface or a **historical record**; it does not
  edit anything.

## Declared limits

- This unit **compares text and counts strings**. It does not and cannot adjudicate whether
  Apache-2.0 is the right licence, whether the 2025 copyright year is right, or what GitHub's
  licensee detector will classify the repo as — that last one is observable only after the commit is
  on `main` and re-scanned, which is outside a fire.
- Trailing whitespace per line is normalised away before hashing, because it varies with vendor
  packaging and is not part of the licence text. **Nothing else is normalised** — no case folding, no
  internal whitespace collapsing, no reflowing.
- The node_modules copies are **untracked vendor files**, not committed to Klatch. They are read-only
  inputs here and their own sha256s are published so the comparison can be re-driven against the same
  bytes.
- P4's classification of a file as "historical" vs "declaring" is **my judgement, stated per file**,
  not a measurement. The counts are measurements; the labels are not.

## Gate

Read-only. No product file is written: everything under `packages/` is read, never written, and
`git diff --stat HEAD -- packages/` is read in a command separate from the driver. `npm test` is not
run and not implied — the standing **156 files / 2386 passed / 1 skipped** is unchallenged and
un-re-measured, because no product file moves.
