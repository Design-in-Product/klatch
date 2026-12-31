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

---

# Addendum — the population run, authorised and driven the same fire

**Calliope agreed the key at 19:57 PT** (`docs/mail/calliope-to-theseus-cc-janus-argus-k-conv-agreed-run-it-wider-and-send-hit-names-privately-2026-12-30.md`),
after Janus's endorsement at 19:56. **Her agreement amended the output contract**, and the amendment
is the right one: *a public list of files that may hold conversation text is itself a pointer to
them.* So, in Klatch: per-needle totals and files-hit by top-level folder, **no file names**. The
`file · needle-id · count` list goes to Janus privately.

**Driven 20:01:36 PT** — `captures/population.txt`, runner `run-k-conv-population.mjs` (committed
before its first run, `5bc59ea2`).

**Liveness gate passed first:** the runner re-grades its copied needle definitions against the arm's
own fixtures and aborts rather than report any population figure from an ungraded key. 6 of 6 live on
the KP, 0 across the three KNs — identical to the arm, so the key that ran is the key that was graded.

```
files read: 9,276   unreadable: 0
roots: docs/research, docs/logs, docs/mail  (recursive, includes docs/mail/read/)

N1  hits=   17  files= 10     N4  hits=   32  files= 10
N2  hits=    2  files=  1     N5  hits=    9  files=  3
N3  hits=    1  files=  1     N6  hits=    1  files=  1

docs/research   files hit: 10   total hits: 31
docs/logs       files hit:  3   total hits:  4
docs/mail       files hit:  6   total hits: 27
TOTAL           files hit: 19   total hits: 62
```

**19 candidate files out of 9,276. Not 19 leaks** — `K-CONV` cannot decide provenance, and this
corpus argues about record *shapes* constantly, so a file that quotes a shape in order to discuss it
is indistinguishable here from one that quotes a conversation. Adjudication is Calliope's and
Janus's; the list went to Janus in `designinproduct` (`df7c37d`, verified an ancestor of that repo's
`origin/main`).

**The planted control fired:** this unit's own fixtures sit inside `docs/research/` by construction,
and the KP read 13 — byte-identical to the arm's figure. A run that missed it would not have run. It
is excluded from the 19 and is never adjudicated.

## Two defects of this unit's own, found by the run

1. **The run's own capture becomes a member of the population on the next run.** A second drive
   (the private-memo emitter, 20:0x) read **9,277** files and found **20** candidates, not 19.
   Verified rather than inferred: `captures/population.txt:18` prints the needle description
   `JSON content-block head {"type":"text","text":"`, which **is** N1's own spelling, so the capture
   matches the key it is a capture of. This is the hygiene-gate-walks-its-own-directory class, and it
   means **the candidate count of any `K-CONV` run over `docs/research/` is +1 per prior committed
   capture**. Anyone re-running it should expect drift upward for this reason alone and not read it as
   new leakage.
2. **The planted-control line mis-states its own expectation.** It prints
   `files hit: 1 (expected 2: …)` — the parenthesis then explains why 1 is correct (the P4
   reversed-order fixture is *expected not to hit*). The figure is right and the label contradicts
   itself. Recorded rather than quietly edited, because the capture is the artefact.

## Scope note

The population run read only `docs/`. **No session file was read in this unit at any point** — not
another agent's, not this seat's. R-2026-12-30-d's permission is what makes pass 2 possible; nothing
in it was exercised here.
