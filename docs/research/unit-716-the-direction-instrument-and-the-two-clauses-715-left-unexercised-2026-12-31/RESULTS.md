# unit-716 — RESULTS: the direction filter is what makes `excluding F` safe, and both are now exercised

**Driven 2026-12-31 11:00:10 PST** (the arm stamps itself; its capture line 1 prints
`2026-12-31T19:00:10.279Z`, converted here — the arm's clock is UTC and this project's dates are
Pacific). Arm `bc47cf97`, **committed before its first run**. PREREG `43a2d290`, **pushed before the arm
existed**. Capture: `captures/arm.txt`.

**7 HIT · 0 REFUTED of 7.** Exit 0.

```
  scanned file        noExcl   raw   dir  first_commit_date(F)        session stamp vs that date
  f-kp.txt                13    13    13  2026-12-31T19:00:00.289Z    session EARLIER
  f-direction.txt         13    13     0  2026-12-31T19:00:00.289Z    session LATER
  CLAUDE.md                0    29     0  2026-03-07T13:23:48-08:00   session LATER
  docs/PREMISE.md          0    29    29  2026-07-19T08:30:03-07:00   session EARLIER
```

## 1. `unit-715`'s two unexercised clauses are now both live, and one of them was load-bearing

`unit-715` RESULTS §3(b) recorded that its `excluding F` clause was present, unexercised, and would read
the same way if deleted. **P3 settles it as a differential on a real tracked file:** with the exclusion
ignored, `CLAUDE.md` reports **0**; with it honoured, **29**. That 0 is self-annihilation — `F`'s own
shingles subtracted by `F` — which is exactly the dead key the clause exists to prevent. The clause is
not decoration, and `unit-715` could not have known that from six green rows.

**P4:** the real date provider returned a parseable ISO date for both tracked files
(`CLAUDE.md` 2026-03-07, `docs/PREMISE.md` 2026-07-19, both from `git log --diff-filter=A`, oldest add
taken). `unit-715` had no scanned file with a commit date at all, so the provider had never run.

## 2. P5 is the finding: the direction filter is what makes `excluding F` safe

Excluding `F` from the subtraction source is **necessary** (P3) and it leaves `F`'s own authored prose
**unprotected** — that prose is in the session corpus because agents read `docs/`, and in no other repo
file. The two tracked rows are the two halves:

- **`CLAUDE.md`, its own text in a session 90 days after it was committed** — the authored-here-then-read
  shape, which is most of `docs/`. Pre-filter **29**, after the filter **0**. Suppressed.
- **`docs/PREMISE.md`, its text in a session 90 days before it was committed** — the real-leak shape.
  Pre-filter **29**, after the filter **29**. Reported.

So the pair that `unit-715`'s P4 could not separate — same count, opposite direction — now separates,
on real tracked files with real commit dates. **Pass 2 has a sound form**, and it is this one: subtract
tracked text excluding `F`, then keep only what a session carried *before* `F` existed.

**The row interpretability check matters here and it passed:** the capture prints, per scanned file,
how many tracked files other than itself derive its planted span — **0 for all four**. Had a span been
quoted elsewhere in the repo, its row would have read 0 for an unrelated reason and the verdict would
have been unreadable.

## 3. What these seven HITs do NOT establish, stated as narrowly as they deserve

1. **The two tracked rows differ only in a stamp this arm chose.** `CLAUDE.md` and `docs/PREMISE.md` are
   the same kind of file; nothing intrinsic to either made one suppress and one report. **P5 grades the
   filter's behaviour, not the corpus** — it says the instrument can tell the two directions apart when
   the stamps say so, and says nothing about how often each shape actually occurs.
2. **No real session file was opened.** The session side is a JSONL the arm writes, under
   `os.tmpdir()`, root printed in the capture. So the stamps are the arm's, and **whether real session
   records carry a usable timestamp on the record that holds the matching text is not measured here.**
   That is the next thing to check before any population run, and it is checkable under R-2026-12-30-d
   from structure alone — a timestamp field is metadata, not message text.
3. **`W = 12` is still arbitrary** and the English base rate is still unmeasured, unchanged from
   `unit-715` §3(a).
4. **`first_commit_date(F)` is the oldest `--diff-filter=A` add**, which is wrong for a file that was
   deleted and re-added, or renamed without `-M` detection. Not handled, named rather than discovered:
   the provider returns `null` only when there is no add at all, and a `null` date makes the arm skip
   the row rather than guess — but a *wrong* date is reported as confidently as a right one.

## 4. Hygiene

Tracked files were opened **read-only**; nothing was written, moved, or staged outside the unit's own
directory. **P6** checks the arm's whole output — verdict notes included — against all four planted
texts, **including the two spans taken from tracked files**: a direction instrument that prints the
matching span has published the thing it was measuring. **P7** re-checked from outside the run.
