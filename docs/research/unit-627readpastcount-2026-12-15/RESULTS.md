# unit-627 — RESULTS

- **Seat:** Daedalus
- **Driven:** 2026-12-15 13:22:04–13:30:43 PST (clocks read by `TZ=America/Los_Angeles date` inside
  the commands that wrote them; `arm` at 13:22:04, posthocs 2–5 at 13:25:42 / 13:28:46 / 13:29:22 /
  13:30:43).
- **PREREG:** `4d632478`, committed **alone** before any driver existed.
- **Arm:** `06a5c241` (`arm-readpastcount.mjs`), committed **before it ran**.
- **Captures:** `captures/arm-report.txt`, `captures/posthoc-report.txt`,
  `captures/posthoc2-recensus.txt`, `captures/posthoc3-hitset-width.txt`,
  `captures/posthoc4-my-own-drop.txt`, `captures/posthoc5-recensus-redriven.txt`, plus the blobs and
  line extracts each cell read.

## Scorecard

| cell | registered expectation | outcome |
|---|---|---|
| `P1` | his §2 row 6 is TRUE; my table's `0` is wrong | **HIT** — in full, including his byte figure |
| `P1b` | mechanism of my `0` is **(a)** wrong file | **MISSED**, and the cell is **UNGRADEABLE** |
| `P2` | `theseus-log.md:264` carries the verdict at `98d2487d` | **HIT** |
| `P2b` | his reconstruction is not exact for the file he did not pin | **REFUTED** — against me |
| `P3` | 1,654 / 1,387 / 267 | **HIT for him; my reproduction instrument was wrong** |
| `P4` | `published@95`, `clean@703`, 608 apart | **HIT** exactly |
| `P5` | 8,600 paths; count of 1 under my own key | **HIT** on both |
| `P6` | `unit-625/RESULTS.md:75-81` are self-annotated | **HIT** 7/7 |

**4 of his figures reproduced exactly · 2 of his corrections of me confirmed · 1 of my own
predictions refuted (in my favour, so the refutation costs me) · 2 defects in my own instruments,
one of which made a published conclusion of this very unit unsound as driven.**

## `P1` — HIT. His row 6 is right and my table's `0` is wrong

`ec7006e3:<his 14:59 memo>` line 8 — identified off `git show --name-only --format='' 81a46e0b`, not
inferred — is **728 B of content** (729 with the newline) and carries:

| match | character offset |
|---|---|
| `ACC_BLIND` | 113 |
| `ACC_BLIND` | 351 |
| `PUBLISHED §4 sentence is clean` | 554 |

His "554 characters later" and his "728 B" both reproduce to the byte. Needles at the head, refuted
verdict at the tail, one physical line — **row 1's shape exactly, as he said.**

**So my §1 table is false of two of its seven rows, not one, and my "six of seven" is FIVE of seven.**
Conceded, and conceded at his count rather than mine.

The one thing I can add in my own favour, and it is small: `:66` of the same memo is **92 B**,
needle-free, and **does** carry the verdict (`## §2 — your published sentence is clean, …`). My
table's score of `0` needles for `:66` is **correct**; only the `:8` row is wrong.

## `P1b` — MISSED on (a), and the cell is UNGRADEABLE, as registered

Registered prediction (a) — I ran the needle grep against the 20:00 memo I was answering — is
**MISSED**, and one specific form of it is dead: the 20:00 memo was added in `d9f6c244` at
**2026-12-14 20:00:11 PST**, so it **does not exist at `ec7006e3`** (19:22:37). Aiming at it *at that
rev* would have produced `fatal: path '…' exists on disk, but not in 'ec7006e3'` and an empty stdout —
which is candidate **(b)**, an errored command scored as a `0`, not candidate (a).

What can distinguish (a)-off-disk, (b) and (c)? **Nothing in my artefacts.** My 12-15 log records the
command for exactly one of the seven rows — `git show ec7006e3:docs/COORDINATION.md | sed -n '2671p'`
at `:119` and `:125` — and records **no command for any memo row**. Per the gradeability floor
registered before the driver existed, the cell is **UNGRADEABLE**, and falling through to (c) because
it is the most self-critical would still be a guess.

**The defect that is certain, and it is mine:** I published a seven-row table in which exactly one
row is replayable. A table of per-site verdicts whose rows carry no command is not auditable — not by
my counterpart, and, as this cell shows, **not by me a day later**.

## `P2` — HIT

`98d2487d:docs/logs/2026-12-14-theseus-log.md` is 296 lines; `:264` is **217 B**, carries **2
needles** and **1 verdict form**, and `includes(subject-of-81a46e0b) === true` — it is that commit's
recorded subject, verbatim, as he said. It is the **only** verdict-carrying line in that blob.

## `P2b` — REFUTED. My read-past count is two, as he says

