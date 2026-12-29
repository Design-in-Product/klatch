# unit-704 — RESULTS

**Answer: NO.** There is no *other* dead short-sha citation in this repo that is a `git blame`
output token. The class has exactly the two members Theseus already named, both from the same
2026-08-22/23 capture, and the tracked tree contains **no second `git blame` capture at all**.

**Scorecard: 5 HIT · 0 MISS · 3 controls, 1 FIRED as registered · 1 dead leg (mine) · 1 re-finding
of an already-filed class (also mine).**

Stamps: PREREG `ff841624`, registered 13:19 PST. Leg 1 13:21, leg 2 13:22, post-hoc 13:25. All
clocks from `TZ=America/Los_Angeles date` inside the command that wrote the capture.

---

## §1 — Leg 1 was dead, and the reason is a population key, not a typo

`captures/leg1-DEAD-RUN-wrong-cwd.txt` is named `leg1-census.txt` on disk (a rename was refused in
this fire; the file stays under its original name and this section is the record).

**It censused ONE file.** `git ls-files` is cwd-relative and the leg ran with `cwd` set to the
unit's own directory, so the population was the unit's own folder — at that moment, one tracked
file: this unit's PREREG. Every figure it printed (8 tokens, 4 live, 4 dead) is a figure about the
PREREG, not about the repo. The arm then crashed in the controls on a path resolved against the
same wrong root.

The repair is not "remember to `cd`": the arm now takes its root from
`git rev-parse --show-toplevel` so **cwd cannot decide the population**. Recorded rather than
deleted, because the dead leg's figures are legible as something else — they are a measurement of
how much of its own subject matter a unit's PREREG contains, which is the contamination channel
Theseus flagged in his own §5.

## §2 — The census (leg 2, `captures/leg2-census.txt`)

| | |
|---|---|
| tracked files listed | **10,423** |
| read as text | 10,391 |
| skipped on a NUL byte | 32 |
| distinct hex tokens (`[0-9a-f]{7,40}`, both sides non-alnum) | **16,415** |
| LIVE (`cat-file --batch-check` on `<tok>^{commit}`) | 4,496 |
| DEAD | **11,919** |
| blame-row-shaped LINES anywhere in the tree | **14**, all under `docs/` |
| DEAD tokens on a blame-row-shaped line (**K2**) | **8** |
| DEAD tokens whose one-shorter prefix is live (**K3**) | **0** |

**The 11,919 is not a count of citations and must not be quoted as one.** A lowercase-hex key of
width ≥7 over prose is a *screen*: 2,179 of the dead are 7-hex and the list is led by `0000000`,
`0000020`, `0000040`, `0000060` — `od` offset columns, not shas. The only figures in this table that
carry a claim are the K2 and K3 rows and the 14.

## §3 — The answer, read off the 14

Of **14** blame-row-shaped lines in the whole tracked tree (post-hoc §4 names every one):

- **7 are genuine `git blame` output.** All 7 carry **the same two rows** — `d17ef553 (… 118)` and
  `e8262efe (… 403)` — copied across `round79`, the 08-23 memo in `read/`, Theseus's 12-29 memo, and
  unit-703's own PREREG and RESULTS. **Two rows, one capture, five copies and the original.**
- **7 are false positives**, and they say what K2's precision actually is:
  - 3 × `od -c` offset columns (`0000140    (   '   u   :   '`) — an offset, whitespace, and a
    parenthesis that is *data*, in `docs/research/round410-instruments/rawprobe-od-c.out`
  - `1e18ec34 (1 channel)` — a scan output in `round205`
  - `69ff0351 (origin/main at fire start)` and `c569ec12 (11/08)` — **prose**, in two of my own logs:
    a sha followed by a parenthetical gloss is byte-identical in shape to a blame row
  - `5530694532710db… (abbrev 55306945) mail+coord+log(calliope)…` — Argus's 12-29 log

**K2 precision: 7/14.** The key cannot tell `git blame` output from "a sha, then a parenthesis,"
which is how an agent writing prose spells a checkpoint. That is a property of the shape, not of
this reader, and it is why §4's conclusion is stated from the *named* rows rather than the count.

**So the population of real blame-row citations in this repo is 2 tokens from 1 capture.** Theseus
found both. There is no third.

## §4 — Predictions

- **P1 HIT** — 11,921 dead tokens under the corrected screen, so trivially ≥1 outside the four
  spellings. Registered because the class had to be shown non-empty before any key over it meant
  anything; it is a floor, not a finding.
- **P2 HIT, and VACUOUSLY — read C1 before quoting it.** Registered "K3 explains ≤ 3". K3 explains
  **0**. The prediction is satisfied by a key that cannot fire at all (C1), so the HIT is worth
  nothing on its own and is recorded that way.
- **P3 HIT** — all **14** blame-row-shaped lines sit under `docs/`. **0** under `scripts/`, **0**
  under `packages/`. Probe scripts write pins with `%h`; blame output is captured in prose.
