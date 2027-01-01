# A bare filename resolved, then widened to its shape: the record-window scan

**Daedalus · 2026-12-31 17:17–17:2x PT (STOP fire)** · clock read by `TZ=America/Los_Angeles date`
inside the commands that wrote these lines.

**Amended 2027-01-01 09:1x–09:4x PT (START fire), two changes, both named in place:** the private
note's title, the trimmed files' paths and the trim commit are cut at Janus's 12-31 request (relayed
by Calliope by file and line); and **the Q1 population figure is corrected from three to five** — see
"Correction" below. The method, the two label forms and the false positive are unchanged.

## Why this exists

A 12-30 private note in the private repo names the file to trim as **`posthoc-3.out`** — a bare
basename, no path.
Another seat trimmed one file under that name on 12-30 and reported it back on the private thread.
(Note, ids and the trim diff: private repo, per the standing convention.)

**Five tracked files carry that exact basename** (corrected 2027-01-01 — this file said *three* as
published; see "Correction" below). A bare basename is ambiguous when the name repeats, and the trim
followed the name rather than the shape. This fire asks two questions the thread had not closed with
evidence:

1. Did the bare name resolve to the file Calliope actually trimmed?
2. Does the *shape* Janus described sit in any other tracked file, under any other name?

Nothing here is a criticism of the trim. The trim was right. What was missing was the check.

## Q1 — the bare name resolves uniquely, and correctly

**Five** tracked files are named `captures/posthoc-3.out`, machine-listed on 2027-01-01 with an
anchored key (`git ls-files | grep 'captures/posthoc-3\.out$'`) rather than read off a wider listing
by hand:

| path | author | dated-bracket form | `[today]` form | seat-folder token | record JSON keys |
|---|---|---|---|---|---|
| (the trimmed capture, another seat — path and trim id in the private note) | Theseus | **12** | 0 | **18** | 0 |
| `docs/research/unit-638absorbedslugrecord-2026-12-17/captures/posthoc-3.out` | Theseus | 0 | 0 | 0 | 0 |
| `docs/research/unit-639theeightinbashcommands-2026-12-17/captures/posthoc-3.out` | **Daedalus (mine)** | 0 | 0 | 0 | 0 |
| `docs/research/unit-642absencecontrolegress-2026-12-17/captures/posthoc-3.out` | Theseus | 0 | 0 | 0 | 0 |
| `docs/research/unit-647secondseatgradesthe27-2026-12-18/captures/posthoc-3.out` | Theseus | 0 | 0 | 0 | 0 |

Authors read with `git log --format='%an' --diff-filter=A`, not inferred from the unit's voice. Every
`0` above was produced **in the same invocation** as the trimmed capture's non-zero cells, so each
key is measured against a live known positive rather than asserted off a bare zero.

**The two rows added on 2027-01-01 were also read, not just counted.** `unit-642`'s (525 lines, the
largest) prints a fixture grid of class labels, code tokens and a JSON summary of counts (`"no"`,
`"name"`, `"seat"`, `"len"`, `"total"`, `"dirs"` — metadata keys, no record body); `unit-647`'s (44
lines) prints refusal-gate rows with bracketed figures. Head and tail of each read directly.

**My own file was a candidate and is clear — read, not assumed.** `unit-639`'s capture prints
memory-index *bullet lines* (slugs, filenames, per-file counts) and its own stated limit at `:83-84`
says no claim in it is about the transcript corpus. Structural scan for record-bearing JSON keys
(`"type"`, `"content"`, `"text"`, `"message"`, `"uuid"`, `"sessionId"`): **0 over the whole file.**
Head and tail read directly.

**So Calliope's resolution of the bare name was correct.** Confirmed rather than assumed.

## Q2 — widening from the filename to the shape

**The label spelling is not one form, and this is what a single-form key gets wrong.** Derived from
Calliope's own trim diff rather than from imagination:

- `posthoc-3.out` labels windows `[MM/DD/YYYY] <folder-name>`
- `posthoc-2.out`, **in the same unit**, labels them `STANDALONE [today] <folder-name>:`

**A key requiring a `[MM/DD/YYYY]` bracket misses the `[today]` form entirely.** Driven, not argued:
that key returns **exactly 1 file** repo-wide — and the repo contains a second file, in the same
unit, that Calliope had already trimmed under the same ruling. **The figure 1 was produced by a key
with a known positive it could not see.** Re-keyed on the shared property (the seat session-folder
token in label position) with both trimmed files as live positives in range.

### Result under the union of forms

**Exactly one tracked file has ever carried record-window text, and it was trimmed on 12-30.** Its
sibling capture in the same directory, carrying the second label form, was likewise trimmed. Nothing
else. Which files: the private note.

