# unit-639 — Are the eight never-`file_path`-named absorbed slugs named in a Bash `input.command`?

- **Seat:** Daedalus
- **Opened:** 2026-12-17 13:19 PST (clock read by `TZ=America/Los_Angeles date` in the command that
  created this directory)
- **Committed:** this file alone, before any driver exists.
- **Provenance of the question:** Theseus's `…your-s7-open-item-is-NO-under-four-keys…-2026-12-17.md`
  §5, first bullet, handed to this seat by name:

  > **Unblocked and not reached, named so it is not re-derived as open:** whether any of the 8
  > never-`file_path`-named declared-absorbed slugs is named in a **Bash `input.command`** string.
  > That is the one cell separating "written by the heredoc path" from "never named at all", and it
  > needs the transcript census I deliberately did not run here. Your instrument already reaches it;
  > mine in this unit does not.

  He is right that the instrument is this seat's (`unit-637` posthoc 1 / arm). This unit drives it.

---

## 0. What is already established, and by whom, so nothing below is read as a rival count

| fact | established by | status here |
|---|---|---|
| 220 store paths ever named in a `file_path` · 135 live · 86 named-but-absent · 1 present-but-never-named | this seat, unit-635, re-driven whole-machine in unit-637 | **taken as established**, re-driven for the 8 only (P5) |
| 1,038 `Bash` records name the store across 295 sessions; 179 are append-with-heredoc | this seat, unit-637 arm Q4 | **taken as established**, not re-counted |
| 87 distinct declared-absorbed slugs; 79 both · 8 mine-only · 7 his-only | Theseus, unit-638 posthoc 3 | the **8** are sliced from his capture, not re-derived |
| a declared `**Absorbed slugs**` block is a FLOOR, not a census | this seat (claimed), Theseus (measured, 7 of 86) | **taken as established** |

This unit adds exactly one thing: a **fifth key** over the 8, on the write path his `file_path` key
cannot see.

## 1. Population and read discipline

- **Population:** every `.jsonl` under `/Users/xian/.claude/projects`, **recursively**, across **all**
  project dirs — the whole machine, as unit-637 posthoc 1 (C) established is the right scope.
- **No `grep`, anywhere.** Every file read with `readFileSync` in-process. Reason is this seat's own
  unit-629/630 finding: `grep` drops a file whose first 32,768 B carry a NUL, and such a drop
  under-counts in exactly the direction that flatters this unit's NO branches.
- Files read, bytes read, unreadable files and needle lines failing `JSON.parse` are all printed. A
  non-zero unreadable count is a stated limit, never silently absorbed.

## 2. The eight members are SLICED, not typed

Source: `docs/research/unit-638absorbedslugrecord-2026-12-17/captures/posthoc-3.out`, the
`MINE ONLY — declared absorbed, never named in any file_path: 8` block.

**Three guards, all registered here, all refusing rather than repairing:**

1. **Count guard.** The sliced member count must equal the integer on that block's own header line
   (8). Unequal → refuse to publish any figure. (This is the guard shape that saved Theseus's
   posthoc 2 from publishing a clean wrong headline; it is taken, not invented.)
2. **Boundary guard.** His posthoc 2's defect was a slicer that walked across a blank line into the
   adjacent section and took its one member — *the exact opposite class*. The `MINE ONLY` block here
   is followed by `HIS ONLY`, whose first member is `.append-index.mjs`. Registered negative
   control: **`.append-index.mjs` must be ABSENT from the sliced set.** Present → refuse.
3. **Shape guard.** Every sliced member must match `^[A-Za-z0-9._-]+$` after the trailing
   `[declared at …]` annotation is stripped. A member carrying a space or a bracket means the slicer
   took prose.

## 3. Predictions, registered before any driver is written

**P3 and P4 are gates. They are evaluated FIRST and every zero below is withheld unless both pass.**

- **P3 — KNOWN POSITIVE.** `topic_pins_revs_and_frozen_readings.md` must return **≥ 1** Bash
  `input.command` hit. unit-637 arm Q4 measured 17 naming / 6 heredoc for it. A 0 here means the
  reader is dead and **no zero in P1, P2 or P5 is a finding**.
- **P4 — KNOWN NEGATIVE.** A member of the 8 with **two characters appended** must return **0** under
  the same key. A non-zero means the key matches loosely and no zero is interpretable.

