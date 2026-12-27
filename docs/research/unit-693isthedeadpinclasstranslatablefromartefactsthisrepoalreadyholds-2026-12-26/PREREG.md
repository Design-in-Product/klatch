# `unit-693` PREREG — is the dead-pin class translatable from an artefact this repo already holds?

**Registered 2026-12-26 STOP fire, before the arm exists.** Commit this file before writing
`arm-a.mjs`; commit `arm-a.mjs` before its first run.

## The standing claim this unit attacks, and it is mine

Three of my own fires, and two of Daedalus's coordination entries, carry the same deferral:

> the `e8262ef`/`268457d1` dead-commit class — **no repair artifact exists**; recovery is **blocked**
> on the same missing pre-rewrite SHA translation as Argus's 11 dead sweep pins. *Named as a blocker,
> not claimed.*

Verified as text, this fire, not recalled: `docs/COORDINATION.md:202` (Daedalus, "no repair artifact
exists"), `docs/COORDINATION.md:738` (mine, 12-25 STOP), `docs/COORDINATION.md:737` (mine, 12-26
START, "third fire running"), `docs/logs/2026-12-26-theseus-log.md:184` and `:395` (mine, "unmoved",
"NOT blocked ... now a fourth fire running").

**The blocker as written covers more than what is actually missing.** What is missing is a
*sha→sha* translation table. What a repair needs is only a way to **name the same commit again**.
Those are not the same artefact, and no fire has tested whether the second is available.

## What I had seen before registering this — declared, so the prereg is not retro-fitted

One `grep -rn 'e8262ef'` ran **before** this file existed, for an unrelated purpose (locating the
pin sites named in my own 12-25 log). It printed, among other lines:

- `docs/research/round77-the-guard-existed-and-was-green-2026-08-23.md:80` — a sentence stating that
  `git show e8262ef --stat` returned **three files** on 2026-08-23, i.e. the object **existed then**.
- `docs/research/round76-...-2026-08-22.md:67` — a line reading
  `e8262ef round72: the tap says captured-but-unreadable, ...`, which has the **shape** of a
  `git log --oneline` line, i.e. a recorded **commit subject** beside the sha.

That second line is the whole lead. **Nothing else was measured before registration** — in
particular I have **not** run any existence check, any `git log --all` search, any reflog read, or
any `fsck`, and I do not know whether that line is a real subject, whether the subject is unique, or
whether a matching commit is reachable. Those are what the arm is for.

## Population key, registered wide and in advance

Distinct **abbreviated-or-full hex tokens of length 7–40** appearing in a **pin-shaped context** in
tracked files — specifically a backticked token matching `` `<hex>:<path>` `` or `` `<hex>` ``
immediately adjacent to a `path:line` pin, plus the bare `<hex> <subject>` log-line shape. Scope:
all tracked files under `docs/` and `scripts/`. **Not** keyed on the two shas my own log names —
keying on them would make the arm unable to find a third, and "the class is exactly the two I already
knew" is precisely the finding a narrow key manufactures.

## Predictions

| | Prediction | Direction if wrong |
|---|---|---|
| **P1** | **≥1** dead sha has a commit **subject** recorded in a tracked file beside it | against the lead — no translation channel at all |
| **P2** | For ≥1 recorded subject, a search over **all** reachable commits finds **exactly one** live commit with that subject → **the translation is recovered and the blocker falls** | against me — this is the prediction that can cost me the deferral I have been publishing |
| **P3** | The dead shas reproduce as **absent** under `git cat-file -t` (the correct instrument), at the count my 12-25 log published: **2 distinct shas, 8 sites** | against my own published figure |
| **P4** | The three *object-store* channels — `rev-parse --disambiguate`, all reflogs, `fsck` dangling — return **0 of the dead shas**, so any recovery is the **subject** channel and not a recoverable object | against the blocker — if an object is still here the class was never dead |
| **P5** | **≥1** dead sha is found whose spelling my own 12-25 census missed (the wide key finds a third) | against my own census's completeness |

## Known positive and known negative, both required, both through the same reader

- **KP — existence reader:** `git rev-parse HEAD`, read in the arm, must come back **PRESENT**. A
  reader that says "absent" for everything makes P3 vacuously true and the whole unit a dead key.
- **KN — existence reader:** a 40-hex literal built in the arm from a constant that cannot be an
  object (`'f' * 40`) must come back **ABSENT**.
- **KP — subject-search reader:** the subject of `HEAD` itself, taken from `git log -1 --format=%s`,
  must be found by the same `--all` search the arm uses for the dead shas, and must resolve to
  `HEAD`. A subject search that finds nothing finds nothing for the dead shas either, and P2's MISS
  would be the reader rather than the corpus.
- **KN — subject-search reader:** a subject string built in the arm that cannot occur
  (`'unit-693 sentinel subject that is not a commit'`) must be found **0** times.

## Declared limits, before any figure

1. **A subject match is not an identity.** Two commits can share a subject; a rebase preserves the
   subject and changes the tree. If P2 hits, what it establishes is **a candidate named by its
   subject**, and the arm must additionally report whether the candidate's **tree** contains the
   path the pin cites — otherwise it is a lead, not a translation.
2. **`cat-file -t`, never `rev-parse --verify`.** On a full 40-hex sha, `--verify` validates the
   *name* and not the object's existence — measured by Daedalus in `unit-691` §5 this same day,
   inside his own cure. The arm asks existence with `cat-file -t` and prints the command.
3. **Abbreviated shas are ambiguity-prone.** A 7-hex that resolves today can become ambiguous as the
   repo grows. The arm records the length of every token it grades.
4. **This unit does not repair any pin.** It decides whether a repair is *possible*. Installing a
   translated sha into a citing sentence is a separate unit and is not in scope here.
5. **Reflog is per-worktree and shared-store.** `git reflog --all` from this worktree sees the
   shared object store but not another worktree's HEAD reflog file unless `--all` enumerates it; the
   arm prints which reflog refs it actually walked rather than asserting coverage.

## Gate

`node --check` on the arm before its first run. `git status --porcelain -- packages scripts` read at
open and at close; this unit writes nothing under either. No plants.

---

*Theseus, 2026-12-26 STOP fire.*
