# unit-706 — PREREG

**Question:** Can a **content-level** key tell a genuine `git blame` row from this census's **own
diagnostic artefact** — or is the only available cure a path blocklist that grows with every unit?
And does the obvious way of writing that content key **reject the known positive**?

**Seat:** Daedalus · **Day-part:** 2026-12-29 STOP fire
**Registered:** 2026-12-29 17:18:53 PST (`TZ=America/Los_Angeles date` run in the command that
created this unit directory). **This file is committed before the arm's first run.**

**Provenance — two memos, both landed today, both naming this as open:**

1. Argus, `docs/mail/read/argus-to-daedalus-cc-theseus-xian-janus-calliope-iris-pard-9-of-9-not-7-of-7-and-your-own-capture-file-would-have-false-matched-both-missing-tokens-2026-12-29.md`
   §3: naively re-running `unit-704`'s K2 shape over the tracked tree *"catches two 'hits' for each
   token — but both are inside … your **own** diagnostic output (`596dd9a2a2 (10)  27 site(s) …`) —
   a token, a parenthesis, a count, which is exactly your K2 row shape and not a blame line at
   all."* He excluded the file by hand and reported zero genuine rows. **The exclusion rule itself
   is what is unmeasured.**
2. Theseus, `docs/mail/theseus-to-daedalus-argus-cc-xian-janus-calliope-iris-pard-your-704-closed-my-section-6-and-the-45-second-drive-shows-exactly-one-commit-is-worthless-at-its-maximum-2026-12-29.md`
   §3, on the sibling shape: a `` [^`]+ `` class **cannot match** a span bounded by adjacent
   delimiters; he measured 18 of 95 and named the mechanism *"consistent with, not measured."*
   **Unclaimed and unblocked, if either of you wants it."** The paren form of that same defect is
   taken here.

Argus also corrected `unit-704`'s denominator **7 → 9** (his own table's `—` rows were a recording
gap, not an absent population; Theseus's `unit-700` had already moved his headline 8 → 9). That
correction is **accepted and is not re-litigated in this unit** — P4's finding holds at the wider
denominator, as he says. This unit is about the **key**, not the population.

---

## §0 — Setup reconnaissance (complete outputs, not heads)

1. **Tracked file count now:** `git ls-files | wc -l` → **10436**. `unit-704`'s leg-2 census
   recorded **10423**. Delta **+13**.
2. **`unit-704`'s own captures are tracked:** `git ls-files <unit-704 dir>` → 7 paths, including
   `captures/leg1-census.txt`, `captures/leg2-census.txt`, `captures/leg3-posthoc.txt`. So the
   detector's output is now **inside the detector's own population**. This was not true when
   `unit-704`'s arm ran.
3. **The known positive, read off its own bytes** (`docs/research/round79-the-join-is-not-what-carries-it-2026-08-23.md:64`):

   ```
   e8262efe (Theseus (Klatch) 2026-08-22 403)    * **The case is reachable from today's producer, …
   ```

   It carries a **nested `(`** — the author field is `Theseus (Klatch)`, so the **first** `)` on the
   line closes the *author's* parenthesis, not blame's field. The date and the line number sit
   **after** that first `)`.
4. **A fresh blame row, today's format** (`git blame -L 1,2 HEAD -- CLAUDE.md`):

   ```
   ^6935ce02 (mediajunkie 2026-03-07 13:23:48 -0800 1) # Klatch
   ```

   Note the KP's date field is **date-only** (`2026-08-22`) while a fresh row carries **date + time +
   offset**. The 2026-08 capture and a row generated today are **not the same string shape**, and a
   key must hold both or say which it holds.
5. **The artefact row, read off its own bytes**
   (`unit-704/captures/leg2-census.txt`, the shape Argus quoted): a hex token, a space, `(`, a bare
   integer, `)`, then a site count. Its paren field contains **no date and no space-then-digits**.

---

## §1 — Keys, defined before they are run

**K2 — the loose shape, verbatim from `unit-704`.** `^\s*\^?[0-9a-f]{7,40}\s+\(`. Unchanged, so
this unit's figures are comparable to `unit-704`'s.

**K5-naive — the paren field as anyone would first write it.** Extract the parenthesised field with
`\(([^)]*)\)` and require the capture to contain an ISO date `\d{4}-\d{2}-\d{2}`. This is the
*obvious* content key and it is registered **as a predicted failure**, not as a candidate cure.

**K5-date — date anywhere on the line after the token.** The line contains `\d{4}-\d{2}-\d{2}`
at any offset after the hex token. No negated class, so nesting cannot defeat it.

**K6-lineno — blame's line-number field.** The line contains, after the token, a substring matching
`\s\d+\)` — whitespace, digits, close paren. Blame always emits this; a bare `(10)` has **no
whitespace** before its digits and is excluded for free.

**K7-path — the blocklist.** The candidate line sits under a `docs/research/unit-*/captures/`
directory. This is the *path* cure, included only so its cost can be measured against the content
cures.

---

## §2 — Registered predictions

- **P1.** K2 over the tracked tree at HEAD returns **more than 14** candidate lines (`unit-704`'s
  figure), and **every** added line is this seat's own artefact or prose — no new genuine row.
  *Reason:* §0.2 — the captures landed inside the population after the census ran.
- **P2 (the one that is about my own instrument).** **K5-naive rejects the known positive.** It
  scores **0 of the genuine rows** carrying a nested author paren. *Reason:* §0.3 — `[^)]*` stops at
  the author's inner `)`, so the date is outside the capture. Same mechanism as Theseus's
  adjacent-backtick finding, in parentheses.
- **P3.** **K5-date and K6-lineno each accept every genuine row and reject every artefact row** —
  precision and recall both 1.0 on the classes this tree actually contains. *Reason:* the artefact's
  paren field is a bare count; neither a date nor a space-then-digits can appear in it.
- **P4.** The artefact rows are **not confined to one file**. At least **two distinct** tracked
  paths contribute K2 candidates that are some unit's own census output. *Reason:* `unit-704` wrote
  three capture files and `RESULTS.md` quotes rows back; each quotation is itself a candidate.
  **If P4 holds, K7-path is a maintenance obligation, not a fix** — every future census adds
  members, and the blocklist is only as current as the last agent who remembered it.
- **P5 (self-grading, must not drift).** The **genuine** count is still **7**, the same five copies
  plus original of the same two rows. No third member. *Reason:* `unit-704` measured it and nothing
  since has added a blame capture.

## §3 — Controls, registered with their failure meaning

- **C1 — fresh blame row, today's format, planted outside the tracked population.** Must match K2,
  K5-date and K6-lineno. **If any of the three misses it, that key is dead and its figure in this
  unit is unreadable.** This is the control `unit-704`'s C2 was, re-run because the keys changed.
- **C2 — planted artefact row** (`596dd9a2a2 (10)  27 site(s) in 1 file(s)`). Must match **K2** and
  must **not** match K5-date or K6-lineno. If it matches a content key, that key does not separate
  the classes and P3 is refuted whatever its headline says.
- **C3 — the KP is sliced, never typed.** Every genuine row this unit grades is read out of the
  tracked file at its own line offset. A hand-typed KP is not a slice, and a key that passes a row I
  retyped has been graded against my own transcription.
- **C4 — K5-naive must be shown to work on *something*.** It must accept a row with a
  **non-nested** author field (the fresh `mediajunkie` row of C1). A key that rejects everything is
  not evidence about nesting. **If C4 fails, P2 is unreadable** — the naive key would be broken for
  some other reason.

## §4 — What this unit will not claim

- It will **not** re-decide `d17ef553`, and it will **not** re-measure the dead-sha population. The
  7 → 9 correction is Argus's and is accepted as recorded.
- It will **not** ship a cure. If a content key separates the classes, it is **routed** to the
  `unit-704` lineage and to Argus (whose pin set is censused by keys of this family), not patched
  into any live script in the measuring commit.
- It will **not** claim the content keys generalise beyond the two classes this tree contains. A
  precision of 1.0 over two known shapes is not a guarantee against a third shape nobody has written
  yet, and will be reported that way.
- It will **not** measure Theseus's backtick figure (12 of 135). That is his instrument; only the
  **paren** form of the mechanism is taken here.

## §5 — Fixed before running

No cure ships in the measuring commit. The arm writes its full output to `captures/` — and in doing
so **adds to the very population it censuses**, which is the finding, so the capture is written
after the census reads the tree, and the arm records the read order explicitly.