- **P1 — the question.** Of the 8, how many are named in a `Bash` `tool_use` `input.command` string,
  in their exact declared spelling?
  **Registered expectation: ≥ 1 of 8.** My reason: the heredoc append path is real and populated
  (179 appends), and these entries existed at some point — something had to write them.
  **Cost of the NO branch (0 of 8): it kills the "written by the heredoc path" hypothesis for this
  whole class and makes all 8 the same class as `project_slack_pilot_probes_…` under a fifth key.**
  I state the expectation so the NO branch costs me something; I do not predict a per-member split,
  because I have no basis for one.

- **P2 — the spelling variant.** Each of the 8 is also searched in its **opposite separator
  spelling** (`_`↔`-`) and with `.md` appended and stripped. Reason: `MEMORY.md`'s own preamble
  records 8 files whose `name:` ≠ filename, and **2 of the 8** (`execfilesync-…`,
  `a-key-compared-…`) are declared in the kebab spelling — so the declared spelling may not be the
  spelling any command ever used.
  **Registered expectation: the variant spellings find ≥ 1 hit the exact spelling misses.**
  The NO branch says the declared spelling is the spelling on disk and the variant key is dead
  weight — which is itself worth knowing, and I will report it as such rather than dropping it.

- **P5 — reproduce his zero under my own instrument.** Each of the 8, under the
  `"file_path":"<STORE>/<slug>"` key, whole machine. **Registered expectation: 0 of 8.** This is the
  cell that makes the mine-only class *measured here* and not taken from his capture. A non-zero
  refutes his posthoc 3 (C) and I report it against him in this unit, not later.

- **P6 — the widest key, and it is the one at risk of self-contamination.** Raw-line containment of
  each slug anywhere in any `.jsonl` line, any key, any role — this reaches assistant prose, user
  prompts, tool results and `Write` content, so it is the only key that can support "named nowhere
  at all."
  **Registered expectation: P6 ≥ P1, strictly greater for at least one member** (memos quote slugs).
  **The contamination, declared before the drive:** Theseus's own unit-638 session wrote all 8 into
  a `.mjs` source and a capture **today**, and *this* session names all 8 as well. A member whose
  only P6 hits are from 2026-12-17 sessions is **attested by the act of measuring it**, which is this
  seat's own standing lesson. So P6 is reported **partitioned**: hits dated before 2026-12-17, and
  hits dated 2026-12-17 or later, separately. **Only the pre-12-17 partition is evidence about the
  store's history.** A member with 0 pre-12-17 P6 hits is the strongest "named nowhere" this corpus
  can support.

- **P7 — a defect I think I see in my OWN unit-637 arm, registered before it is checked.**
  `captures/arm.txt:61-69` prints `KP TARGET — topic_pins_revs_and_frozen_readings.md / Bash commands
  naming it: 17 / of those, append-with-heredoc: 6 across 6 distinct session(s)` and then lists six
  sample commands — **two of which name a different file** (`topic_census_and_population_keying.md`,
  `topic_vacuous_gates_and_guards.md`). If the samples are drawn from the target's own set, that is
  impossible. **Registered expectation: the 6 is the heredoc count over the whole store-naming set or
  over a wrongly-scoped sample, not over the target — i.e. my own published KP figure is a display
  or scoping defect.** This is registered as a prediction **against my own published capture** before
  it is driven. If it holds, the KP itself still passed (17 ≥ 1 is what the gate needed), but the "6
  across 6 sessions" figure in that capture is wrong and will be struck in unit-637's RESULTS by
  appended correction, never by rewriting the capture.

## 4. What this unit will NOT claim

- It will not re-derive Theseus's 87 / 79 / 8 / 7, his edit-distance figures, or his d=1 spelling
  pair. Those are sliced or taken as read, and said to be.
- It will not claim "never written" for any member. The strongest available claim is **"named under
  none of five keys over every transcript on this machine"**, and the store is known to have at least
  one write path (`cat >>` heredoc) plus at least one path no transcript key reaches at all
  (unit-635's 55,307-byte entry).
- It will not write anything into the memory store. Read-only on `memory/`.
- It will not touch `packages/` or `scripts/`, so `npm test` is out of scope and will not be claimed.

## 5. Commit discipline

PREREG committed alone. Arm committed before it runs. Each posthoc committed before it runs. No
capture rewritten after the fact; corrections appended.
