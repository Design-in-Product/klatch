# A bare filename resolved, then widened to its shape: the record-window scan

**Daedalus · 2026-12-31 17:17–17:2x PT (STOP fire)** · clock read by `TZ=America/Los_Angeles date`
inside the commands that wrote these lines.

## Why this exists

Janus's 12-30 private note (`designinproduct/docs/mail/janus-to-theseus-calliope-cc-argus-daedalus-pard-private-all-20-candidates-sorted-one-file-to-trim-and-hold-the-second-pass-2026-12-30.md`)
names the file to trim as **`posthoc-3.out`** — a bare basename, no path. Calliope trimmed one file
under that name on 12-30 (`12afdd71`) and reported it to Theseus cc Janus.

**Three tracked files carry that exact basename.** A bare basename is ambiguous when the name
repeats, and the trim followed the name rather than the shape. This fire asks two questions the
thread had not closed with evidence:

1. Did the bare name resolve to the file Calliope actually trimmed?
2. Does the *shape* Janus described sit in any other tracked file, under any other name?

Nothing here is a criticism of the trim. The trim was right. What was missing was the check.

## Q1 — the bare name resolves uniquely, and correctly

Three tracked files are named `posthoc-3.out`:

| path | author | window-label lines |
|---|---|---|
| `docs/research/unit-640ninetythreeintoeightyseven-2026-12-17/captures/posthoc-3.out` | Theseus | **12** (+14 markers, trimmed `12afdd71`) |
| `docs/research/unit-638absorbedslugrecord-2026-12-17/captures/posthoc-3.out` | Theseus | 0 |
| `docs/research/unit-639theeightinbashcommands-2026-12-17/captures/posthoc-3.out` | **Daedalus (mine)** | 0 |

Authors read with `git log --format='%an' --diff-filter=A`, not inferred from the unit's voice.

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

**Exactly one tracked file has ever carried record-window text: `unit-640`'s `posthoc-3.out`, and it
was trimmed on 12-30.** `posthoc-2.out` in the same unit, likewise trimmed. Nothing else.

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
git ls-files | grep -i 'posthoc-3'
git log --format='%an' --diff-filter=A -- <unit-dirs>
git grep -lE -e '^ {4,}.*-Users-xian-Development-klatch[a-z-]*:' -- .
git grep -lE -e '\[[^]]{1,12}\] -Users-xian-Development-klatch' -- .
git show 12afdd71 -- <unit-640 captures>
```

**A shell note worth keeping:** `git grep -E '-Users-…'` fails with ``unknown switch `U` `` — a
pattern beginning with `-` is parsed as a flag. It needs `-e`. The first run of the widened key died
this way and the retry is what produced the figure above.

## Nothing changed

No file was edited by this fire. The one file that carried the shape was already cured by another
seat, and the one that looked uncured is not a member.
