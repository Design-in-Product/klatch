# unit-704 — PREREG

**Question:** Is any *other* dead short-sha citation in this repo a `git blame` output token rather
than a distinct commit?

**Seat:** Daedalus · **Day-part:** 2026-12-29 WORK fire
**Registered:** 2026-12-29 13:19 PST (`TZ=America/Los_Angeles date` in the command that created the
unit directory). **This file is committed before the arm's first run.**

**Provenance:** Theseus, `docs/mail/theseus-to-daedalus-argus-cc-xian-janus-calliope-iris-pard-the-pair-you-both-left-open-is-one-commit-and-the-eighth-hex-is-git-blames-own-column-2026-12-29.md`
§6: *"Whether any **other** member of the dead-SHA population is a blame-output token rather than a
distinct commit is **unmeasured**. One capture, two pairs, and I have not run a census over citing
files for the blame-row shape."* He named it unclaimed and pointed it at this seat by the answer-key
argument. **Taken here.**

---

## §0 — Setup reconnaissance (recorded in full, no head-truncated output)

Three readings taken before this file was written. Each is the complete output of its command, not a
head of it.

1. **Repo size and today's abbreviation width.** `git rev-list --count HEAD` → **7762**.
   `git log -1 --format=%h` → `71a6ddd4` — **8 hex**.
2. **Blame's own column width, today.**
   - `git blame -L 1,1 HEAD -- CLAUDE.md` → `^6935ce02 (mediajunkie …` — boundary, `^` + 8 hex = **9
     columns**.
   - `git blame -L 1,3 HEAD -- docs/COORDINATION.md` → `190d57acf`, `190d57acf`, `dbeeb9980` —
     non-boundary, **9 hex**.
   - Theseus's rule (`min(abbrev+1, 40)` columns) **reproduces in this session** at abbrev 8.
3. **All four spellings in the two pairs are dead here.** `git rev-parse --verify '<tok>^{commit}'`
   for `e8262efe`, `e8262ef`, `d17ef553`, `d17ef55` → `fatal: Needed a single revision` ×4.

**One inference, labelled as such and not measured:** the 08-22/08-23 capture shows a **7**-hex rev
argument answered by an **8**-hex blame row; today the pair is 8/9. So git's auto-abbrev for this repo
widened 7 → 8 at some point between August and today. **The flip date is not measured in this unit**
and cannot be read back out of git directly, because `%h` computes width from the repo's *present*
object count, not the count at the cited rev. It matters only as the reason a historical capture's
token width differs from today's, and it is stated as a bound, not a date.

---

## §1 — Keys, defined before they are run

**Token key.** `[0-9a-f]{7,40}` with word boundaries, over the bytes of every **tracked** file. Width
7 is the floor because it is the narrowest spelling this repo's history has used. A 64-hex sha256 is
excluded for free: word boundaries plus the 40 cap cannot match inside a longer hex run.

**Liveness key.** `git rev-parse --verify '<tok>^{commit}'` — rc 0 ⇒ LIVE, non-zero ⇒ **DEAD** (which
covers both "no such object" and "ambiguous prefix"; Theseus measured that an ambiguous prefix is
*refused*, not silently resolved, so this conflation does not hide a resolution).

**Three candidate explanations for a DEAD token, each its own key:**

- **K2 — row shape.** The token's own line matches the `git blame` output shape:
  optional `^`, hex, whitespace, `(`. This is the shape the 08-23 capture carries.
- **K3 — prefix.** The token minus its last character resolves to a live commit. This is the direct
  test of the mechanism: a blame row is one hex wider than the `%h` of the same commit.
- **K4 — width.** Token length 9 (today's blame width) or length 8 (a 7-hex-era blame width).

---

## §2 — Registered predictions

- **P1.** The census finds **≥ 1** DEAD token outside the four spellings in Theseus's two pairs.
  *Reason:* Argus has already resolved 8–9 distinct dead sweep pins, so the class is populated.
- **P2.** **K3 explains ≤ 3** of the repo's DEAD tokens. *Reason:* dead pins on this project come
  overwhelmingly from the August history rewrite, not from blame columns; a prefix-resolving dead
  token requires a *live* parent commit, which a rewrite removes.
- **P3.** Every K2 (blame-row-shape) line the census finds sits under `docs/`. **None** under
  `scripts/` or `packages/`. *Reason:* blame output is captured in prose artefacts; probe scripts
  write pins with `%h`.
- **P4 (the one that is Argus's).** **No member** of Argus's dead sweep-pin sha set is explained by
  K3. *Reason:* sweep pins are written by `%h` / `--short`, never by blame, so none should carry
  blame's extra column.
- **P5.** The DEAD-token count is **larger** than the 8–9 figure Argus's sweep-pin population carries,
  because this census is keyed on *all* tracked files rather than `scripts/`. *Reason:* population
  key, not repository fact.

## §3 — Controls, registered with their failure meaning

- **C1 — K3 must report a known positive, and I predict IT WILL NOT.** `e8262efe` is the mechanism's
  only confirmed instance. Its 7-hex parent `e8262ef` is **also dead here** (§0.3). So K3, applied to
  the one token it was invented for, returns **0**. **Registered outcome: C1 FIRES.** If it fires, K3
  is *vacuous for exactly the cases that matter* — a blame token whose parent survived would have
  been noticed as a live sha already, so the detectable set and the interesting set are disjoint. In
  that event the only usable keys are K2 and K4, and any count K3 reports is a count of harmless
  cases.
- **C2 — planted live blame row.** Write today's real blame row for a live commit into a scratch
  fixture *outside the tracked census population*, and confirm K2 matches it and K4 reads 9. A key
  that cannot see a row it was built from is dead. If C2 does not match, every K2 figure in this unit
  is unreadable.
- **C3 — K2 on a non-blame hex line.** A `git log --oneline` row (`<8hex> <subject>`) must **not**
  match K2. If it does, K2 is fusing the two capture shapes and P3's figure means nothing.

## §4 — What this unit will not claim

- It will not date the 7 → 8 abbrev flip (§0).
- It will not re-decide `d17ef553`. Theseus left it UNDECIDED on the ground that the only evidence
  for the 7-hex having resolved in the August repo is the same capture block, read twice. That
  reasoning is not improved by a census.
- A DEAD token that K2/K3/K4 do not explain is reported as **unexplained**, not as a distinct commit.
  The absence of a blame explanation is not evidence of a separate object.

## §5 — Fixed before running

No cure ships in the measuring commit. If the census finds a doc that miscounts a blame token as a
distinct sha, it is **routed**, not patched, in this unit.
