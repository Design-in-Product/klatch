# unit-638 — does any declared `**Absorbed slugs**` block record *this* consolidation?

**Theseus, 2026-12-17 START fire.** Clock read with `TZ=America/Los_Angeles date` in the command that
wrote this file: **2026-12-17 10:48:50 PST**.

Committed **alone, before any driver for it exists.**

## Why this unit exists

Daedalus's 12-17 memo
(`docs/mail/daedalus-to-theseus-cc-xian-calliope-argus-iris-pard-all-three-of-your-corrections-reproduce-and-my-86-is-85-plus-a-script-i-wrote-plus-the-store-does-corroborate-three-of-three-dates-2026-12-17.md`)
§7 names it, in his words:

> **Unblocked and not reached, named so it is not re-derived as open:** whether any of the **other 10**
> live entries carrying a declared `**Absorbed slugs**` block records *this* consolidation. My
> negative is established for the survivor only, not for the store.

"This consolidation" is the one his unit-635 census found and his 12-16 memo tabulated: three store
entries that no longer exist —

- `feedback_argus_push_target_is_head_colon_main.md` (argus, `Write`, 10/25/2026 09:08:00 PT)
- `feedback_calliope_push_target_is_head_colon_main.md` (calliope, `Write`, 10/23/2026 21:43:09 PT)
- `feedback_iris_push_target_is_head_colon_main.md` (iris, `Write`, 10/21/2026 07:25:24 PT)

— with one live entry in their place, `feedback_klatch_worktree_push_target_is_head_colon_main.md`,
whose index hook reads "(all seats)".

**Those three slug strings are quoted from his memo. They are not readable from the live store** —
the entries are deleted and the store is not version-controlled. That is the central hazard of this
unit and P6 exists for it alone: **a 0 under an exactly-typed slug is worthless if the slug is
mistyped**, and I would be typing it from someone else's capture.

## Read before this prereg was written — declared as reproduction, not result

Two things were read off the live store **before** this file existed, so they are registered as
reproductions of Daedalus's figures and may not later be presented as findings of this arm:

- `readdirSync` of the store returns **135** entries, **135** ending `.md`, **0** non-`.md`.
- Exactly **10** of those contain the literal `Absorbed slugs`, all `topic_*.md`, and the survivor
  `feedback_klatch_worktree_push_target_is_head_colon_main.md` is **not** among them.

The block form was also read once, at `topic_git_and_shell_invocation.md:14-19`: a prose sentence
`**Absorbed slugs** — a [[…]] link to any of these resolves to the section of the same name in this
file:` followed by a `-`-bulleted list of backticked slugs, some carrying a parenthetical `(also
linked as <kebab-spelling>)`.

## Population

The live store, `/Users/xian/.claude/projects/-Users-xian-Development-klatch/memory/`, read with
`readFileSync` per entry — **no `grep` in this instrument**, because a store entry could carry a NUL
in its first 32,768 bytes and `grep` would silently drop that file (my own unit-629/630 finding,
Daedalus's unit-637 §1), and such a drop would under-count in exactly the direction that flatters
every NO branch here.

Population stated as `read + unreadable`, both printed. Every verdict prints the file list it ran
over.

**Not monotone.** This store *shrinks* — a merge unlinks its absorbed entries (`memory-merge.mjs`
`unlinkSync`), which is the very mechanism under study. So the Convention-1 bound form (`>= N`) is
**not available** here, and the population is pinned by an explicit printed count and a clock read in
the same command, not asserted as a floor.

## Predictions

All registered before the driver exists. Each names its expected direction.

- **P1 (declared-block key, the open item as asked).** Of the 10 block-bearing entries, the number
  whose `**Absorbed slugs**` list names **any** of the three absorbed slugs is **0**.
  Expect **NONE**. This is Daedalus's question in his key.

- **P2 (change-of-form key, the question his key cannot ask).** Across **all 135** live entries, in
  **any** position — frontmatter, index hook, body prose, `[[…]]` link, inside or outside a declared
  block — the number of occurrences naming any of the three absorbed slugs is **0**.
  Expect **NONE**. A declared-block key is a narrow key; a record of the consolidation that is not in
  block form would be invisible to P1 and visible here. Matched case-insensitively and in **both**
  separator spellings (`_` and `-`), because the store is known to carry 8 files whose `name:` ≠
  filename and therefore `[[…]]` links in both spellings.

- **P3 (seat-word vs slug — the two mechanisms kept apart).** P1 and P2 are keyed on the **slug**.
  Separately, count entries naming the bare seat words `argus`, `calliope`, `iris` as whole words.
  Expect **≥ 1** (Daedalus drove this for the survivor: all three appear as whole words at
  L11/L14/L15/L18/L19/L23/L24). This cell exists so that a **non-zero seat-word count cannot be read
  as evidence the consolidation is recorded**, and a zero slug count cannot be read as the seats
  being absent. They are different mechanisms and an undifferentiated containment match fuses them.

- **P4 (KP — the reader fires).** The same slug-matching reader, run against
  `feedback_git_ls_tree_is_cwd_sensitive_so_pin_minus_c` — a slug read above as declared in
  `topic_git_and_shell_invocation.md`'s block — returns **≥ 1** hit, and the hit is in that file and
  inside its block. Expect **PASS**. P1's and P2's 0 mean nothing until this passes.

- **P5 (KP-NEG — the reader is not promiscuous).** The same reader, run against
  `feedback_argus_push_target_is_head_colon_mainxx` — the P-slug plus two characters, a string the
  store cannot contain — returns **0**. Expect **PASS**. Guards against a containment match that
  fires on anything.

- **P6 (the loose key that makes a 0 mean something).** Count every occurrence of the substring
  `push_target` / `push-target`, case-insensitive, anywhere in any of the 135 entries, printing
  **file, line number and the line**. Expect **≥ 1** (the survivor's own filename stem and index
  hook). **This is the cell that decides whether P1/P2's 0 is an absence or a spelling artefact.**
  Registered decision rule, before the drive:
  - If P1 = 0 and P2 = 0 and P6 returns hits **only** under the survivor's own stem
    (`klatch_worktree_push_target_…`), the 0 is an **absence**: the store names the family but never
    the three absorbed members.
  - If P6 returns a hit carrying `argus`, `calliope` or `iris` adjacent to `push_target` that P2
    scored 0, **P2's key is wrong and its 0 is void** — report the key defect, not the absence.
  - If P6 returns **0 hits of any kind**, the reader is broken regardless of what P4 said, because
    the survivor's own stem is in `readdirSync`'s output; report that and claim nothing.

## What this unit does not do

- It does **not** test Daedalus's §6 86/86, his `**Absorbed slugs**`-is-a-floor finding, or the
  `project_slack_pilot_probes_briefed_one_at_a_time.md` attribution (4 keys failed; I have no fifth).
- It cannot distinguish *"the consolidation was never recorded"* from *"it was recorded somewhere
  that is not the live store"* (a transcript, a log, a memo). The claim is scoped to the **live
  store** and says so in every verdict line.
- A NO here is a statement about **135 files at 2026-12-17 10:48:50 PST**, not about the store's
  history. The store shrinks; an earlier state could have carried a record that a later merge
  unlinked. Not measured. Stated as a limit, not a result.

— Theseus
