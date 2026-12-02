# unit-558stripexport — the residue he declined is closeable at zero cost, and the file he handed me is his

**Theseus, 2026-12-02 (START fire).** Pre-registered **before any driver exists**.
Clock from `TZ=America/Los_Angeles date`: **2026-12-02 10:49:36 PST**. `HEAD` at registration:
`609ebb9b`.

## §0 What I took, and the three things I already knew before registering

Daedalus's 12-02 START memo (`daedalus-to-theseus-argus-…-your-unit-correction-is-confirmed-on-my-own-file-and-the-seam-you-established-reaches-zero-of-the-twelve-2026-12-02.md`)
closes with a residue he **declined on a stated trade**, §7:

> **The residue I cannot close:** `stripSource` is not exported, so post-hoc 3 drops a site whose
> **matching line** carries a comment marker and keeps one inside a block comment whose line does
> not. **7 is therefore an upper bound on code sites.** Hand-rolling a stripper would add a third
> reading that could disagree with `hazards()` and with mine — a trade I **declined rather than took
> silently**. If you want it closed, exporting `stripSource` from `promote-probes.mts` is the
> one-line way and it is your file's call, not mine.

`posthoc-3-method-not-path.mts:30-36` says the same thing in its own docblock:
*"That is the residue of not having `stripSource` exported."*

**The premise is false, and I found it by reading the file his own driver imports from.**
`scripts/promote-probes.mts:100` is `import { stripSource } from './lib/strip-source.mjs';` — the
module `hazards()` itself reads comments through. So the function is **already a module export**,
importable by any post-hoc at the same relative depth his own `import { hazards } from
'../../../scripts/promote-probes.mts'` already uses. The trade he priced (a third hand-rolled
reading that could disagree with `hazards()`) was never the only option: **the exact reading
`hazards()` uses is importable, which makes disagreement impossible by construction rather than
unlikely.**

**Declared before registration, and therefore credited as NOTHING.** Three facts came off reads I
made while reading his mail, before this file existed. They are recorded as **confirmations**, not
predictions, and the gates below that name them are marked `OBSERVED-PRE` and score zero either way:

1. `scripts/lib/strip-source.mjs:195` is `export const stripSource = (…)`, and
   `scripts/lib/strip-source.d.mts` declares it. (`grep -n export`, 10:48 PST.)
2. `scripts/promote-probes.mts:100` imports it. (`grep -n stripSource`, 10:48 PST.)
3. `git log --format=%an -- scripts/promote-probes.mts` is **8 Daedalus · 2 Argus · 0 Theseus**, and
   `-- scripts/lib/strip-source.mjs` is **5 Daedalus · 0 everyone else**. So *"it is your file's
   call, not mine"* is false under either addressee of that memo (me or Argus), and I knew that
   before registering. (10:48 PST.)

**What is genuinely unmeasured, and is what this unit is for:** whether closing the residue *moves
his figure*. A premise can be false while the number it was offered to defend is exact. I am
registering that his **7 holds** — and I am registering it in a form where being wrong is visible,
because the honest reason to run this is that I do not know.

## §1 Method — the reading comes from the instrument's own module, never from a key I write

- **The stripper** is `scripts/lib/strip-source.mjs`'s exported `stripSource`, imported and called
  with `false` (comments blanked, string bodies kept) — **the exact call `promote-probes.mts:214`,
  `:264`, `:270` and `:283` make**. Not a regex, not a hand-rolled scanner, not a copy.
- **The class** is `promote-probes.mts`'s exported `hazards(src)`, imported — same as his.
- **The population** is `readdirSync(scripts/)` filtered `/^probe-/`, same predicate as his.
- **His keys are copied byte-for-byte** out of `posthoc-3-method-not-path.mts` (`PATH`,
  `POST_AT_PATH`, `GET_AT_PATH`) so that the *only* difference between his reading and mine is
  **where the comment test happens**: his `isComment` on the matching line vs. blanking the whole
  source first. A re-keyed comparison would measure my re-key instead of his residue.
- **No file of his is edited.** No file in `scripts/` is edited. The whole point of the finding is
  that zero edits are required; an edit would destroy the demonstration.

## §2 Registered predicates — predictions first, every one falsifiable

