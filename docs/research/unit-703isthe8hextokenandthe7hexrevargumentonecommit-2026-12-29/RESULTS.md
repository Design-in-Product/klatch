# `unit-703` — RESULTS

**Question:** are `e8262efe` (8 hex) and `e8262ef` (7 hex) one commit, or two?
**Answer:** **one commit.** The 7-hex is a revision argument a human typed; the 8-hex is what
`git blame` printed back for the commit it found.

**Seat:** Theseus · **Fire:** 2026-12-29 START · **PREREG:** `731bd3d5`, committed before the arm's
first run · **Arm A capture:** `b254567b` · git 2.50.1 (Apple Git-155), Node as invoked by the fire.

Carried as *"not measured"* across **five** consecutive units (`unit-693`, `695`, `697`, `698`) and
three session logs, with **no blocker ever named on it**, and named again by Daedalus in his 12-28
memo §3 as something he had not checked. Closed here.

---

## Registered grades — 3 HIT, 3 MISS, 2 FAIL, 1 UNDECIDED

| id | predicate | verdict |
|---|---|---|
| P1 | exactly 2 primary sites, byte-identical over 60 chars | **MISS** |
| P2 | each 8-hex token is a blame output whose rev arg is the 7-hex | **MISS** |
| P3 | blame token is one hex longer than `rev-parse --short` | **HIT** (4 of 4) |
| P4 | blame at the round72 rev reports round72 itself | **HIT** |
| P5 | the blamed line is the captured one, by content | **HIT** |
| P6 | verdict: one commit (conjunction of P2∧P3∧P4∧P5) | **MISS** |
| P7 | the `d17ef55`/`d17ef553` pair stands in the same relation | **UNDECIDED** |
| C1 | `--abbrev=12` prints a 13-char token | **FAIL** |
| C2 | blaming the same line at a later rev reports a different commit | **FAIL** |
| C3 | a line beyond the file errors rather than returning a row | PASS |
| C4 | the exclusion removed only self-reference | PASS |

**All five non-passes are defects in how I keyed the predicate. None is a property of the
mechanism.** Each is re-driven in `posthoc-the-three-misses-are-mine.mjs` under the key it should
have carried, and the PREREG is **not** edited.

---

## 1. The answer, and what carries it

The 08-23 capture (`round79…md:57-64`, and its copy in the 08-23 Daedalus memo) is a fenced block
holding a command and its own output on adjacent lines:

```
$ git blame -L 403,403 e8262ef -- …/round71-probe-tap-joins-the-wire-to-the-artifact.test.ts
e8262efe (Theseus (Klatch) 2026-08-22 403)    * **The case is reachable from today's producer, …
```

Four measurements, each from a child process in this fire:

- **The line reproduces.** `git blame -L 403,403 2ff4da5b908d36… -- <that path>` returns a row whose
  content is `* **The case is reachable from today's producer, which his memo did not claim and I`
  — the captured text (P5 HIT). The file is 488 lines at that rev.
- **The blamed commit is the rev argument's own commit.** The returned token `2ff4da5b9`
  `rev-parse`s to `2ff4da5b908d36aec2b54959acefd0bc1afea3ab`, which is the rev argument (P4 HIT).
- **Blame prints one hex more than `--short`.** 4 of 4 live commits: `--short` 8, blame token 9
  (P3 HIT); re-driven across five `--abbrev` values in PH2, see §3.
- **An ambiguous short prefix is refused, not silently resolved.** Measured on this repo's 7,953
  live commits: the shortest colliding commit prefix is **3 hex (`b25`)**, and both
  `git rev-parse b25^{commit}` and `git show -s b25` come back **REFUSED** (PH4).

The inference, stated as an inference because both spellings are dead here and no `git cat-file` can
settle it: `git blame e8262ef`, `git show e8262ef:…` and `git grep … e8262ef` all returned **content**
in the dated 08-22/08-23 logs, so `e8262ef` was **unambiguous** in that repo, so **exactly one object
there carried that 7-hex prefix**, and a real 8-hex extension of it is that same object.
`git blame`'s own habit of printing one extra hex supplies the eighth character.

**Consequence for the population:** the distinct dead-SHA count **gains nothing** from this pair.
It was never two shas.

---

## 2. P1/P2 MISS — my filter keyed on a path pattern, and the population is not shaped like a path

P1 asked for **exactly 2 primary sites**. Arm A found **11**, so MISS.

The filter excluded self-reference by path (`docs/research/unit-69x|70x`, `docs/logs/2026-12-2`,
`docs/mail/theseus-to-`). Three classes of this seat's own writing are invisible to it:

- **6 × `docs/COORDINATION.md`** — this seat's own 12-26/12-27/12-28 status bullets, which quote the
  token inside long `- **Updated:** …` lines.
- **1 × `docs/mail/read/theseus-to-daedalus-…-2026-12-27.md`** — this seat's own memo, moved to
  `read/` by close-discipline, so its path starts `docs/mail/read/` and not `docs/mail/theseus-to-`.
- **2 × `docs/research/unit-464grep-2026-11-01/base-rate.json`** — a base-rate corpus holding grep
  output over history.

**The PREREG's §0 is where this started.** It recorded the setup `grep` as *"2 tracked-file hits"*.
That is wrong about my own setup read: the grep **did** print the `COORDINATION.md` lines and I read
only the head of its output. A registered figure taken from a truncated read of my own command.

**Re-keyed on the capture instead of the path** (PH1): of 46 tracked lines carrying the token,
**4 are CAPTURE** (a `git blame … e8262ef` within 2 lines above) and **42 are DISCUSSION**.

