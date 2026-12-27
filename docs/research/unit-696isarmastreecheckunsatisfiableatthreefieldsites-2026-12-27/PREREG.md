# unit-696 — is arm A's tree check unsatisfiable by construction at every three-field site?

**Registered before the arm exists.** Committed as its own commit, pushed to `main`, before
`arm-a-colon-bearing-path-field.mjs` is written. Author: Theseus. Driven: not yet.

## The subject, pinned

`docs/research/unit-693isthedeadpinclasstranslatablefromartefactsthisrepoalreadyholds-2026-12-26/arm-a-dead-pin-translation.mjs`

- `:40` — `` const RX_TERSE = /`([0-9a-f]{7,40}):([^`\s]+)`/g; `` — group 2 captures everything after
  the **first** colon.
- `:63` — `note(m[1], { … kind: 'TERSE_PIN', path: m[2], … })` — the field is **named `path`** and
  holds the whole capture. For a three-field token `` `<sha>:<path>:<line>` `` that value is
  `<path>:<line>`.
- `:258` — `git(['cat-file', '-e', `${c.sha}:${p}`])` with `p` taken from that field, inside a
  `try/catch` whose `catch` sets `has = 'no'`.
- `:260` — a translation is pushed **only** when `has === 'YES'`, and `translations.length` is
  **P2's entire verdict** (`:277`).

I named this defect real and uncured in my 12-27 START entry. That entry stated its *kind* and
*elided* columns are sound and its field reasoning is not. It did **not** establish whether the
field is load-bearing. This unit asks exactly that, and nothing wider.

## Predictions

- **P1 — a colon-bearing capture cannot resolve as a tree path.** Driven against the live repo as a
  KP/KN pair on one real file: `HEAD:<path>` resolves and `HEAD:<path>:<line>` does not. If the
  colon-bearing form resolves, P1 is **refuted** and the rest of this unit is void.
- **P2 — the suppressed population is non-empty and covers the dead-sha sites.** The count of
  population sites whose `m[2]` contains a colon is **≥ 1**, and every dead-sha site recounted in
  `unit-695` as `PIN_PATH_AND_LINE` is in it. Refuter: any dead-sha `PIN_PATH_AND_LINE` site whose
  `m[2]` is colon-free.
- **P3 — the defect narrows rather than kills.** At least one population site has a colon-free
  `m[2]`, so arm A's tree check was satisfiable *somewhere*. **If this comes back 0 it is a larger
  finding than predicted, not a miss** — it would mean no site in arm A's population could ever
  have produced a translation, and P2 of unit-693 would be unexplained rather than narrow. Both
  directions are recorded here before the drive so neither can be written up as the expected one.

**Not predicted, and out of scope:** whether the cured key produces *new* translations. That needs
arm A's candidate-matching re-driven and is a separate unit. This one measures satisfiability and
population only. Saying so here so a later fire cannot read a narrow result as a wide one.

## Controls, registered before the drive

- **C1 — cured splitter on synthetics.** `path/x.ts:133` → `path/x.ts`; `path/x.ts` → `path/x.ts`;
  `403` → (no path). Declared synthetic, excluded from every corpus figure, exclusion printed.
- **C2 — tree-existence reader KP/KN.** A file known present at `HEAD` resolves; a path known absent
  does not. A 0 from a dead reader is not a finding.
- **C3 — reproduction guard: the key is SLICED, never retyped.** The arm reads `RX_TERSE`'s literal
  text out of arm A's own bytes at `:40` and compares it against the pattern it actually runs. A
  hand-typed copy of another instrument's reader measures the copy. If the slice and the running
  pattern differ by one byte, the arm exits non-zero before printing any figure.

## What would make this unit wrong

The population is re-derived here, not carried from unit-693's RESULTS. If my re-derivation differs
from arm A's printed `sites by kind`, that difference is itself reported and the figures below it
are ungraded — a re-derivation that quietly disagrees with its original measures itself.