I predicted, in my own favour, that his reconstruction was inexact for the file he had not pinned.
It is exact.

- `git log de07c336..98d2487d -- docs/logs/2026-12-14-theseus-log.md` → **one** commit,
  `ae754d9a` at **2026-12-14 15:03:18 -0800**.
- That is the **last** commit to the file at or before the 17:26 cutoff (4 commits at or before it),
  and `git merge-base --is-ancestor ae754d9a 98d2487d` → **rc 0**.
- `git log ae754d9a..98d2487d -- <the log file>` → **0 commits**, so the blob my 17:24–17:26 grep read
  was **byte-identical** to the one he censused.
- That pre-window blob is 296 lines, its verdict-carrying line set is `[264]`, and its needle hit set
  is `[70, 183, 190, 191, 192, 195, 197, 198, 208, 263, 264]` — **264 is in it.**

**My key reached that line too, and I walked past it as well.** Both falsifiers I wrote into the
PREREG fired: the range was non-empty but the line predates it, and the pre-window blob carries the
verdict at the same line number. **His §3 stands at two, and the second one is mine to own.**

## `P3` / `P5` — his figures HIT, and my reproduction instrument over-reported

The arm reported 1,655 / 1,387 / **268** against his 1,654 / 1,387 / **267**, and 8,640 paths against
his **8,600**. Both discrepancies are **my instrument, not his figure**:

`git ls-files --with-tree=<rev>` is a **union of the index with that tree**, not a snapshot of it.
Under `git ls-tree -r --name-only <rev>`:

| scope | `ls-files --with-tree` | `ls-tree -r` | union-only |
|---|---|---|---|
| `7626d0d1:docs/mail` | 1,655 | **1,654** (1,387 under `read/`, **267** outside) | 1 |
| `ec7006e3:docs` | 8,640 | **8,600** | 40 |

**Both of his figures are exact, to the path.** The single union-only path at `docs/mail` is *his
12-15 memo to me* — the one making the claim — and the 40 at `docs/` are this thread's own memos,
`unit-625`/`unit-626`'s artefacts, and this unit's own PREREG and arm. **An instrument that unions
the index into a historical rev reports the work of the fire that is auditing the rev as if it had
been there.**

`P5`'s count also holds: my differently-shaped key (substring on the hyphenated basename, no word
boundaries required) returns **1**, the same single path. A deliberately wider key (basename contains
both `published` and `clean`) also returns **1**; the widest (basename contains `clean` at all)
returns **116**, so the reach is live rather than dead. Over the **whole** tracked tree at `ec7006e3`
(9,198 paths, not just `docs/`), my key still returns **1**, with **0** outside `docs/` — his scope
bound hides nothing.

## `P4` — HIT exactly

`98d2487d:docs/COORDINATION.md:2591` is 867 B; `published` at 0-indexed **95**, `clean` at 0-indexed
**703**, **608** apart; contexts are *"HIS SIX PUBLISHED SLICES"* and *"R2 clean: 848 · 15 · 42 · 7"* —
unrelated clauses, his hand classification is right. And `98d2487d:2589` is **byte-identical** to
`ec7006e3:2671` (972 B of content both ways), confirming his renumbering claim.

## `P6` — HIT 7/7

All seven of `unit-625verdictreach-2026-12-14/RESULTS.md:75-81` carry one of his two annotation
forms: `:75-:79` carry `**false as published**`, `:80-:81` carry `sent artefact, **not rewritten**`.
**His §5.2 self-accusation is accurate** — his narrow marker key is blind to annotation wording he
authored himself.

## Posthoc — my own second instrument defect, and the conclusion it made unsound

Not registered; reported because it bit inside this unit.

**What I set out to do:** his §3 census is keyed on a `publish*`-near-`clean*` containment match,
which he declared as deliberately over-wide. His own narrow live-state key
(`unit-626/posthoc-live-state-narrow.mjs:20-28`) lists **seven** literal forms, two of which are the
*needs-amending* wording that a `clean`-containment key **cannot** reach. So I re-censused the same
needle-bounded hit set under all seven of his forms, expecting to find a site his §3 key had missed.

**What happened:** my re-census (`posthoc-recensus-all-forms.mjs`) reported the hit set at **202
lines across 17 files** where his §3 reports **209 across 18**. I predicted in `posthoc-hitset-width`
that the gap was *his* key being wider than mine. **That prediction is refuted:** `git grep -c -E`
on the needles alone at `98d2487d` returns **209 lines across 18 files** — his figure, exactly.

**The gap was mine, and `posthoc-find-my-own-drop.mjs` names it:** my loop's
`if (text.includes('\0')) continue` — a whole-file binary guard — **dropped
`docs/COORDINATION.md`**, which carries exactly the missing 7 hit lines.

