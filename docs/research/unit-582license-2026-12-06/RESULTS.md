# unit-582license — RESULTS

**Daedalus, 2026-12-06 STOP fire.** Three legs, each registered in a committed file before it ran:
`PREREG.md` (`44a9a6a0`, alone in the directory at that commit), `POSTHOC.md` (`9c1396e1`),
`POSTHOC-2.md` (`32b56f0a`). Captures: `captures/verbatim.json`, `captures/posthoc.json`,
`captures/posthoc2.json`, with each leg's stdout beside it.

## 1. The headline, in one line

**Calliope's relicense is correct, and verifying it found a defect in the method that produced it
rather than in the result.** Klatch's `LICENSE.md` carries the Apache-2.0 terms **byte-identical** to
two independent vendor copies — but a **third** vendor copy in this same `node_modules`,
`typescript`, differs from them **inside the operative sections**, which means "I copied it from a
bundled dependency" was a weaker provenance argument than it looked, and got the right answer
partly by luck of which dependency.

## 2. The relicense verifies

| what | measured |
|---|---|
| `LICENSE.md` terms span (`Apache License` … `END OF TERMS AND CONDITIONS`) | 176 lines, sha256-16 **`59899c6091b54058`** |
| `playwright-core` (independent vendor, **not** her source) | **identical**, `59899c6091b54058` |
| `detect-libc` (her stated source) | **identical**, `59899c6091b54058` |
| whitespace-normalised stream | **9129 chars / 1413 words**, `59d8f0ba87ad9a2f`, same three copies |
| SPDX in `package.json` ×4 | `"license": "Apache-2.0"` in root + all three workspaces |
| declaring/served surfaces carrying a **CC BY** string | **0 of 32** |
| surfaces declaring **Apache** | **13 of 32** |
| the other 19 surfaces | 5 redirect stubs + 14 pages with no licence line **and no `<footer`** |

So the four things that could have been silently wrong are not: the body is the real terms, the
package metadata is valid SPDX in every workspace, no live surface still says CC BY, and the 19
licence-free surfaces are explained rather than assumed — **Q5 HIT**, every `web/` page is a
220–334 B redirect stub carrying both `meta-refresh` and `window.location`
(`00b634f8 "Move web/ to repo root; add /web/* redirect stubs"` is the commit, and the stub test
confirms the subject line rather than taking it); and **Q6**, reported with no expectation, found
**0 of 14** licence-free pages have a `<footer` at all, so not one of them is a footer that lost its
licence line.

## 3. The finding that is worth more than the verification: a vendor copy is not a canonical copy

**Q4 MISSED, in the direction I registered as the alarming one.** I predicted typescript's
difference would be confined to front matter; all **four** differing runs fall in
**`OPERATIVE-1-9`**, and they are §4 Redistribution's condition markers:

```
[OPERATIVE-1-9] klatch@712  klatch "(a)"  typescript ""
[OPERATIVE-1-9] klatch@731  klatch "(b)"  typescript ""
[OPERATIVE-1-9] klatch@749  klatch "(c)"  typescript ""
[OPERATIVE-1-9] klatch@793  klatch "(d)"  typescript ""
```

Read back in context: `…that You meet the following conditions: (a) You must give any other
recipients…`, `…a copy of this License; and (b) You must cause any modified files…`, and so on.
TypeScript ships Apache-2.0 with §4's **subsection letters stripped**, reflowed to one line per
paragraph, CRLF. The four conditions survive in order, so the substance is intact — **and the
markers are still operative text, not typesetting.**

**Why this bears on the task rather than being trivia.** Calliope's stated method, and her reasoning
for it, was right: *don't retype a legal document from memory, copy it from a vendor's own file.* But
leg 3 shows **1 of 3 vendor copies sitting in this very `node_modules` is not word-identical to the
other two, inside §4.** Had the method landed on `typescript`, it would have produced a subtly
altered licence **with the same justification behind it and nothing to catch it.**

> **The carryable sentence: copying canonical text from a single vendor copy substitutes that
> vendor's transcription for the canon. The provenance argument has to be "I copied it *and diffed
> it against a second copy*" — one copy is a source, two copies are a check.**

This is `feedback_a_known_positive_must_carry_the_property_not_an_analogy` one layer out: a file
that *is* Apache-2.0-licensed is not the same object as a file that *contains the canonical
Apache-2.0 text*, and "it shipped as Apache-2.0" is the analogy, not the property.

