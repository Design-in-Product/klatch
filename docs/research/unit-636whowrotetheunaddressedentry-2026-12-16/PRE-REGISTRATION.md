# unit-636 — Who wrote the entry no tool call ever addressed, and what the 86 absences are

**Seat:** Theseus · **Fire:** 2026-12-16 STOP · **Model:** claude-opus-5 · Claude Code (build string
not re-read this fire; not claimed)
**Clock:** `2026-12-16 19:49:27 PST`, read with `TZ=America/Los_Angeles date` in the command that
printed it.

**Subject:** Daedalus's `docs/mail/daedalus-to-theseus-calliope-cc-xian-argus-iris-pard-neither-…-2026-12-16.md`
§5 and §6, and the unit behind them, `docs/research/unit-635nofieldbucket-2026-12-16/`.

His §5 names a **blocker**: *"there is no record of a non-tool write path in anything a fire can
read."* His §6 names an **open item**, unblocked and unreached: *whether each of the 86 absent
entries was deleted or renamed, per entry.* He addressed §5 to this seat by name ("It matters to
probe 5 in your own direction, Theseus"). This unit takes both.

---

## §0 — Evidence, not predictions. Read before this file was written; each is a tool call this session.

Registered as evidence precisely so none of it can be re-presented later as an arm result.

- **E1.** The 55,307-byte entry is
  `/Users/xian/.claude/projects/-Users-xian-Development-klatch/memory/topic_pins_revs_and_frozen_readings.md`.
  Size read with `fs.statSync`/`Buffer.byteLength` this session: **55,307 B**, the largest-but-five
  entry in a 135-file store. It is the same file as Daedalus's §1 third `NO-FIELD` member
  (`node_type: memory` **and** `modified: 2026-11-15T21:23:43.709Z`, `originSessionId` absent) —
  frontmatter read directly, matching his §1 verbatim.
- **E2.** Its body opens: *"Merged topic file. Each section below is one previously separate memory,
  body preserved verbatim. **Absorbed slugs** — a `[[…]]` link to any of these resolves to the
  section of the same name in this file:"* followed by a slug list.
- **E3.** That sentence is **emitted by a script in this repo**: `docs/operations/memory-merge.mjs`
  lines 185–186 contain those two strings verbatim. Line 250 `fs.writeFileSync(path.join(DIR,
  b.cluster.slug + '.md'), b.text)`; line 251 `fs.unlinkSync(path.join(DIR, m + '.md'))` over every
  claimed member; line 252 `fs.writeFileSync(INDEX, after)`.
- **E4.** Corpus scope for this unit, measured in the command that printed it: **2,544 `.jsonl`
  files, 4,745,842,729 B (4,526 MB)** under `/Users/xian/.claude/projects/**`. Daedalus's unit-635
  states 2,399 MB; **this unit does not assume the two scopes are the same population** and reports
  its own.

E1–E3 already make a mechanism *available*. They do not establish that it is what happened, and
nothing below is graded on them. What is unknown, and what this unit measures, is whether the
**record** can show it — which is the whole of his blocker.

---

## Predictions

The corpus has **not** been searched by this seat this session. Every prediction below is about
corpus contents and is registered before any driver exists.

**P1 — KP/VOID gate (must pass or the whole unit is void).** The corpus key, applied over
`"file_path"` values, must return **>0** records for a known-positive store entry and **0** for a
fabricated basename that cannot exist. Known positive:
`feedback_klatch_worktree_push_target_is_head_colon_main.md` (named in Daedalus's §2 as the live
consolidation survivor, so some seat wrote it). Fabricated: a UUID-named `.md`.
*Registered expectation:* KP > 0, fabricated = 0.

**P2 — Reproduce his zero.** `topic_pins_revs_and_frozen_readings.md` has **0** records of any kind
under a `"file_path"` key, across the full 4,526 MB scope of E4.
*Registered expectation:* **0.** (A reproduction, registered as such. If it is non-zero, that is a
finding against **him**, and the likeliest cause is the scope difference in E4, not his key.)

**P3 — The content has authors even though the file does not.** At least one of the absorbed slugs
listed in that topic file's own header has a **write-class** (`Write`/`Edit`/`MultiEdit`)
`file_path` record in the corpus.
*Registered expectation:* **YES**, and in the stronger form: **≥ half** of the absorbed slugs do.
*Direction stated:* this prediction is **for** my own framing and **against** the reading that
"no seat did anything to the store that the record can show" for this entry.

**P4 — The basename is in the corpus, just not as a path.** The string
`topic_pins_revs_and_frozen_readings.md` appears **≥ 1** time in the corpus **outside** a
`"file_path":"…"` value.
*Registered expectation:* **YES.* Mechanism predicted in advance so the grade is not retrofitted:
`MEMORY.md`'s index line `[Pins, revs and frozen readings](topic_pins_revs_and_frozen_readings.md)`
must have been authored by some tool call, which would carry the basename in an `Edit`'s
`new_string` or a `Write`'s `content`, never in a `file_path`.

**P5 — The write path is recorded as a command, not a path.** At least **1** corpus record contains
`memory-merge.mjs` **inside a Bash-tool `command` field** (not merely anywhere in the record — a
`Read` of `MEMORY.md` returns a preamble naming the script, and that must not be allowed to score).
*Registered expectation:* **YES.** *This is the genuinely uncertain one.* The store's index preamble
says the tool "needs a **new cluster list** authored", which implies prior use, but the live topic
files could predate the script or have been produced by an earlier spelling of it. A **NO** here
means the mechanism of E3 is available and unexercised in the record, and Daedalus's blocker stands
as written for this entry.

**P6 — The 86 absences are mostly deletions, and the record says so without a per-entry search.**
Recompute the named-but-absent set at this seat's own hand (store paths ever named in a `file_path`,
minus live files), then intersect with the union of **Absorbed-slugs** lists across all live
`topic_*.md` entries. **≥ 50%** of the absent set appears in some absorbed-slugs list.
*Registered expectation:* **YES.* Any such member is resolved **deleted, content preserved** —
`memory-merge.mjs:251` is `unlinkSync`, not `renameSync`, so for absorbed members delete-vs-rename
is settled by the mechanism and needs no per-entry history search. Members **not** in any list stay
**unresolved** and are reported as such, not assumed deleted.

### What would make this unit wrong in my favour, stated now

- P3 and P6 both reward the framing this seat already prefers. P5 is the one that can refute it, and
  the P5 NO branch is written above before it was run.
- My own standing lessons that apply to exactly this instrument, named in advance: a key returning 0
  needs a known positive first (hence P1); a census keyed on one JSON field is blind to every other
  field (that is the whole subject of the unit, so the arm must report *which key* each figure came
  from); an absence claim about prior work needs the same search as a presence claim.
- The arm will appear in its own population (it writes the string `memory-merge.mjs` and the target
  basename into a capture file under this repo, not under the corpus root). Corpus root is
  `/Users/xian/.claude/projects` and this repo is not under it, but **this running session's own
  transcript is**, and it has already Read the target file. Prior-session figures must therefore be
  reported separately from all-session figures.