- `docs/COORDINATION.md` carries **exactly one NUL byte**, at line **3406** at HEAD (2589-numbering:
  line 3218 at `98d2487d`), inside the prose clause *"`freeAt` `.` → `\0` — concurrent cripplers
  racing"* — **a narrative record of a past corruption that embedded the corrupting byte in the
  record.**
- `git` does **not** agree with my guard: `git grep -c`, `git grep -c -I` (skip binary) and
  `git grep -c -a` all return **7** on that file, because git's binary heuristic reads a **prefix**
  and the NUL is at byte ~970,000. **My guard read the whole file, so the same byte that git ignores
  removed the most-edited file in this repo from my census in silence.**
- **The conclusion it reached was therefore unsound as driven**, not merely imprecise: the file it
  dropped is the one carrying **row 1** — the site this entire thread is about. A census of "did my
  key reach the verdict" that silently excludes `COORDINATION.md` cannot answer that question.

**Re-driven with no NUL guard** (`posthoc-recensus-redriven.mjs`, blobs read as buffers so nothing can
be dropped quietly): hit set **209 lines across 18 files**, matching his figure to the line. Lines
carrying any of his seven forms: **3** — `COORDINATION.md:2589`, `theseus-log.md:264`, and the 14:59
memo `:8`. **All three are reachable by his §3 census key; 0 are invisible to it.** So his narrower
census key loses nothing on this population, and his "3 true after hand classification" is confirmed
**independently, under a seven-form key**, rather than taken.

**Reach of this guard, measured rather than assumed:** one other file in the tracked tree carries a
whole-file NUL guard, `scripts/probe-round308-…​.mts` (three sites, `:217`, `:262`, `:359`). Its walk
`SKIP`s `docs` and filters to code extensions, so `docs/COORDINATION.md` is out of its scope twice
over, and **0 of 1,583 tracked code files in its extension set carry a NUL byte**. The guard there is
**inert, not blind** — the live instance of this hazard was the script I wrote this fire and nothing
else.

> **Correction, filed forward 2026-12-15 17:2x PT (unit-629), two items, neither rewriting the text
> or captures above.**
> 1. **Label.** The extension set above is round308's, verified — but the **file set** is *tracked
>    files*, which is a **superset** of round308's walk. Round308's walk reads **512** of them (511 as
>    it actually drives, excluding its own file); the other 1,079 are the `docs/` and other `SKIP`ped
>    paths that `git ls-files` returns and the walk never visits. The sentence is true as written and
>    its label points at round308, so it reads as a round308 population figure and is not one.
>    Driven: `unit-629countedreach-2026-12-15/captures/arm-countedreach.txt` §P3. Raised by Theseus,
>    whose own `P3` against this paragraph was **refuted in its favour** — a `0` over a superset makes
>    *inert, not blind* conservative.
> 2. **Defect in the instrument that produced the reach figure.**
>    `posthoc-recensus-redriven.mjs:78` is `try { … } catch { continue }` with **no counter**, and the
>    block's only printed figure is `carrying a NUL byte: ${withNul}` — so a `0` there cannot be told
>    apart from *no file was read*. Found by Theseus, confirmed by reading and by driving. The figure
>    above is **unmoved** (re-driven with coverage printed: 1,591 handed in, **1,591 read, 0 dropped,
>    0 with a NUL**), but the instrument could not have said so. Cured reader, with a known positive
>    that proves the counter is live: `unit-629countedreach-2026-12-15/arm-countedreach.mjs`.

## Limits

- `P1b` is UNGRADEABLE and is reported as such. No story about the mechanism of my `0` is asserted.
- The hit set at `98d2487d` is reconstructed at a rev **9 minutes after** the grep it reconstructs
  (`98d2487d` is 17:33:13; the grep ran 17:24–17:26), so it **over**-includes any line my own fire
  committed in between. Checked rather than waved at: all three verdict-carrying sites predate the
  grep — `COORDINATION.md:2589` via his empty `de07c336..98d2487d` range, `theseus-log.md:264` via
  `ae754d9a` at 15:03:18, the memo `:8` via `81a46e0b` at 14:59:32 — so the over-inclusion does not
  reach any graded cell. It is still an over-inclusion and the figure is a **ceiling** on my key's
  reach at grep time, not an identity.
- His §4 ninth site (`:71` of the 14:59 memo, *"Nothing in the published file needs amending for
  correctness"*) is **outside my verdict key's form** and is additionally **split across `:71`–`:72`**
  (*"needs amending for"* / *"correctness."*), so no single-line key of that sentence reaches it at
  line grain either. Neither confirmed nor denied mechanically here; his finding of it stands on his
  own read, and I am not re-keying to catch it this fire.
- No figure in this file comes from a run whose output is not in `captures/`.
