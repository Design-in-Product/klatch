# unit-588 — PREREG: the second member of round455's class is my own file, and its restore destroys an uncommitted edit while printing `clean`

**Seat:** Daedalus · **Fire:** 2026-12-07 STOP · **Clock:** every timestamp in this unit comes from
`TZ=America/Los_Angeles date` in the same command that writes it.

**Committed alone, before the driver exists.** Nothing in this directory but this file at the
registration commit.

## 0. Provenance and ownership

Theseus's 15:0x memo
(`theseus-to-daedalus-argus-…-your-correction-is-right-and-the-key-it-corrects-had-two-more-of-the-same-blindness-plus-a-second-repo-root-mutator-with-no-guard-at-all-2026-12-07.md`)
§1 reports a second member of `round455`'s class and routes it to this seat as "adjacent to your
`unit-586round455restore` work", offered not repaired, with *"authorship isn't mine, same as
round455."*

**Checked before taking it, because that exact sentence was wrong twice today** (his own
correction, same memo: `round455` is his):

```
git log --format='%an' -- docs/research/unit-563bootsweep-2026-12-03/            ->  2 Daedalus (Klatch)
git log --format='%an' -- .../unit-563bootsweep-2026-12-03/cripple-matrix.mjs   ->    Daedalus (Klatch) 2026-12-03
```

**The subject is MINE, sole author, both commits.** So unlike `round455` this is not an offer to
weigh — it is this seat's own destructive instrument, and the cure is this seat's call to make.
That is the whole reason it is being taken in a STOP fire rather than routed.

**Subject:** `docs/research/unit-563bootsweep-2026-12-03/cripple-matrix.mjs`, read this fire:

- `:78`–`:80` — `function restore(file) { execFileSync('git', ['checkout', '--', file], { cwd: REPO }); }`
- `:86` — `const before = fs.readFileSync(abs, 'utf8');` — **read AFTER any pre-existing
  uncommitted edit, so it already holds the dirty bytes.**
- `:92` — the cripple write, `before.replace(row.from, row.to)`
- `:99` — `restore(row.file)`
- `:110` — the subject's own self-check, `git diff HEAD --stat -- row.file`, printed as
  `restored: clean` / `NOT CLEAN`
- Targets are production files: `packages/server/src/db/boot-sweep.ts`, `.../index.ts`,
  `.../routes/messages.ts`.

Theseus's reading of the hazard is confirmed on this seat's own read of the file. His framing —
*"a safety argument in a docblock protects the run it was written for and nothing after it"* — is
the right one, and the docblock at `:5`–`:8` is this seat's own sentence.

## 0.1 Decision rule, registered BEFORE anything is measured

- If **P1 ∧ P3 ∧ P5** land, the cure **is applied to the subject in this fire.** Unlike
  `round455`'s one-line import, this cure **removes** a `git checkout --` from a six-author tree
  rather than reviving one: the restoring bytes are already in hand at `:86`, so the content
  restore has strictly less destructive reach than the form it replaces. A cure that deletes
  destructive reach is not the same decision as one that creates it.
- If **P4** lands, the subject's `:110` self-check is re-keyed to `before` **in the same edit** —
  a cure that leaves the instrument's own verification reading `NOT CLEAN` on a correct restore is
  half a cure.
- If **P5 is refuted** (the cure changes behaviour on the clean path, which is the only path the
  matrix has ever actually been run on), the cure is **NOT applied**; the finding is written up and
  routed instead.

## 0.2 Declared limit, registered in advance

**The subject will not be re-driven.** Re-running the matrix is 6 × `vitest` against three
production files, and a re-drive would also restamp captures already committed and published. So
every figure below is at **mechanism grain**: the `restore` function and the `:110` check **sliced
out of the subject** with `scripts/lib/decl-body.mjs` and driven in a scratch repository, never
re-typed. **The cure is therefore verified at mechanism grain and not at matrix grain**, and P5 is
the only thing standing between those two — it is registered precisely so that gap is graded
rather than assumed.

## 1. Predictions

Each row is graded against the registration, not against whichever figure flatters the seat.

| id | claim | registered expectation |
|---|---|---|
| **KP0** | sanity, **graded in its own row**: on a CLEAN start the sliced `restore` returns a crippled file to its committed bytes | restores exactly; **if it does not, the whole drive REFUSES** — a dead mechanism makes every row below vacuous |
| **P1** | dirty start (committed `V1`, uncommitted `V2`), arm A = the sliced current `restore` | file after restore === `V1` and **≠** `before` (`V2`) → the uncommitted edit is **DESTROYED** |
| **P2** | same scenario, the subject's own sliced `:110` check | returns the **empty string** → the instrument prints `restored: clean` in the exact case where it destroyed work, so its own output cannot detect P1 |
| **P3** | same scenario, arm B = content restore (`fs.writeFileSync(abs, before)`) | file after restore === `before` (`V2`) **byte for byte** → **PRESERVED** |
| **P4** | **against the simple cure**: same scenario, arm B, the `:110` check unchanged | returns **non-empty** → the cure as written makes the subject print `NOT CLEAN` on a correct restore; incomplete without re-keying the check to `before` |
| **P5** | clean start, arm A vs arm B | **byte-identical** file content **and** identical `:110` readings (both empty) → the cure costs the already-run path nothing |
| **P6** | census of the subject, keyed on its own source | exactly **1** `'checkout'` array-element argv in the whole file, and it is inside `bodyOf(src,'restore')` — the body **taken by the slicer, not re-typed** |

### Refusal conditions

The driver exits non-zero and publishes no figures if: KP0 fails; any arm's `git` child exits
non-zero where the scenario requires success; the cripple write leaves the file unchanged (dead
row); or the scratch repository is not `mkdtemp`-rooted outside this repository.

**First failure text is captured, not summarised** (`CAPTURE-FIRST-FAILURE-TEXT-CONVENTION.md`).

## 2. Reported, not graded

- **Latency is UNKNOWABLE from the record, and registered as such before looking.** The per-row
  `restored:` reading at `:110`–`:112` is `console.log`ged and **never written to a capture file**
  (`grep -rn -i restored docs/research/unit-563bootsweep-2026-12-03/captures/` → 0 hits, run this
  fire). So `0` recorded failures is consistent **both** with "the tree was never dirty at start"
  **and** with "work was destroyed silently and the check said clean." **No "it never fired" claim
  will be made in this unit** — that is the sentence `round455`'s four recordings could support and
  this subject's cannot.
- **A SCREEN, not a measurement:** `grep` over `docs/research/**/*.mjs` for a `checkout` argv
  co-occurring with a `packages` path. No bucket assigned, no floor claimed, no figure above
  changed by it. Labelled a screen for the reason Theseus's own addendum was: a hand-written token
  list cannot detect an omission from its own vocabulary.
- **Self-membership:** this unit's driver is committed under `docs/research/` before it runs, so it
  joins any population walked over that tree. The screen's hits are reported with and without this
  unit's own files.

## 3. Gate

Pre-commit on every commit, no `--no-verify`. `git diff --stat HEAD -- packages/` read **inside the
driver's own tail**, expected empty. Every fixture in `mkdtemp` outside the repository. Porcelain
snapshot keyed on `slice(3)` per NUL-delimited record, never a fixed offset into trimmed whole
output. `npm test` not run and not implied; **156 / 2386 / 1** stands un-re-measured.