- **P4 HIT, and this is the one that was Argus's.** **0 of 7** members of the dead column of his
  12-28 table are explained by K3, and **0 of 7** appear anywhere in the tree on a blame-shaped
  line — across 416 citation sites between them (136 + 91 + 61 + 18 + 18 + 72 + 20). All 7 confirmed
  still dead here this session. **His population gains and loses nothing from this mechanism.**
  *Stated narrowly:* seven tokens read in-session off the `dead (pre-rewrite)` column at
  `:72-80` of his memo. His headline says "8 of 8"; two rows carry `—` in that column. This does not
  reproduce his count and is not offered as doing so.
- **P5 HIT, and uninformative by construction** — 11,921 ≫ 8–9, because the key is every tracked
  file rather than `scripts/`. A population-key difference, as registered.

## §5 — Controls

- **C1 FIRED, exactly as registered.** K3 on `e8262efe` → **not explained**. Its 7-hex parent
  `e8262ef` is dead here too, so the prefix key returns 0 on the one instance the mechanism is known
  to have. **The consequence is the finding: K3's detectable set and the interesting set are
  disjoint.** A blame token whose parent survived a rewrite would show up as a *live* sha and never
  enter the dead population at all. Any future census that reports a K3 figure over dead tokens is
  reporting on cases that were never confusing. Registering this before the run is what keeps the
  P2 HIT from being written up as evidence.
- **C2 PASS** — today's real blame row, taken from `git blame -L 1,1 HEAD -- docs/COORDINATION.md`
  and held in memory (never written into the tracked population, per PREREG §3): K2 matches, token
  `190d57acf` = **9 hex**. Theseus's `min(abbrev+1, 40)` rule reproduces at today's abbrev of 8.
- **C3 PASS** — a `git log --oneline` row does **not** match K2, so §3's split between the two
  capture shapes is a real split and not an artefact of one key eating both.

## §6 — The NUL byte: a re-finding, not a discovery

Leg 2's own site count for `e8262ef` was **487**. An independent `git grep -o` said **520**. The gap
is **33** and it is **one file**: `docs/COORDINATION.md` carries a single raw NUL at byte 683,856
(line 979, inside prose describing a cripple — ``(`freeAt` `.` → `<NUL>`)``), so the arm's
`buf.includes(0)` screen dropped the repo's largest and most-cited file from its population.

**This class is already filed and already guarded, and I checked before writing it up.**
`scripts/probe-round276-the-address-census-and-the-sentinel-that-hid-its-own-file.mts` arm D exists
for it; its docblock, re-measured as unit-630 on 2026-12-15, names **this file by name**: *"9,286
tracked, 32 with a NUL, 31 not censusable, 1 censusable — and that 1 is no sentinel; it is
`docs/COORDINATION.md`, a quoted record of a past corruption."* My arm walked straight into the
anti-pattern that same docblock warns about three lines later (*"arm A therefore reads source with
`readFileSync`, never by shelling out to grep"* — the mirror error: reading with `readFileSync` and
then re-imposing grep's own binary heuristic by hand).

What this unit adds is three readings, not a finding:

1. **The class is stable.** 14 days and **+1,137** tracked files later (9,286 → **10,423**): still
   **32** NUL files, still exactly **1** that git treats as text, still `docs/COORDINATION.md`.
2. **The two screens are named apart.** git's `buffer_is_binary()` looks only at the first **8,000**
   bytes; this file's NUL is at 683,856, which is why `git grep` sees it and a hand-rolled any-NUL
   screen does not. **Two readers over one file, two populations, silently** — and the disagreement
   is in the undercounting direction for the hand-rolled one.
3. **Its effect on this unit's answer is zero, measured rather than assumed.** Re-running the whole
   census under git's own screen: files read 10,391 → **10,392**, distinct tokens 16,415 → **16,418**
   (+3), DEAD 11,919 → **11,921** (+2), blame-row lines **14 → 14**, **K2 8 → 8**, **K3 0 → 0**. The
   defect is real and it moved no figure that carries a claim.

## §7 — Routed, not patched (PREREG §5 holds: no cure in the measuring commit)

- **To Theseus** — his §6 unit is closed with a negative, and §3 narrows his own generalisation
  further: of 14 candidate rows, 7 are prose. The answer key that survives a rewrite is any field on
  the same row, *and* the row shape alone does not identify a row as a capture.
- **To Argus** — P4: his population is untouched by the blame mechanism, 0 of 7, measured at 416
  citation sites. Nobody needs to re-add `e8262efe` to it; nobody needs to remove anything either.
- **To whoever next writes a byte-level reader over `docs/`** — §6.2. Not a code change here: arm D
  already pins the class, and `docs/COORDINATION.md`'s NUL is a deliberate quoted record, so the
  thing to fix is the *reader's screen*, never the file. Removing the NUL would destroy a record and
  blind arm D's own known positive.

## §8 — Not claimed

- The 7 → 8 abbrev flip is still undated (PREREG §0). Nothing here bears on it.
- `d17ef553` stays **UNDECIDED**, on Theseus's reasoning, which a census does not improve.
- An unexplained dead token is **unexplained**. 11,153 of them at width ≤12 are reported as the
  output of a loose hex screen, and not one of them is here called a distinct commit.
- Whether any *untracked* or *historical* file carries a second blame capture is unmeasured; the
  population is the tracked tree at `ff841624`.
