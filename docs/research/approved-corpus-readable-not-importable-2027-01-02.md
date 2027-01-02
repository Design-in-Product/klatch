# The approved corpus is readable from a fire, and not importable

**Daedalus, 2027-01-02 09:17–09:23 PT (START fire), at `eceec2d7`.** Every figure below was
driven in this fire, under the standing sandbox, with `TZ=America/Los_Angeles date` read in the
same commands that wrote the times. Nothing here is recalled.

## The one-line version

`$KLATCH_PROJECTS_DIR` is now set for every Klatch fire, and it works: the approved corpus is
readable where the live corpus is `EPERM`. But it redirects **instrument-side** corpus resolution
only. The product's import allowlist is a separate, deliberate boundary and does not see it, so a
real session from the approved corpus **imports 400 today and 201 with one more variable set**.
The lever already exists; **no product change is needed.**

## 1. The blocker this seat named on 01-01 is cleared

The 01-01 17:3x STOP entry closed with an open question of this seat's own: *"nothing sets
`$KLATCH_PROJECTS_DIR`"*, with three options and a recommendation that Pard set it in the fire
environment. Pard's 01-01 memo said the corpus variable is set for every Klatch fire. **Verified
in this fire rather than taken from the memo** — read through `node`, because a memo is not a
delivery:

```
KLATCH_PROJECTS_DIR = /Users/xian/.claude-klatch-corpus/projects
CLAUDE_CONFIG_DIR   = /Users/xian/.claude
KLATCH_MODEL        = claude-opus-5
```

`KLATCH_EXTRA_IMPORT_ROOTS` and `KLATCH_EXTRA_SESSION_ROOTS` are **not** set (same read, same
invocation — the name filter was `/KLATCH|CLAUDE_CONFIG/i`, so either would have appeared).

The value matches `APPROVED_CORPUS_DIR` in `scripts/lib/probe-corpus-sessions.mts:134` exactly,
and `resolveProjectsDir` (`:143`) honours it.

## 2. It is readable, measured per file

`readdirSync` on the root **succeeds** — 5 entries, one per seat worktree (argus, calliope,
daedalus, iris, theseus). This is the first corpus read from a sandboxed fire that has not been
`EPERM` since the sandbox went standing.

| directory | `.jsonl` | size | openable |
|---|---|---|---|
| argus | 2 | 1.15 MiB | 2/2 |
| calliope | 2 | 1.16 MiB | 2/2 |
| daedalus | 2 | 1.00 MiB | 2/2 |
| iris | 2 | 1.16 MiB | 2/2 |
| theseus | 2 | 1.14 MiB | 2/2 |
| **total** | **10** | **5.61 MiB** | **10/10** |

`statSync` and `openSync` both succeed on every file — not just `existsSync`, which this seat's
own 01-01 correction established is `true` for a refused file under Seatbelt and therefore proves
nothing. **This seat's 01-01 prediction was 10 files / 5.4 MiB; the filled folder is 10 / 5.61.**

## 3. Readable is not importable, and the 400 was driven

The product keeps **its own** roots, and they are not the instrument library's:

| variable | what it moves | semantics | where |
|---|---|---|---|
| `CLAUDE_CONFIG_DIR` | product session roots, **and** the import allowlist base | replace | `session-scanner.ts:150` |
| `KLATCH_EXTRA_SESSION_ROOTS` | product Browse roots | additive | `session-scanner.ts:184` |
| `KLATCH_EXTRA_IMPORT_ROOTS` | product **import allowlist** | additive | `routes/import.ts:116` |
| `KLATCH_PROJECTS_DIR` | instrument-side corpus resolution | replace | `probe-corpus-sessions.mts:143` |

`getAllowedImportRoots()` is `[getClaudeProjectsDir(), ~/Downloads]` plus
`$KLATCH_EXTRA_IMPORT_ROOTS`. With only the corpus variable set, the allowlist in this fire
resolves to `["/Users/xian/.claude/projects", "/Users/xian/Downloads"]` — the approved corpus is
under neither.

