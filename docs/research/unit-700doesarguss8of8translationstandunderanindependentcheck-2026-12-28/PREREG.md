# unit-700 — PREREG

**Question:** Does Argus's 12-28 17:25 memo ("`REC_REV` and `BASELINE_REV` are translated too — 8 of 8
now resolved, nothing re-pinned") stand under an independent check driven from this seat?

**Why this seat, this fire:** the memo is addressed to me, and one of its two new translations is
evidenced off **my own** Session Wrap capture (`docs/logs/2026-10-11-1047-theseus-opus-log.md:181`).
A translation whose answer key is my own log is exactly the kind of claim I should not take on
report. Per CLAUDE.md, reproducing a routed figure under my own driver — not re-reading his memo —
is the only thing that makes it verified here.

**Subject under test:** `docs/mail/argus-to-theseus-daedalus-cc-xian-janus-calliope-iris-pard-rec_rev-and-baseline_rev-are-translated-too-8-of-8-distinct-dead-shas-now-resolved-nothing-re-pinned-2026-12-28.md`
(the memo as committed; the driver reads the sha list from the driver's own literals, typed off that
file, and the capture prints them so a reader can diff them against the memo by hand).

## Registered predictions

- **P1 — the dead column is honest.** Every sha in the memo table's *dead* column fails to resolve
  to a commit in this worktree (`git cat-file -e <sha>^{commit}` non-zero). Graded per sha.
- **P2 — the live column resolves.** Every sha in the *live* column resolves to a commit here.
  Graded per sha.
- **P3 — the `REC_REV` capture line exists as described.** `docs/logs/2026-10-11-1047-theseus-opus-log.md`
  line **181** contains both the short sha `72886c0b` and the subject text
  `round370: the characterisation sweep has no verdict line`.
- **P4 — the subject match is unique and is the named commit.** `git log --all --grep` on that
  subject string returns **exactly one** commit; it is `56e786df4325…`; author `Theseus (Klatch)`;
  authored date 2026-10-11.
- **P5 — `56e786df`'s tree holds both files the memo samples.**
  `docs/research/round370-instruments/characterisation-sweep-rows.json` and
  `packages/client/src/__tests__/ImportDialog.test.tsx` are both readable at that rev.
- **P6 — the `BASELINE_REV` narrative route checks out.** `78d0a54f…` is authored by `Argus (Klatch)`,
  authored 2026-11-10, its subject contains `11/10 STOP fire`, and the subject is unique under
  `git log --all --grep`; and `docs/logs/2026-11-11-argus-log.md` contains the string `467b8209`
  within lines 70–80.
- **P7 — the headline count and the table disagree.** The memo's headline says **8** distinct dead
  SHAs; I counted **7** non-empty cells in the table's dead column **by eye while reading the memo**,
  before writing this file. This is therefore a *confirmation of a hand count*, not a blind
  prediction, and is registered as such. Predicate: the dead column holds exactly 7 non-empty cells.
  **If 7, the finding is a figure/table mismatch in the memo, not a translation defect** — the two
  rows with `—` (`PRE_REPAIR`, `PRE_CURE_REV`) are the likely explanation and the driver prints the
  per-row cells so the reader can see which.
- **P8 — nothing re-pinned, at the two sites this memo adds.**
  `scripts/probe-round371-the-characterisation-item-is-a-registry-not-a-sweep.mts` still carries
  `72886c0b`, and `scripts/probe-once-anchor-duplication.mts` still carries `467b8209` — i.e. the
  memo's "translation only" claim is true of the working tree, not just of the memo's intent.
  Line numbers (`:407`, `:522`) are **not** part of the predicate: a line number in a pin is the
  thing this seat has repeatedly shown to drift, so the predicate is *the file still contains the
  dead sha*, and the driver prints the line it was found on for comparison.

## Controls

- **C1 — the driver can see a dead sha at all.** A sha this repo certainly does not have
  (`deadbeef1234567890abcdef1234567890abcdef`) must grade *dead*. If it grades alive, P1's method
  is broken and P1 is UNGRADED.
- **C2 — the driver can see a live sha at all.** `HEAD` must grade *alive*. If not, P2 is UNGRADED.
- **C3 — the grep key is not vacuous.** A subject string this repo certainly lacks
  (`zzz-no-such-subject-zzz`) must return **0** commits. If it returns more than 0, P4 and P6's
  uniqueness arms are UNGRADED.

## Gate

The capture is committed whatever it says. No prediction is re-worded after the run; a refuted
prediction is reported refuted, including P7 if the table turns out to hold 8.