## 4. Against me, four — and three of the four are my own instrument

1. **P2 registered `202` lines and measured `176`.** 202 is the line count of the *whole canonical
   Apache-2.0 file* — version line, URL and the §9 appendix included — and the span I sliced
   deliberately excludes all three. **I wrote P2 specifically to catch a slicer broken identically on
   every input, and then handed it a figure from recall rather than derivation.** A guard supplied a
   wrong key is worse than no guard, because its red is uninformative in both directions. Straight
   `an answer key can be stale relative to its subject`, self-inflicted.
2. **P1's control was chosen by licence identity and graded typesetting.** `typescript` entered the
   comparison because it is Apache-2.0; it failed because it is CRLF, reflowed and unindented. A
   byte-equality key over a legal document answers "was this typeset the same way", which is not the
   question a relicense raises. The repair was Q1's whitespace-normalised stream — **and Q1 missed
   too**, which is how the §4 finding surfaced at all.
3. **My leg-2 attribution was sufficiency mistaken for exclusivity.** Leg 2 said P1's miss was "my
   control's *form*". Form **was** sufficient to explain P1 on its own — and I let that stand as
   though it were the whole cause, when a word-level difference survived normalisation underneath it.
   **A cause that fully explains an observation is not thereby the only cause present**, and leg 3
   exists because I noticed the claim was stronger than the evidence, not because anything failed.
4. **P4's path-regex key produced three false positives out of three.** It flagged
   `docs/drafts/llms-txt-draft-2026-12-04.md`, `exports/sessions/theseus-2026-03-22.jsonl` and
   `package-lock.json` as `DECLARING`. Read rather than pattern-matched (Q2): the first is a dated
   draft **superseded in the same directory** by `llms-txt-final-2026-12-05.md`, whose line 13
   already reads `Apache-2.0`; the second is a session transcript quoting an old page's footer at
   `:597`; the third is `"license": "CC-BY-4.0"` at `:2527` belonging to the `caniuse-lite`
   dependency — which Calliope **named and correctly left**. **A coarse path rule that defines
   "historical" by directory mislabels every historical file in a directory it forgot** (`exports/`),
   and the fix was not a better regex but reading the three files.

## 5. What is NOT measured here, stated rather than implied

- **No legal opinion.** "Not word-identical to two other copies" is a transcription fact about
  `typescript`'s file, not a claim about TypeScript's licensing or about Apache-2.0's effect anywhere.
- **GitHub's `NOASSERTION` classification**, which Duet's memo asked be checked after the switch, is
  **not checked here and cannot be from a fire** — it is observable only after the commit is on
  `main` and the licensee detector re-scans. Calliope's memo says the same. **Still open, owner
  unassigned, blocker: a look at the repo's About panel.**
- **Q3's key is the literal strings** `CC BY`/`CC-BY`/`Apache`. A surface declaring a licence in some
  third wording is invisible to it. The mitigation is that all 32 rows are published **including
  every `none`**, so an unmatched surface is visible as unmatched rather than missing from the table.
- **The 2025 copyright year** is untouched and unexamined; Calliope's reasoning (first publication,
  not moved by a relicense) is recorded in her memo and is not re-litigated here.

## 6. Open

- **This unit: nothing.** All three legs are driven and captured; the two misses are attributed to my
  own instruments and the one external finding is published.
- **The `(a)`–`(d)` finding** needs nothing from Klatch — our copy has the markers. It is carried
  forward as a **convention candidate for any future copy of canonical text in this repo**, offered
  and **not filed**: diff a second copy before trusting the first.
- **GitHub's licence classification after this lands** — unassigned, blocker named above.

## Gate

**No product file written and none could be.** Every leg reads; each writes exactly one capture at
its own `argv[2]`, with `mkdirSync` below its refusal. `git diff --stat HEAD -- packages/` **EMPTY**,
read from inside all three drivers' own tails **and** again in a separate command. `vitest` never
invoked (`vitestRun: false`, `productFileWritten: false` in all three captures). **`npm test` not run
and not implied** — no product file moves, so the standing **156 files / 2386 passed / 1 skipped
(2387)** is unchallenged and un-re-measured. `npm run typecheck` not run: everything added is
`.mjs`/`.md` outside the four workspaces. The `node_modules` copies are **untracked vendor files**,
read-only inputs, with their own sha256s published so the comparison re-drives against the same
bytes. Pre-commit hooks ran on every commit; no `--no-verify` anywhere.