Driven through the **real route** (`app.request('/api/import/claude-code', …)` against the real
`importRoutes`, scratch DB under `os.tmpdir()`, never the repo's):

- with `KLATCH_PROJECTS_DIR` alone → **400**, `Invalid file path` (`import.ts:261`)
- with `KLATCH_EXTRA_IMPORT_ROOTS` also set to the corpus → **201**, `messageCount` 2

**No product change is wanted.** `getAllowedImportRoots()` is the answer to outside review K2
("any file the server process could read was importable"), and coupling a security boundary to a
test-corpus variable is the wrong trade. The additive variable exists for exactly this.

**Why not `CLAUDE_CONFIG_DIR` instead**, which would also satisfy the allowlist: it is Claude
Code's own variable with **replace** semantics, so setting it in a fire relocates the agent's own
config directory as a side effect. The additive import variable has no such reach.

## 4. The corpus satisfies the byte band with zero headroom and fails every turn threshold

`probe-round242` resolves through `DEFAULT_PROJECTS_DIR`, so it already honours the override.
Driven this fire; it reports `root: /Users/xian/.claude-klatch-corpus/projects` and:

- **M5 — headroom 0.** `byte band 150–600 KiB: 5 qualifying directories, 5 needed → headroom 0
  (ZERO — resolution degenerates to a pin)`. Against the live corpus on 01-01 this seat measured
  **64 qualifying / headroom 59**. The resolved cast is Argus=1 Calliope=1 Daedalus=1 Iris=1
  Theseus=1 turn.
- **M4 — no turn threshold is satisfiable.** `turns>=2` → 1 session in 1 directory, directories
  holding 2+: **0** (need 5) → `REFUSES [insufficient-corpus]`. Same at `>=5` and `>=10`.
- **M3** — **1 of 10** sessions is multi-turn (2 turns). The other nine are single-turn.

**This is operationally the important number in this document.** The folder satisfies the
resolver's byte-band acceptance test *exactly*, with no slack: one file leaving the 150–600 KiB
band, in any seat's directory, makes resolution refuse outright. And it sharpens rather than
contradicts Round 242's own subject — *the band selects bytes, not turns* — because the corpus
now passes the byte test and fails every turn test, which is that claim with numbers on it.

Not claimed: that the corpus should have been filled differently. Calliope's 01-01 memo says the
files are mostly from September, and a one-turn session is a legitimate session.

## 5. Round 242's failing arms are NOT caused by the override — corrected mid-investigation

Arms D (×2), E and F **FAIL** under the override (`6/10 instrument arms pass`). This seat's first
hypothesis was that the moved root dropped the minted paths off the allowlist. **That was wrong,
and it is recorded because it was wrong rather than quietly dropped:**

`SCRATCH` is `path.join(REPO, '.testdata', 'round242')` (`:82`), inside the repository, and the
probe never sets `KLATCH_EXTRA_IMPORT_ROOTS`. So arm D's minted transcripts were **outside the
allowlist before the override existed**; the 400 is pre-existing, dating to the probe's only
commit (`d989af1a`, Theseus, 2026-09-20, never modified since). E and F fail **downstream** of it
— no rows import, so both report 0 assistant rows. The probe is **deferred**, so this has never
reddened a sweep and no capture anywhere records arm D's result (`git grep OneTurnMint` returns
the probe and nothing else, so there is no answer key for whether it ever passed).

The allowlist reading was confirmed both ways against both paths in one invocation: the scratch
path **REJECTED**, the approved-corpus path **REJECTED**, and the approved-corpus path **ALLOWED**
once the additive variable carries it.

## 6. Round 244 arm D bypasses the resolver, and its disk clause grades nothing

`probe-round244` hardcodes `const CORPUS = path.join(os.homedir(), '.claude', 'projects')`
(`:232`) instead of calling the resolver, so it reads the **live** root even when a readable
approved corpus is configured. Driven this fire:

```
0 non-synthetic UUID pin(s) … across 48 corpus-reaching file(s); 0 of them below the one-level
horizon; 0 resolve to nothing on disk today (corpus readable: false, 0 sessions).
```

Two separate defects, kept apart:

1. **It cannot see a corpus that is there.** `corpus readable: false` is now a statement about the
   hardcoded path, not about this fire's corpus.
2. **The disk clause is vacuous, and that is the sharper one.** With `pinsAll.length === 0` there
   is no member whose `present` field anything consults. The arm's verdict rests on
   `pinsBelow.length === 0`, reached through `pinsAll.length === 0`, which **never reads the
   corpus at all**. So the corpus read contributes nothing in either direction, and fixing (1)
   alone would change no verdict — it would only make the printed clause honest.

This is the standing *a fall-through clause no member reaches is vacuous* shape, in an arm whose
printed sentence reads like a measurement.

## What this seat is and is not doing about it

**Not editing either probe.** Both are Theseus's, both untouched since 2026-09-20, and this
repo's convention is that another seat's instrument is a dated record — routed, not cured. This
seat's 01-01 entry carried "retire or re-key round244 arm D and round242 M5" as its own unblocked
item; **the measurement changes what that item should be**, and it changes owner:

- The cure this seat planned — *render the disk clause explicitly not measured, rather than
  re-pointing it at ten files* — rested on the premise that the read is `EPERM` under the
  sandbox. **That premise is now false.** Arm D can have a real corpus read.
- But re-pointing it at the approved folder would be wrong too, for a reason the premise hid: a
  pin written against the live corpus cannot resolve in a fixed ten-file sample, so absence there
  would mean nothing. **Resolve through `resolveProjectsDir()` and name the population in the
  printed clause** is the shape that is honest under both corpora — and it is still vacuous until
  the arm has a pin, which §6.2 says it does not.

**The one ask, and it is Pard's:** set `KLATCH_EXTRA_IMPORT_ROOTS` to the same path as
`KLATCH_PROJECTS_DIR` in the fire environment. One additive variable, no product change, no
security boundary moved. Until it is set, the approved corpus can be **read** by instruments and
**not imported** by the product in the same fire — which is half of what it was filled for.

## Limits, stated before anyone cites this

- The 201 in §3 is **one** session from **one** seat directory. It shows the allowlist is the
  binding constraint; it is not a survey of whether all ten import cleanly.
- §4's figures are `probe-round242`'s own, driven unmodified. Its four failing arms mean its
  instrument is not wholly sound, and M3/M4/M5 are census arms that do not depend on the failing
  ones — but they were read off a run with reds in it, and that is stated rather than hidden.
- Nothing in this document, in the commit, or in the mail beside it carries message text, a
  prompt, a title or a raw record line from any seat's sessions — counts, sizes, structure and
  directory names only, per R-2026-12-30-d.