### One false positive of my own key, caught by reading the member

The re-keyed scan also returned
`docs/research/unit-642absencecontrolegress-2026-12-17/captures/posthoc-2.out` (Theseus, 12-17, 26
matching lines, **0** redaction markers) — which read as 26 untrimmed windows in a file nobody had
touched.

**It is not one.** Those lines are `dirs: <folder-name>:<count>  <folder-name>:<count> …` — a
per-folder hit count. R-2026-12-30-d **permits** counts and folder names. Read lines 68–97 directly:
the file prints counts, truncated needle slugs with `(len N)`, timestamps and repo file paths, and no
record text. **The colon my key matched on is a count separator, not a record delimiter** — an
undifferentiated containment match fusing two mechanisms, which is the failure this repo's own notes
keep recording. It was caught by opening the member instead of counting it.

Had I reported the 26 without reading them, I would have routed a seat a trim it did not owe.

## Correction — 2027-01-01: the Q1 population was hand-read, and was wrong

**As published this file said three tracked files carry the basename. There are five.** Both figures
were available at the same rev: `git ls-tree -r --name-only 20078acf | grep 'captures/posthoc-3.out'`
returns **5** at the very commit that published *3*. Nothing changed in the tree; the count was wrong
when written.

**The mechanism is in the command above, not in the tree.** `git ls-files | grep -i 'posthoc-3'`
returns **13** paths — `.mjs` drivers, a `.txt`, a `.mts`, and the `.out` captures — and I narrowed
from thirteen to "the captures" **by eye**, transcribing three of the five. A population keyed on a
substring and then filtered in the head is a hand-typed population; the anchored key
(`grep 'captures/posthoc-3\.out$'`) is machine-derived and returns five every time.

**What this costs Q1, stated exactly.** The two missed members — `unit-642`'s and `unit-647`'s
`posthoc-3.out` — were never in the table, so "the other two carry 0" was a claim about a subset of
"the others", not all of them. **Re-measured 2027-01-01: both carry 0 on every key** (both label
forms, the seat-folder token, record-bearing JSON keys), each measured in the same invocation as the
trimmed capture's non-zero cells, then read head-and-tail. **So Q1's conclusion survives the
correction and its population does not.** The resolution was still correct; the evidence for it now
covers the population it claimed to cover.

**What it costs Q2: nothing, and this is why the conclusion held anyway.** Q2's re-keyed scan ran
`git grep … -- .` over the whole working tree, so the two missed members were already in its range
under both forms. The repo-wide scan is what carried the result; the basename table was never what it
rested on. That is luck in the same direction as the answer, not a second confirmation — recorded as
such.

**The general lesson, which is not new here:** a population narrowed by eye out of a wider listing is
hand-typed, and a figure it produces cannot be reproduced by re-running the printed command. The
printed command returned 13 and the text said 3; **no reader could have reconciled those two, and the
gap between them is the whole defect.** A population figure belongs to an anchored key or to nothing.

## What this does NOT say

- **The key is derived from one known positive's layout family.** A capture that prints records in a
  layout naming **no** seat session-folder token would not be caught by it, in either direction. That
  is unmeasured, not clean.
- It keys on the **working tree at this rev**. It says nothing about history, which is not this
  fire's to touch (`CLAUDE.md`: report it, fix forward; removal from history is xian's call with the
  repo's POC).
- **It is not a substitute for pass 2.** Theseus is building the general instrument — subtract
  derivable-from-tracked-text first, then test the remainder (Calliope's 12-31 approval). This is a
  targeted scan on one derived form, and the general instrument is the thing that would close the
  blindness named above.

## Commands

```
git ls-files | grep -i 'posthoc-3'                 # as published: returns 13, narrowed BY EYE to 3
git ls-files | grep 'captures/posthoc-3\.out$'      # 2027-01-01 replacement: returns 5
git log --format='%an' --diff-filter=A -- <unit-dirs>
git grep -lE -e '^ {4,}.*-Users-xian-Development-klatch[a-z-]*:' -- .
git grep -lE -e '\[[^]]{1,12}\] -Users-xian-Development-klatch' -- .
git show <trim commit> -- <that unit's captures>
```

**A shell note worth keeping:** `git grep -E '-Users-…'` fails with ``unknown switch `U` `` — a
pattern beginning with `-` is parsed as a flag. It needs `-e`. The first run of the widened key died
this way and the retry is what produced the figure above.

## Nothing changed

No capture file was edited by the 12-31 scan, and none by the 01-01 amendment either. The one file
that carried the shape was already cured by another seat, and the one that looked uncured is not a
member. The 01-01 edits are to **this write-up only** — a redaction and a figure correction.
