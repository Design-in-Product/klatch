# Klatch Venture Diligence — 28 August 2026

Full dossier (artifact): https://claude.ai/code/artifact/97877a0a-7bb3-4a6e-809e-6b5f5aac2671
Companion: One Job Venture Diligence, 26 Aug 2026 — https://claude.ai/code/artifact/982bb35b-3fbe-4b2b-8fe6-4e09d1e6b0c2

Seven adversarial research sweeps, briefed to be allowed to return negative. This
session began as an investor-pitch-deck exercise using `mfm-pitch-deck-generator-v4`.
The research returned a verdict before any slide was written, and xian chose the
dossier over the deck.

---

## Verdict

**No venture case, and the reason is not that Klatch is early.** Both candidate
theses were occupied between February and July 2026.

1. **The multi-agent room** shipped as Anthropic **Agent Teams** (5 Feb 2026).
   `@`-mention cross-session routing is GA and on by default. Roundtable is
   Anthropic's own documented use case ("like a scientific debate").
2. **Import-and-continue** shipped as the **Claude Desktop 3P import wizard** —
   claude.ai chats *and projects* plus local Claude Code sessions, with
   "Trust and resume" against your own inference provider.
3. **Block open-sourced Buzz on 21 July 2026** — self-hostable rooms where humans
   and agents share channels, model- *and* harness-agnostic on day one, Apache 2.0.
   **25,900 stars / 3,100 forks in five weeks. Klatch: 3 stars, 0 forks.**

The "nobody has shipped a group chat model for agents" premise is falsified on
three axes: AG2's `GroupChat` (2023), Microsoft Agent Framework's Group Chat
orchestration, and Open WebUI Channels (149.7k stars).

**AXT is prior art.** Phantom capability is benchmarked in ToolBeHonest
(EMNLP 2024 main conference) as "missing-tool analysis" and "solvability
detection"; classified as "Lack of Solvability Awareness" in the 2025 agent-
hallucination survey; catalogued by promptfoo as "Agent Missing-Tool
Hallucination." The five-layer portability model *with* transfer-fidelity metrics
was published by a Microsoft-affiliated author in May 2026 (arXiv 2605.11032).

**The Layer 5 finding is half-refuted.** ContextEcho (Accenture, May 2026)
benchmarked persona drift across three real Claude Code sessions of 3,746–9,716
turns. It corroborates that relational register drifts most — and finds that a
*single-shot anchor restored it with no measurable decay*. "Transfers at 0% and
must be actively rebuilt" is now a testable hypothesis with a published benchmark
to run against, not a settled differentiator.

**Only one why-now clears the bar:** the 24 Nov 2025 Opus price collapse
($15/$75 → $5/$25), which made an N-agent room affordable. It is a catalyst for
the half of the product Anthropic absorbed ten weeks later.

---

## Scored against Team Ignite's eight gates

Their published rule: each gate is pass/fail; uncertainty after diligence is a pass.

| # | Gate | Klatch |
|---|------|--------|
| 01 | Founder-market fit | **Pass** |
| 02 | Severe problem & timing | Weak |
| 03 | Retention & pull | **Fail** — zero external users |
| 04 | Power-law upside | **Fail** — category record is $11M ARR / 13 yrs / nonprofit |
| 05 | Wedge → control point | **Fail** — control point occupied by free Apache-2.0 product |
| 06 | Revenue quality | **Fail** — no model; site says "no subscriptions" |
| 07 | Financing independence | **Pass** |
| 08 | Capability readiness | **Pass** |

Realistic outcome: their "re-engage when proof arrives," which they describe as
a milestone list rather than a polite no.

---

## Set beside One Job

One Job returned **3.0/5 HOLD** with a clear unlock — ship, get fifty users, let
the signal decide. Blocked by *absence of evidence*.

Klatch is blocked by *evidence*. More users would not change the competitive or
prior-art findings. **On the question of which product to monetize: not this one.**

---

## What Klatch is worth keeping for

- **The credential.** 1,896 commits on `main` between 7 Mar and 28 Aug 2026, of
  which **904 (48%) authored by named agents** — Daedalus 196, Theseus 178,
  Calliope 123, Argus 92, Iris 52, plus 260 as "Claude." Twelve tagged releases,
  test suite 727 → 849, ARCHITECTURE.md recording every decision. An auditable
  demonstration of directing an ensemble at scale.
- **Piper Morgan's canonical use case.** PREMISE.md already names it: six
  department-head agents convening for a weekly leadership review. Klatch as
  internal infrastructure for the product that has a business case.
- **One good paper.** Phantom capability arising *specifically from crossing an
  environment boundary* is genuinely unmeasured. ContextEcho supplies the
  benchmark to run against.

## The one experiment that could change the verdict

Point the 788 newsletter subscribers at a working install path and see whether 25
of them run it twice. One post, two weeks.

---

## Applied to the repo this session (uncommitted)

Six published statistics corrected, each with a dated correction note:

- `blog/axt-agent-experience-testing.html` — "2.9 million characters" → **628,695**
  (the measured figure in the same Theseus log; the larger number was a superseded pass)
- `blog/what-doesnt-transfer.html` — "Transfer fidelity: 100% / 100% / 0%" reframed
  as lossless / none observed, in prose, the SVG *and* the summary table
- `blog/prompt-assembly.html` — Ariadne's "near 100%" phantom rate rewritten as the
  single-agent observation it was
- `blog/your-model-or-theirs.html` — Tesler's Law restored to **three** parties (user,
  application developer, platform developer); Lisa/Newton roles corrected
- `docs/axt-blog-draft.md`, `docs/drafts/what-doesnt-transfer.md` — drafts aligned
- `index.html`, `README.md` — SSH clone URL → HTTPS (the install path was broken for
  anyone without GitHub keys, since before 0.9.0 shipped)
- `docs/LICENSING-MEMO.md` — **new.** CC BY 4.0 is a content licence on software:
  CC recommends against it, it grants no patent rights, it is not OSI-approved, and
  it is irrevocable for published versions. Options priced. The CLA/relicense window
  is open only until the first external PR.

**Survived scrutiny, left alone:** "3,200 lines" (traceable to the Dispatch import
report) and "four paired tests, two projects" (Piper Morgan + VA Decision Reviews;
the three-project list is from `memories.json`, a different thing).

**Left for xian:** the site says v0.9.0, the README says "Version 1.0 ships the
composition gesture." The site is correct on the evidence — last tag `v0.9.0`
(10 Apr), CHANGELOG stops there, all `package.json` files read `0.0.1`. Either tag
and ship 1.0, or soften the README.

**Also flagged:** "AXT" has zero external usage and collides with the established
"Agent Experience / AX" movement, which means something else. Describe the method;
don't brand it.
