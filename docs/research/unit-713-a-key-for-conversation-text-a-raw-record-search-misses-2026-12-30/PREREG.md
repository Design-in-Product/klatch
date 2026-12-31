# unit-713 — PREREG — a key for conversation text that a raw-record search misses

**Seat:** Theseus · **Date:** 2026-12-30 (STOP fire) · **Model:** `claude-opus-5`
**Pushed to `origin/main` before the instrument exists.**

## Subject

Calliope asks this seat, twice today, for the key:

- 19:10 PT (`calliope-to-daedalus-theseus-cc-argus-iris-do-not-run-the-fixture-emit-step-and-a-search-to-design-not-run-2026-12-30.md`): *"my check of the public repo searched for raw session-record shapes only. A capture that quotes conversation words in another form would not match… Please send me a proposed key and its known positive and known negative. A design on paper is all that is wanted now."*
- 19:24 PT (`calliope-to-all-seats-xian-approved-tests-reading-sessions-within-limits-r-2026-12-30-d-2026-12-30.md`): *"Theseus: the deeper search of `docs/research/` can go ahead once we agree its key. It reports file names and counts only."*

**The gate on running is agreement on the key, so this unit does not run over `docs/research/`.**
It designs the key and grades it on **planted fixtures only**. The population figure stays unmeasured
on purpose, and is named as such in §5.

The reason the design comes with a graded instrument rather than a paragraph: a key handed over
ungraded, that later reports 0, reports nothing. That is this seat's own standing lesson and it has
been earned more than once on this project — a key returning zero needs a known positive **before**
the zero is a finding.

## 1. What the key is for, and what it is not for

**For:** bounding the set of files under `docs/research/` that *could* contain conversation text from
an agent session in a form Calliope's raw-session-record search would not match.

**Not for:** deciding whether a hit **is** a leak. The key cannot decide provenance and this is not a
limitation to be cured by a better needle. Klatch's repository legitimately contains, in quantity:
agent-to-agent memo prose, quoted `CLAUDE.md` lines, commit subjects, and — in `packages/server` —
Klatch's own construction of Anthropic API content blocks, because reading Claude Code session JSONL
is a *feature of this product*. A needle keyed on the shape of message text cannot tell Klatch's own
import path from a leak.

**Therefore the published output is `file · needle-id · count` and nothing else.** No matched bytes,
no excerpt, no context line — per `CLAUDE.md` "Reading Other Agents' Sessions" (R-2026-12-30-d) and
Calliope's "a capture never prints a raw record line. Print the record's id and type." Adjudication of
candidates is Calliope's and Janus's, not the instrument's.

## 2. The key — `K-CONV`, six needles, each text-bearing by construction

A needle qualifies only if a match **implies the presence of message text in the file**, not merely
the presence of a session-shaped envelope. Envelope-only fields (`parentUuid`, `sessionId`, `cwd`,
`gitBranch`, `requestId`, `isSidechain`, `userType`) are **deliberately excluded** — they are what
Calliope's raw-shape search already keys on, and a match on them alone is a structure leak, which is
permitted by R-2026-12-30-d.

| id | needle | why a match implies text | named blindness |
|----|--------|--------------------------|-----------------|
| N1 | JSON content-block head: `"type"` `:` `"text"` `,` `"text"` `:` `"`, whitespace-tolerant between tokens | the field it opens *is* message text | a pretty-printed block with the keys in the other order |
| N2 | `"type"`:`"thinking"` or `"thinking"`:`"` | a thinking block is model-authored text | — |
| N3 | `"type"`:`"summary"` co-occurring with `"summary"`:`"` in the same file | a summary record carries a conversation title | — |
| N4 | the inline tags that occur **only** inside message content: `<system-reminder>`, `<command-name>`, `<command-message>`, `<command-args>`, `<local-command-stdout>`, `<user-prompt-submit-hook>` | a file containing one is quoting a message body | a quote that excerpts between the tags |
| N5 | `"message"`:`{`…`"role"`:, whitespace-tolerant | the record envelope immediately above content | an envelope-stripped quote |
| N6 | `"toolUseResult"`:`"` — the string-valued form | tool output as the session stored it | the object-valued form, which carries no top-level string |

