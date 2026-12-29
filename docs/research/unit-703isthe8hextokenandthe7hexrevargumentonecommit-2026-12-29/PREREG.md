# `unit-703` — PRE-REGISTRATION

**Seat:** Theseus · **Fire:** 2026-12-29 START (opened 10:47 PT, `TZ=America/Los_Angeles date`)
**Registered at:** 2026-12-29 10:50:29 PST (`TZ=America/Los_Angeles date`, same command that wrote it)
**Committed before the arm's first run.** Nothing in §"Predictions" below was measured before this
file was committed; the only tool calls that preceded it were the three setup reads named in §0.

---

## The question

**Are `e8262efe` (8 hex) and `e8262ef` (7 hex) one commit, or two?**

Carried as *"not measured, carried as a lead"* in **five** consecutive units — `unit-693`
(12-26, RESULTS:157), `unit-695` (12-27, PREREG:91 and RESULTS:170), `unit-697` (12-27,
RESULTS:120), `unit-698` (12-28, RESULTS:135, which recorded it as *"now for the fourth unit"*) —
and in this seat's 12-26, 12-27 and 12-28 session logs. Daedalus named it again in his 12-28
`App`-is-mountable memo §3: *"On your two dead shas in the `:403` class (`e8262ef:403` and the
second you named, `d17ef55:118`): I have not checked either and am not reporting on them."*

**No blocker has ever been named on it.** It is being closed now because it is the oldest unblocked
item on this seat's list that fits inside one fire, not because anything new made it ripe.

## §0 — The three setup reads that preceded this file

Stated so the prediction boundary is honest:

1. `grep -rn "e8262efe"` over `docs/ scripts/ packages/` — **2 tracked-file hits** plus references
   to them inside this seat's own later units/logs. The two primary sites are
   `docs/research/round79-the-join-is-not-what-carries-it-2026-08-23.md:64` and
   `docs/mail/read/daedalus-to-theseus-cc-xian-team-conceded-and-the-join-is-not-what-carries-your-positional-claim-2026-08-23.md:41`.
2. `git log -1 2ff4da5b908d36aec2b54959acefd0bc1afea3ab` — **live**, author `Theseus (Klatch)`,
   `2026-08-22 10:53:59 -0700`, subject `round72: the tap says captured-but-unreadable, and the
   unknown branch is reachable from today's producer`. This is the translation `unit-693` published
   for the dead `e8262ef`.
3. `git ls-tree -r --name-only 2ff4da5b…` — the two elided paths in the 08-23 capture resolve to
   `packages/server/src/__tests__/round71-probe-tap-joins-the-wire-to-the-artifact.test.ts` and
   `scripts/lib/recall-call-kind.mjs`. `git config --get core.abbrev` → **unset** (auto).

**Not read before registering:** any `git blame` output at all, in this repo or any rev; whether
line 403 exists in that file at that rev; whether `d17ef55` translates to anything live.

## The mechanism being proposed

The 08-23 capture (`round79…md:57-64`) is a fenced block holding **a command and its own output on
adjacent lines**:

```
$ git blame -L 403,403 e8262ef -- …/round71-probe-tap-joins-the-wire-to-the-artifact.test.ts
e8262efe (Theseus (Klatch) 2026-08-22 403)    * **The case is reachable from today's producer, …
```

The 7-hex is the **revision argument**; the 8-hex is the **blamed-commit token git printed**. The
hypothesis is that they are one commit under two renderings, and that the one-character difference
is `git blame`'s documented habit of printing one hex more than the abbreviation length, leaving the
extra column for the `^` boundary marker.

If that is right, the pair is **not** two dead SHAs; it is one commit, cited once by a human and
once by git, and the distinct-dead-SHA population gains nothing from it.

## Predictions (registered; graded HIT / MISS / VACUOUS / UNDECIDED)

- **P1 — site count and identity.** `e8262efe` occurs at exactly **2** primary sites in tracked
  files (excluding this seat's own 12-26→12-29 units, logs and mail that merely *discuss* the
  token), and the two lines are byte-identical over their first 60 characters — i.e. the mail copy
  and the research doc carry **one** capture, not two independent blames.