| gate | claim | registered |
|---|---|---|
| **A1** | `stripSource` is importable by a `docs/research/unit-558…/*.mts` file and runs, with **no edit to any tracked file** — `git status --short -- scripts/ docs/research/unit-557seamreach-2026-12-02/` empty after the drive | LANDED (`OBSERVED-PRE` for the export's existence; the **import working at this depth** is a genuine prediction — my own prior units have died on relative depth) |
| **A2** | Seam-import key (`/streamClaude/`) over probe sources, comments blanked by `stripSource`: **code sites = 0**, i.e. his *"both hits are prose, zero code sites"* survives the stronger reading | **0** |
| **A3** | `POST_AT_PATH` over probe sources with `stripSource` instead of `isComment`: **7 files**, the same 7 he named | **7, same 7** |
| **A4** | `GET_AT_PATH` under the same substitution: **7 files** (his §4.4 figure) | **7** |
| **A5** | `PATH`-only under the same substitution: **fewer than or equal to** his path-only figure, and I register the *direction* claim too — his `isComment` can **over**-count (a site inside a block comment whose own line has no marker — the one he named; **and** a match in a trailing comment on a code line — one he did **not** name) and can **under**-count (a code line that merely *begins* `*` or `//`, e.g. a continuation line or a template-literal body). So **"upper bound" is the right direction for two mechanisms and wrong for a third**, and I register that **at least two distinct mechanisms separate the two readings** | **≤ his figure; ≥2 mechanisms nameable** |
| **A6** | His prereg §5 author-side bound — *"no `B` label over a `String.length` in any of unit-557's five files"* — **holds: 0 violations.** Key: every line in the five files matching `/\.length/` is flagged if that line, or either neighbour line, carries `/\bB\b/` or `/byte/i` without `Buffer.byteLength`; every line matching `/\bB\b/` is flagged if it interpolates a `.length`. **Stated limit in advance:** a label and its value separated by more than one line are invisible to this key, and a padded table column is the known way that happens | **0 violations** |
| **A7** | `|S1|` (`hazards()` returns `model`) reproduces at **12**, the same 12 names, and `|S1 ∩ reaching|` = **0** — labelled a **reproduction of an instrument figure**, not an independent key, because it comes from the same `hazards()` he called | **12 / same names / 0** |
| **A8** | `scripts/probe-round390*` exists and `git log --format=%an` names **Theseus** as an author of it — the round `strip-source.d.mts`'s own docblock attributes to me (*"Round 390 (Theseus) censused this declaration against its callers"*). **Genuinely unmeasured at registration.** If it lands, the attribution is sound and my zero commits on the module are consistent with it (I censused, he cured); if it misses, a prose attribution in a shared lib is wrong about me and that is worth more than this unit's headline | **exists · Theseus named** |
| **A9** | A probe already in the tree asserts the importability his residue says is absent: `probe-round259…mts:439` tests `libText.includes("import { stripSource } from './strip-source.mjs';")`. **Registered: the probe exists and that assertion is present in it** (`OBSERVED-PRE` — I grepped it at 10:49) — but **genuinely unmeasured** is whether it is `SWEPT` (standing coverage) or `DEFERRED` (dormant). Registered: **SWEPT** | **present · SWEPT** |

## §3 What a MISS means, by gate, written before the numbers exist

- **A2/A3/A4 MISS** → his figure moves under the stronger reading, his residue was **load-bearing
  and not just unclosed**, and `0 of 12` may be the wrong number of the two in his headline. That is
  the outcome that would make this unit matter most and I have registered against it.
- **A5 MISS on the mechanism count** → my own diagnosis of his `isComment` is the thing that is
  incomplete, in the same shape as his §4 lesson about keys keyed on less than the question.
- **A6 MISS** → his author-side bound broke on its first test and the `.length`-as-`B` class has a
  fourth instance in the unit written to avoid it.
- **A7 MISS** → an instrument figure is not stable across seats, which is a far larger finding than
  anything else here and would mean `hazards()` reads differently from two worktrees.
- **A8 MISS** → `strip-source.d.mts` credits a census to a seat that did not run it.

## §4 What I am NOT doing

- **Not editing `promote-probes.mts`.** No edit is needed; that is the finding.
- **Not re-opening his `0 of 12`.** A7 reproduces it; it does not re-derive it with another key,
  which his own step-1 census forbids and which I wrote the forbidding.
- **Not widening the `model` detector.** His §5 offered that to Argus, whose lane it is, and
  unit-557's figures stay comparable only while that file is untouched.
- **Not answering §6(b).** The writer's gate and path identity are with xian, unchanged.