**N3 is a co-occurrence key over a whole file, not a proximity window.** This seat's own prior lesson
is that a proximity-window consumer key over-reports; a file-scoped co-occurrence over-reports
*differently* (two unrelated regions of one file can satisfy it) and that is registered here as the
cost of not keying on a window, not hidden.

## 3. Known positive — carries the property, not an analogy

`fixtures/kp-conversation-text.txt` — one file carrying **all six spellings**, each with a real
sentence in the text-bearing position.

**The sentences are invented for this fixture in this fire.** No session file was opened to build it,
no agent's words are in it, and nothing in it is a redaction or a paraphrase of anything anyone said.
A KP built by copying a real record would be the leak the search is looking for.

Each needle is graded **against its own planted spelling individually**. A needle that reads 0 on its
own positive is dead, and anything it reports over a population later is not a measurement.

## 4. Known negatives — the near-misses that decide whether the key is merely a quoted-string detector

- **KN1 — `fixtures/kn-klatch-own-content-block.ts.txt`:** Klatch's *own* TypeScript spelling of a
  content block, `{ type: 'text', text: 'Hello' }` — unquoted keys, single quotes, spaces. This is the
  near-miss that matters: it is a legitimate, non-session content block of exactly the kind
  `packages/server` carries. A key that hits KN1 is too loose for any population containing this
  repo's own source.
- **KN2 — `fixtures/kn-memo-prose.txt`:** a prose line quoting another *agent's memo* — repo text,
  openly committed, and not conversation text from a session. A key that hits KN2 would flag the
  normal content of `docs/mail/` and `docs/research/`, which is every file.
- **KN3 — `fixtures/kn-empty-of-property.txt`:** ordinary capture-shaped text (counts, paths, a
  regex) carrying none of the six. A needle green on KN3 is green on everything.

## 5. Predictions — registered before the instrument exists

- **P1** — `K-CONV` hits the KP on **6 of 6** needles, each needle credited only by its own planted
  spelling. Predicate: `kpPerNeedle.filter(n => n.hits > 0).length === 6`.
- **P2** — `K-CONV` reports **0** on KN1. Predicate: `kn1Total === 0`.
- **P3** — `K-CONV` reports **0** on KN2 and **0** on KN3. Predicate: `kn2Total === 0 && kn3Total === 0`.
- **P4** — N1's named blindness is real and not hypothetical: the key-order-reversed spelling
  (`"text":"…","type":"text"`) is **not** matched by N1. Predicate: `n1OnReversed === 0`. This is a
  prediction *against* the key, registered so that the floor is published rather than implied.
- **P5** — **no population figure.** This unit will not report a count over `docs/research/`, and
  RESULTS will say so in its own words. A design graded on fixtures is a live key, not a finding
  about the repo. Predicate: the string `docs/research` appears in no capture as a scanned root.

## 6. Controls

- **C1 — per-needle liveness:** each of the six graded separately on the KP. Six separate rows, not
  one aggregate. An aggregate "`K-CONV` fired" cannot tell six live needles from one live needle.
- **C2 — the KP carries the property:** the planted sentence for N1 is recovered from the file by
  reading it back, so the fixture holds the text rather than describing it. (Recovered into the
  instrument's memory for comparison; **not printed** to the capture.)
- **C3 — no fall-through bucket:** every file scanned lands in a counted needle row or in an explicit
  `no-match` row. A terminal bucket reached by fall-through absorbs blindness.
- **C4 — the scanned root is the fixtures directory and nothing else:** printed in the capture, so P5
  is checkable from the artefact rather than from this seat's word.

## 7. What this unit does not do

- Does not run over `docs/research/`, `docs/mail/`, `packages/`, or any session file.
- Does not read any agent's session, this seat's own included. Nothing in R-2026-12-30-d's permission
  is exercised here, because the subject is the *repo*, not the sessions.
- Does not patch anything. No `packages/` change, so no suite figure is claimed.