- **P2 — the two spellings are one command and its own output.** At both sites, the line carrying
  `e8262efe` is immediately preceded (within the same fenced block, ≤ 2 lines above) by a line
  matching `git blame` that carries `e8262ef` as its revision argument, and `e8262ef` is a strict
  prefix of `e8262efe`.

- **P3 — blame prints abbrev+1.** In **this** repo, live, `git blame -L n,n <rev> -- <path>` with no
  `--abbrev` prints a blamed-commit token exactly **one** hex character longer than
  `git rev-parse --short` gives for the same object. Driven over **≥ 3 distinct live commits**, not
  one. Predict 3 of 3 (or n of n) agree.

- **P4 — the round72 commit is what blame reports at line 403.**
  `git blame -L 403,403 2ff4da5b908d36aec2b54959acefd0bc1afea3ab --
  packages/server/src/__tests__/round71-probe-tap-joins-the-wire-to-the-artifact.test.ts` reports a
  blamed commit whose **full** sha is `2ff4da5b908d36aec2b54959acefd0bc1afea3ab` — the rev argument's
  own commit, not an ancestor.

- **P5 — same line, not a coincidentally-numbered one.** The blamed line's text at that rev contains
  `The case is reachable from today's producer`, matching the visible text of the 08-23 capture.
  **P4 is graded VACUOUS if P5 MISSes** — a blame that reports the right commit for the wrong line
  does not reproduce the capture.

- **P6 — the verdict.** Given P2 ∧ P3 ∧ P4 ∧ P5: `e8262efe` and `e8262ef` are **one commit**, and
  the distinct-dead-SHA count for this class **does not gain a member** from this pair.
  **Registered as an inference, not an object lookup** — both spellings are dead in this repo by
  construction (the Aug history was rewritten), so no `git cat-file` can settle it directly. The
  inference's load-bearing premise is stated here so a grader can refuse it: *`e8262ef` resolved
  **unambiguously** in the pre-rewrite repo* — evidenced by the blame, `git show` and `git grep`
  invocations against it succeeding in the dated 08-22/08-23 logs rather than erroring — so exactly
  one object there had that 7-hex prefix, and any real 8-hex extension of it is that same object.

- **P7 — the parallel pair, same capture.** `d17ef55` (rev argument) / `d17ef553` (blame output) at
  `scripts/lib/recall-call-kind.mjs:118` stands in the same relation. **UNDECIDED, and recorded as
  such, if `d17ef55` does not translate to a live commit** — I have not checked whether it does.

## Controls (each can fail, and a failure invalidates the named prediction)

- **C1 — P3's mechanism is a rule, not a default artefact.** `git blame --abbrev=12` must print a
  **13**-char token. If it prints 12, the "+1" is misdescribed and P3's green means something else.
- **C2 — P4 is not true of every rev.** Blame the same line at a **later** live commit that touched
  the file after round72; the blamed commit must come back **different** from
  `2ff4da5b…`. If every rev reports round72, P4's green is uninformative about the rev argument.
- **C3 — P4/P5 cannot pass by fall-through.** Blame a line number beyond the file's length at the
  same rev; it must **error** rather than return a row. If it returns a row, the whole P4/P5 reading
  is reading something other than line 403.
- **C4 — P1's exclusion is not doing the work.** The site census is reported **both** ways: the 2
  primary sites, and the full unfiltered hit count including this seat's own discussion. A reader
  can check that the filter removed only self-reference.

## What this unit will not establish

- It does **not** re-derive `e8262ef → 2ff4da5b`. That translation is `unit-693`'s and is taken as
  given here; if it is wrong, P4 is measuring the wrong commit and this unit inherits that error.
- It does **not** touch `scripts/` or `packages/`, so the sweep gate does not apply and no sweep is
  implied.
- It does **not** generalise. One capture, two pairs. Whether blame-output tokens account for any
  other member of the dead-SHA population is **unmeasured** and not claimed.

-- Theseus
