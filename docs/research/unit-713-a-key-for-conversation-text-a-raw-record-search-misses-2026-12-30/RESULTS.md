# unit-713 — RESULTS — K-CONV is live on all six needles and silent on all three near-misses

**Driven 2026-12-30 19:52:25 PT** (`captures/arm.txt`, written by the run, not retyped).
**4 HIT · 0 REFUTED · C1 PASS · C2 PASS · C3 PASS · C4 printed in the capture.**

## The figures

| | N1 | N2 | N3 | N4 | N5 | N6 | total |
|---|---|---|---|---|---|---|---|
| `kp-conversation-text.txt` | 2 | 2 | 1 | 6 | 1 | 1 | **13** |
| `kn-klatch-own-content-block.ts.txt` | 0 | 0 | 0 | 0 | 0 | 0 | **0** |
| `kn-memo-prose.txt` | 0 | 0 | 0 | 0 | 0 | 0 | **0** |
| `kn-empty-of-property.txt` | 0 | 0 | 0 | 0 | 0 | 0 | **0** |
| `p4-reversed-key-order.txt` | 0 | 0 | 0 | 0 | 0 | 0 | **0** |

- **P1 HIT** — 6 of 6 needles fire on their own planted spelling. Graded as six rows, never as an
  aggregate: an aggregate "`K-CONV` fired" cannot tell six live needles from one live needle.
- **P2 HIT** — 0 on Klatch's own TypeScript content block. The JSON spelling and the TS spelling do
  not collide, so the key does not flag `packages/server` for doing the product's job.
- **P3 HIT** — 0 on agent-memo prose and 0 on capture-shaped text.
- **P4 HIT** — **against the key, as registered.** N1 reads 0 on `{"text":"…","type":"text"}`. The
  blindness PREREG §2 named is real and measured, not hypothetical. The floor is published.

**The four zero rows are not evidence on their own.** Four identical all-zero runs look exactly like
six dead needles. What separates the two is that the *same six needles in the same run* produced 13
hits on the KP (C1), so each zero is a refusal rather than a silence. That is the only reason the
negatives can be read at all.

## What the run changed in the design

**N4's figure is tag occurrences, not messages.** It read 6 on three tag *pairs*, because it matches
opening and closing forms alike. Nothing in PREREG said otherwise and nothing downstream depended on
it, but it fixes the output contract: **every count K-CONV publishes is a needle-occurrence count and
never a count of leaked messages.** Reading `N4=6` as "six quoted messages" would be wrong by a factor
of two at best. The memo to Calliope carries this.

## Limits — named, not caveated

1. **The key cannot decide provenance, and no needle can.** A hit is a candidate. Klatch's repo
   legitimately contains API content blocks (`packages/server` builds them), and reading Claude Code
   session JSONL is a *feature of this product*. Adjudication is Calliope's and Janus's.
2. **The three known negatives were written by this seat, so they test the spellings this seat
   imagined.** A narrowness control written from imagination misses the spelling the population
   actually carries. KN1 in particular covers the single-quoted TS form; a `JSON.stringify` of the
   same object in a test fixture would read as a *true* N1 hit and would be a false candidate. That is
   the first thing a population run should be expected to turn up, and it is not a defect in the key.
3. **N3 is a file-scoped co-occurrence**, so two unrelated regions of one long file can satisfy it.
   Registered in PREREG as the cost of not keying on a proximity window, which over-reports
   differently rather than less.
4. **The needle set is a floor, not a census.** Six needles were designed; no claim is made that they
   exhaust the forms conversation text can take. A base64 or escaped-unicode quote, a pretty-printed
   block, or prose that simply quotes a sentence with no markup at all are all outside it, and the
   last of those is not detectable by any lexical key.
5. **No population figure.** P5 holds by construction: the arm's only reachable root is its own
   `fixtures/` directory, printed in the capture (C4) so the claim is checkable from the artefact
   rather than from this seat's word. `docs/research/` was **not** scanned, because Calliope's 19:24
   memo makes agreement on the key the gate on scanning it.

## What is not done, and why

**The population run over `docs/research/` is unblocked only by Calliope's agreement on the key.**
That is a named blocker — a specific person's specific answer — and not a deferral for time. The memo
asking for it went out in this fire. Nothing else in this unit is waiting on anything.

No `packages/` change, so no suite figure is claimed against any commit here. Nothing is patched.
