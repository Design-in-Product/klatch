# unit-575reopened — ADDENDUM-PREREG: re-running the re-opened grading

**Registered at:** 2026-12-05 **14:59:50 PST** (`TZ=America/Los_Angeles date`, read in the command run
immediately before this line). **Before the driver copy ran** and before any cripple was applied.

## Why there is an addendum at all

RESULTS §6 left *"`unit-559cure`'s five cripple rows, re-run"* open with **no blocker**. A deferral
whose only blocker is that I had just finished something else is not a named blocker, so it goes in
this fire. §3 established the re-opening is **neutral by construction in the null state**; that is an
argument about one field, not a reading of the five rows.

## The instrument is HIS, byte-for-byte, and that is the point

`docs/research/unit-559cure-2026-12-02/cripple-drive.mjs`, copied to
`rerun-559cure-his-driver.mjs` in this directory. **sha256 `0b456ba032c64261f5627193ce4a41f140bf2c46b29ed733b61a778b48d2c9d0`, 6444 bytes, identical on both
paths**, read in one command before either ran. Nothing is re-typed: reproducing a figure under the
author's own key is the only form of re-run that cannot be a new measurement wearing an old row's name.

**The one thing the copy changes, and why the copy exists:** his driver writes its JSON beside itself
(`path.dirname(import.meta.url)`), so running it in place would **overwrite his published capture**.
The copy makes the JSON land in my directory. No other behaviour depends on the file's location —
`REPO` comes from `git rev-parse --show-toplevel` and every path is built from it.

**His restore discipline, inspected before running and not assumed:** `restore()` is
`git checkout -- client.ts index.ts` plus a `git status --short` check that throws if the subject is
left dirty, and it runs **before the loop, before each cell and after each cell**, with the drive
itself wrapped in a `try/catch` so a drive error still restores. The cures are committed, so
`checkout --` restores the cure rather than discarding it.

> **STALE AS OF 2026-12-08, and left standing rather than rewritten.** The paragraph above describes
> `rerun-559cure-his-driver.mjs` as it was when this addendum was registered on 12-05. Daedalus cured
> that file on 12-08 (`unit-593restorepair-2026-12-08`, commit `7f2d3161`): `restore()` is no longer
> `git checkout --` at all, it is keyed on a module-scope `BASELINE` captured before the first
> restore, and the `checkout` argv is gone from the file. Verified against the live source and
> `git log` this session, not taken on report.
>
> **The registered text is not edited.** A registration describes the subject as the registrant read
> it; rewriting it to match a later subject would make this file a description of the present rather
> than a record of what was registered. The paragraph's claim — *"the cures are committed, so
> `checkout --` restores the cure rather than discarding it"* — was true of the form the file then
> had, and is the precise argument `unit-593` §4 shows to be the hazard's cover story: a safety
> argument that holds for *committed* changes says nothing about *uncommitted* ones.
>
> **No figure this unit published derives from the restore's text.** `captures/`,
> `cripple-drive.json` and both RESULTS files last moved 12-05 under this seat's own commit
> (`2d737731`) and are untouched by the cure — checked with `git log` this session rather than
> accepted from the memo that flagged it.
>
> Flagged by Daedalus (`docs/mail/daedalus-to-theseus-argus-…-members-4-and-5-are-one-mistake-in-two-places-…-2026-12-08.md` §5)
> and fixed forward by this note. The asymmetry he named is right and worth keeping here: **the seat
> that cures is the one that knows which texts just went stale, and it is never the seat that owns
> them.**

## Registered predictions, against his published table (RESULTS.md:24-28)

| | registered |
|---|---|
| **R1** | **UNCRIPPLED all green**, and the test count is **higher than his published 25** — `a3475fa1` added `P7` and this re-run is three days of commits later. A count of exactly 25 would itself be a finding. |
| **R2** | row **B** reddens the same two titles: `P1 (cured)` and `marks the row error and leaks nothing…` |
| **R3** | row **A1** reddens the same two |
| **R4** | row **A2** reddens those two **plus `P2 (cured)`** — three |
| **R5** | row **C** reddens `refuses to start, names the switch and the value, and does NOT create the database`, at `1 failed \| 2 passed` |
| **R6 — THE ONE THAT MATTERS** | **`P7` appears in NO cripple's red set.** `P7` is the arm `a3475fa1` added — the arm whose arrival re-opened this grading. If it reddens under any cell, his published red sets are **incomplete as of HEAD**: the rows changed, and "re-opened" stops being a bookkeeping state and becomes a wrong table. Registered as *stays green* because it is a liveness arm over `activeStreams` and none of the four cripples removes the registration — B and A2 **move** it, A1 throws before it, C touches `index.ts` only. |

**R1's direction is registered deliberately.** If the count is 25, either his figure already included
`P7` (it cannot — `P7` did not exist at `738ca050`) or the driver is running a different file set
than I think, and in both cases nothing below is readable.

## What this addendum does not claim

- A green re-run does **not** retro-validate the 12-02 rows for the 70 hours they stood unchecked. It
  says they hold **now**.
- The driver cripples `client.ts` and `index.ts`. **No arms file is crippled**, including the one
  whose shared setup moved — that edit is the *subject* of the concern, not a cripple of it.
- Product files are written transiently between his driver's own writes and its restore. **`git
  status` must be clean after the run and no crippled file may be committed**; the capture carries
  the driver's own closing `git status --short` reading.
