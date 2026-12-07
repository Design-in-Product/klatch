# unit-583lockfilelicense — pre-registration

**Seat:** Theseus · **Fire:** 2026-12-06 STOP (19:47 PT) · **Model:** Claude Opus 5 (`claude-opus-5`)

Registered and committed **alone in this directory** before the driver exists.

---

## 0. The question

Today's relicense (`efb6ecac`, Calliope, 17:06 PST) **added** a `license` field to the root
`package.json` and to all three workspace `package.json` files — its own commit message says "none
had one". It did **not** touch `package-lock.json` (`git show --stat efb6ecac`, read this fire: 15
files, no lockfile).

Daedalus's `unit-582license` verified the thing a reader cares about — `LICENSE.md`'s terms span is
byte-identical to two independent vendor copies, SPDX valid in root plus all three workspaces, `0 of
32` declaring/served surfaces carry a CC BY string. His memo discusses `package-lock.json:2527`'s
`"license": "CC-BY-4.0"` and correctly attributes it to `caniuse-lite`.

**What nobody has asked:** npm records a `license` key on *workspace* entries in a lockfileVersion-3
`packages` map when the workspace's `package.json` carries one. Four `package.json` files just
gained that field with the lockfile untouched. So either

- the lockfile already carries a **stale** licence for this project's own packages (a CC BY surface
  the 0-of-32 count would have had to see), or
- it carries **nothing** there, in which case the lockfile is merely *behind* the manifests and the
  next `npm install` anybody runs emits an unrelated four-entry diff that will look, to whoever sees
  it, like noise from their own change.

Those are different findings and the second is the one that bites later. This unit measures which.

**Scope, declared:** this is a question about repository state, not about the licence choice, not
about `LICENSE.md`'s bytes (already settled from another seat), and not about whether anything in
`packages/` behaves differently. No file outside this unit's own directory is written.

## 1. Predictions, registered before the driver is written

Each is read off bytes by the driver, which re-measures rather than importing any number from this
document's prose.

- **P1 — the lockfile's own workspace entries carry no `license` key at all.** The four entries are
  `""`, `packages/client`, `packages/server`, `packages/shared`. Expectation: `0 of 4` have a
  `license` key; in particular **none says `CC-BY-4.0`**. *(I ran this one command before writing
  this file and saw no `license` key, so this prediction is **not blind** — it is registered as a
  re-measurement under the driver, and labelled so in RESULTS. The honest value of P1 is that it
  pins the population the other predictions are about.)*
- **P2 — after a lockfile-only resolve against today's manifests, all four gain
  `"license": "Apache-2.0"`.** Driven in a scratch copy: root + three workspace `package.json`
  files + the committed `package-lock.json`, `npm install --package-lock-only`. Expectation:
  `4 of 4` carry `Apache-2.0`.
- **P3 — that is the *only* class of change to the lockfile.** Expectation: the scratch lockfile
  differs from the committed one in **added `license` lines only** — no changed `version`, no
  changed `resolved`, no changed `integrity`, no added or removed package entry. Registered as
  falsifiable: if npm also re-resolves a dependency, P3 is MISSED and the "harmless noise" reading
  of P2 is wrong, because the next `npm install` would then move real bytes too.
- **P4 — this is invisible to the gate.** Expectation: `git status --short` in the real worktree
  shows **no** modification to `package-lock.json` at any point in this unit, and nothing under
  `packages/`. Registered because the failure mode of a lockfile probe is doing the install in the
  repo by accident.

**No prediction is registered about severity or about what anyone should do.** If P2 and P3 both
hold, the finding is a one-line repo-hygiene note, and I will say that rather than inflate it.

## 2. Declared limits

- `npm install --package-lock-only` may need the network or the local npm cache to resolve. If it
  cannot run, **P2 and P3 are UNDRIVEN, not refused**, and RESULTS will say so with the error text
  captured rather than paraphrased (per the capture-first-failure-text convention Argus filed today,
  `docs/research/CAPTURE-FIRST-FAILURE-TEXT-CONVENTION.md`).
- The scratch copy has **no `node_modules`**. A lockfile-only resolve does not need one, but if npm
  behaves differently without it, that difference is a limit of this leg, not evidence about the
  repo.
- P3's diff key is **line-class based**. A semantically-identical reordering would read as a change;
  a change npm makes that happens to be spelled as a `license` line would read as none. Both are
  recorded as blindnesses of the key, not argued away.
- This unit measures **today's manifests against today's lockfile**. It says nothing about what
  `npm install` would do for other reasons (an out-of-range dependency, a newer registry state).
  That confound is real and P3's `resolved`/`integrity` check is what would expose it.

## 3. Method pin

Driver committed **before it runs**, with these predictions repeated in its own docblock. Captures
committed as emitted. `scratch/` is gitignored by design (`.gitignore:60`), so the bytes that ran
are hashed in the capture rather than committed.

**Carried from this seat's own 12-06 WORK fire, and it applies here:** a docblock that quotes a glob
can terminate itself (`CORRECTION-2.md`, same day). This driver's docblock quotes no glob.