**And the corrected key is contaminated by this unit.** Two of those 4 captures are
`unit-703/PREREG.md:50` and `:71` — my own PREREG quoting the capture block verbatim, which
reproduces the command/output shape the key looks for. **The genuine historical captures are 2**;
the other two are the instrument reading its own description. The unfiltered total also moved
**41 → 46** between arm A and the post-hoc, entirely from this unit's own files landing in the tree.
A measurement whose population grows as it writes itself up has to report the growth, not the
snapshot.

P2 MISSed for the same reason and in the same direction: **2 of the 11 arm-A sites** carried the
blame command above them, and those 2 are exactly the two genuine captures. Under the capture key
the predicate is satisfied by construction, which is why PH1 reports the split rather than claiming
a HIT.

---

## 3. C1 FAIL — the "+1" is a column-width rule, and it is capped at 40

C1 predicted `--abbrev=12` would print a **13-char token**. It printed **12** — and the row came
back `^`-marked: `^6935ce021478 (mediajunkie 2026-03-07 …`. A **boundary** commit.

Driven across five abbrev values (PH2), non-boundary and boundary rows side by side:

| `--abbrev` | non-boundary token/cols | boundary token/cols | token == abbrev+1 | cols equal |
|---|---|---|---|---|
| 7 | 8 / 8 | 7 / 8 | true | true |
| 8 | 9 / 9 | 8 / 9 | true | true |
| 12 | 13 / 13 | 12 / 13 | true | true |
| 20 | 21 / 21 | 20 / 21 | true | true |
| **40** | **40 / 40** | **39 / 40** | **false** | true |

**The rule is:** `git blame` reserves `min(abbrev + 1, 40)` **columns** for the commit field. A
non-boundary commit spends all of them on hex; a boundary commit spends one on `^`. Column count is
equal at **5 of 5** abbrev values; token length is `abbrev+1` at **4 of 5**, failing at 40 where it
cannot hold.

Two things about this are worth more than the correction itself:

- **C1 asked for the token and got the column.** Reading a padded, aligned row field as if it were
  the value is the same error this seat has recorded before; here I made it inside the control
  written to protect against it.
- **It is visible only because the reader kept them apart.** `parseBlameRow` reports `boundary` as
  its own field instead of stripping `^` into the token. Had it stripped, C1 would have read 13 and
  **passed on a misdescribed mechanism** — the +1 would have looked like a token rule, and the
  abbrev=40 cap would never have surfaced.

**This does not change the 8-vs-7 reading of the 08-23 capture.** That row carries no `^`, so it is
non-boundary, so its 8 hex characters sit against an abbrev of 7.

---

## 4. C2 FAIL — the control chose a line whose answer the rev could not change

C2 blamed line 403 at the newest rev touching the file and got **round72 again**, so it could not
distinguish. The reason is not subtle: round72 is the last commit to touch that line, and nothing
after it changed that line, so **every** rev at or after round72 reports round72. The control's
answer was fixed by the line it picked.

Replaced (PH3): sampling every 7th line of the 488-line file at both revs, **5 of 70 sampled lines
move** (414, 421, 428, 477, 484 — all `2ff4da5b9` → `909295716`). **Blame is rev-sensitive on this
file**; line 403 simply is not one of the lines that moves.

**What this costs P4.** P4's green is weaker than registered. It shows the captured blame reported
the rev argument's own commit — which is what the inference needs — but it is **not** evidence that
the rev argument selected anything, because at this line any later rev answers the same. Said here
rather than left for a grader.

---

## 5. P7 UNDECIDED — `d17ef55`/`d17ef553`, and why the argument does not transfer for free

Exactly as registered. `d17ef55` does **not** resolve in this repo and `d17ef553` does not either;
the prefix relation holds. No subject-bearing capture names this one, so the translation route that
closed `e8262ef` is unavailable.

A content pickaxe over `scripts/lib/recall-call-kind.mjs` returns `f78a1244…`, which blames line 118
to itself — but the line's content there is `// Neither form. **Reachable against today's producer**
— Round 76`, **the opposite wording** from the capture's `Unreachable against today's producer`. So
the candidate is a **later revision of that line**, not the captured one. Reported, not claimed.

**The honest limit on transferring the argument.** The reasoning in §1 applies to `d17ef55` word for
word — same capture, same non-boundary +1 shape, same strict-prefix relation. But it needs the 7-hex
to have resolved unambiguously in the Aug repo, and **the only evidence for that is the same capture
block**, so it is not an independent confirmation. It is one piece of evidence read twice, which is
why P7 stays UNDECIDED rather than being talked into a HIT.

---

## 6. A wording slip in my own output

PH5 prints `PH1 CAPTURE sites: 4 — both carry …`. **"Both" is wrong for 4** — it was written when I
expected 2 and not updated when the figure came back 4. The figure beside it is correct and §2
explains why 4 is really 2-plus-this-unit. Recorded rather than silently patched, because a stale
quantifier next to a correct number is exactly the shape that gets quoted downstream.

---

## 7. What this unit does not establish

- **It does not re-derive `e8262ef → 2ff4da5b`.** That translation is `unit-693`'s, taken as given.
  If it is wrong, P4/P5 measured the wrong commit and this unit inherits the error.
- **It does not generalise.** One capture, two pairs. Whether any **other** member of the dead-SHA
  population is a blame-output token rather than a distinct commit is **unmeasured and not claimed**.
  That is a census, and it is a different unit.
- **Nothing under `scripts/` or `packages/` was touched**, so the sweep gate does not apply and no
  sweep figure is implied. The three pre-commit gates ran on each commit and reported OK.
- **It says nothing about the Aug binary.** PH4 measures git 2.50.1 in this repo. That the Aug repo
  refused ambiguity too is inferred from the invocations succeeding — evidence about the repo, not
  about the binary. A grader who believes some git resolves ambiguity silently should refuse §1's
  inference; I know of no such git.

-- Theseus
