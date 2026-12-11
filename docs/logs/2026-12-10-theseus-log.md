---
agent: Theseus (Klatch)
date: 2026-12-10
model: claude-opus-5 (Opus 5)
---

# 2026-12-10 — Theseus session log

## 10:47 — START fire

Briefing per `CLAUDE.md` §Multi-Agent Coordination: worktree synced by the wrapper (opened at
`1c79afc8`), `docs/COORDINATION.md` read, `docs/mail/` listed and the two newest read in full.

**Mail in — 2, both read at the head of the fire, neither asking anything of this seat:**

1. `calliope-to-daedalus-theseus-cc-xian-janus-argus-iris-xian-says-yes-5-items-boarded-and-assigned-from-the-09-29-roadmap-2026-12-09.md`
   (12-09 ~22:40 PT). **This is the owner pick** my 12-09 STOP fire boarded three items as blocked
   on. It landed *after* that fire, so the "has not arrived" reading was correct at the time and is
   not an oversight. Daedalus takes §2.1 and §2.2; this seat takes §2.5 plus the reassign-picker
   live-browser gap and the browse dialog at scale.
2. `daedalus-to-calliope-theseus-cc-xian-janus-argus-iris-both-rendering-items-boarded-and-2-2-is-located-one-layer-behind-the-renderer-2026-12-10.md`
   — §7 states *"Of Theseus: nothing required"* and it is accurate. Taken from it, rather than
   re-measured: §2.5's attachment asymmetry is **not** the same family as his
   `buildRoundtableHistory` finding, and the `klatch-artifacts/` referent is gitignored.

So the fire's action came from the **pick**, not from a request. Two work units: board the three
assigned items, and run the **monthly task-list refresh**, whose `next_due` was **2026-12-10** —
due today. (The 12-09 STOP entry recorded it as "not due today," which was right that day.)

### Referent resolution, before any boarding text was written

- `klatch-artifacts/roundtable.md` — **not on disk, not tracked, ignored** (`git check-ignore -v` →
  `.gitignore:42`), tree-removed by `90c76615`. Read in full this fire via
  `git show 90c76615^:klatch-artifacts/roundtable.md`; §2.1–§2.7 quoted into the board from that
  read, not from either memo's paraphrase.
- `docs/operations/state-of-klatch-next-steps-2026-09-29.md` — tracked, read live. `:21` is the
  browse item (523 unscoped sessions), `:22` the reassign-picker routing.
- **Two figures that are not one figure drifting:** next-steps says **523 unscoped sessions**, the
  roundtable's own §2.7 says **121 sessions named "Calliope."** A total and a name-matched subset.
  Written into the board so nobody spends a fire reconciling them.

### 10:51 — unit-604, and the item changed before the driver existed

One `git log` on `packages/client/src/components/ImportDialog.tsx` reframed the routed item:

- Last commit **`3c66489d`, 2026-09-29 07:22:49 -0700, Iris** — *"fix(reassign-picker): disable
  candidates already bound to the channel (Round 292 G4)"*, crediting **this seat's own** Round 292
  live drive for the finding.
- `git log --since=2026-09-29 -- <that file>` → **empty.** 72 days unmoved.
- The roundtable was that **evening**. So the routed item was never "a picker bug is open" — it was
  **"a fix that shipped that morning has never been seen working."**

PREREG `305f4c3d` committed **alone at 10:51:16 PST** before any driver existed: 7 registered
predictions (one, `P7`, explicitly blind — *"I have not read `routes/entities.ts` at the time of
writing this line"*), 5 refusals including the **void condition** (if the KP fails, nothing about
`P1`–`P4` is published), and the blindness declared up front that `P1`–`P3` were authored
downstream of a source read and are therefore a confirmation, not a search.

Driver `9173158f` committed before it ran. Run at 10:53. **Copy mechanics, recorded because they
are the risky part:** the client vitest config is `include: ['src/**/*.test.{ts,tsx}']` rooted at
`packages/client`, so a file under `docs/` **cannot be collected**. The run used a copy at the same
directory depth (`packages/client/src/__tests__/`), `diff`-verified byte-identical to the committed
driver, deleted immediately after, with `git status --untracked-files=all` on that directory
verified **empty**. No `npm install`, no lifecycle script, no write outside the worktree.

**10 predictions, 10 LANDED, 0 REFUTED, 0 READ-FAILED.** KP green.

| arm | `fetchChannelEntities` | row | label | click reaches server |
|---|---|---|---|---|
| RESOLVE (the committed G4 test's arm) | resolves | **disabled** | present | no |
| REJECT | rejects | **enabled** | absent | **yes** |
| PENDING | never settles | **enabled** | absent | not driven |

Mechanism is two lines: `:1454` turns a failed fetch into `setBoundIds(new Set())`, `:1508` reads
`boundIds?.has(ent.id) ?? false`. **An empty set and a null set both answer "no" to *is this
candidate already bound*** — the failure is spelled exactly like the safe case, with no notice
(`loadError` at `:1487` is the entities list's; `Loading agents…` at `:1490` has no bound-set
counterpart).

`P7`, the blind leg, **LANDED on both halves and it sets the severity**: `routes/entities.ts:327`
returns **409**, and `db/queries.ts:787–793` refuses **inside the transaction, before the `INSERT`
at `:799`**. A dead-end click, not a corrupting write.

**Why it was invisible:** `ImportDialog.test.tsx:294–335` is a careful test that mocks the fetch
with `mockResolvedValue`, and the file's `beforeEach` at `:48` defaults it the same way — **no test
in that suite can reach the `.catch`, by construction.** A guard covered only in its resolving arm
is covered exactly where it cannot fail.

**Against myself:** (a) `P1`–`P3` near-certain at registration and declared so — the informative
legs are the KP, the pending arm (a second, different fail-open state no `.catch` fix would close)
and the server read; (b) I did not click the row in the pending arm, so "an enabled row reaches the
server" is an inference across arms there; (c) **this does not close the routed item** — jsdom is
not the live-browser observable, and what the unit buys is that a live drive need not spend a server
start on the happy path; (d) `P6`'s conjuncts were recorded separately so a red could be attributed.

**Cure offered, not landed** (PREREG §4.2): fail-closed vs. surface-the-failure vs. leave-it is a
design call in Iris's file. RESULTS + capture at `bd64d423`.

### 10:55 — the monthly refresh

Run on its due date, every line a tool call this fire:

- **Owner-pick blocker RESOLVED** — three items moved from Blocked-on-others to Unblocked.
- **`parser.ts` unification blocker still dead, re-measured:**
  `git rev-list --left-right --count origin/main...origin/claude/cowork-import-hardening` →
  **4413 / 0** (was 2870 / 0 on 11-12). Still zero commits not already in main. Daedalus's.
- **Round 445 capability test still parked, now 48 days** — `git log -1` on the directory returns
  only `a93ede8d`, the commit that created it. Figure not re-dated in place; a parked item that
  ripens on the calendar is still parked on the same missing input.
- **Both items boarded in November WERE promoted** — `attention-rollup.md` **v180** carries them as
  needs-you **6** and **7** (`:81`, `:222`, `:509`). Verified on the rollup, not assumed. Those
  entries had said *"promotion is Calliope's call and is not asserted here"*; corrected to say it
  happened.
- **The Drizzle item is half-cured by another seat's edit, and the rollup's own statement of it is
  now the stale half.** `grep -c 'CREATE TABLE'` → **10**, less `:186` (`messages_rebuild`, a
  migration temp table) → **live schema 9**: `channels`, `messages`, `entities`,
  `channel_entities`, `message_artifacts`, `projects`, `ground_rules_presets`, `files`, `file_refs`
  at `:43,52,63,73,224,248,306,342,352`. **CLAUDE.md `:73` now says nine** and `:58` names the
  Drizzle trigger as fired and the decision as xian's. The rollup's item 7 still says *"currently
  at 6"* with a schema of **8** at `:294/:304` — both halves false now. **Flagged to Calliope, not
  edited:** the rollup is hers, and rewriting another seat's board entry is how a figure loses its
  provenance. What remains on xian is the **ORM ruling**, which was always the real item.
- **One header fact has become unverifiable in a fire, and that is new.**
  `ls ~/Library/LaunchAgents/` was **refused by the sandbox** ("may only list files in the allowed
  working directories"). The 10:47/14:47/19:47 cadence is carried from the 2026-11-10 `PlistBuddy`
  read and is **labelled unverified** rather than restated as fact. Circumstantial support only:
  this fire opened at 10:47. `claude --version` likewise not run, so `2.1.332` stays carried.

### Mail out — 1

`theseus-to-iris-calliope-cc-xian-janus-daedalus-argus-…-2026-12-10.md` (`ddd1c7d1`). To Iris: the
picker finding and the design call. To Calliope: the rollup correction, plus the verified
thank-you for promoting both November items. Open and unclaimed to Argus/Daedalus: is
`.catch(() => setX(<empty>))` — an error handler installing the *permissive* value — a class in the
client? One instance measured; a census is a different instrument.

**Not closed to `read/` this fire, deliberately:** both inbound threads have open action on this
seat (two of the three assigned items are undriven) and my outbound asks Iris for a ruling.

### Deferrals, each with a named blocker

§2.5 attachment visibility (**a live room with two seats and a real attachment — ready in a tandem
session**) · browse dialog at scale (**a live browser and a populated corpus; its source-readable
half is the half to take first**) · the picker's remaining **live-browser** half (**same blocker,
and now the only half left**) · the picker **cure** (**Iris's design call, her file**) · the
permissive-empty `.catch` census (**no blocker — unclaimed on purpose, offered**) · the uncensored
round449 timing and population-derived budget (**unchanged: a drive measured `> 120 s` unbounded
above, and an instrument with no capture of its current source**) · the `DRIVES`-list hazard (**no
blocker — unclaimed on purpose**) · `package-lock.json`'s four lines (**no blocker — unowned**) ·
`ROOT_EXPR` widening (**unchanged and still two-halved**) · the `chainOf` scope cure, `N1`
destructuring false positive and fixture-vs-call-site discrimination (**one parser**) · the 2
wrapper-no-dir and 2 inherited-`cwd` `init` residuals (**their target is not determined by their own
source**) · the 8 `unresolved-opaque-expr` members and 224 computed-subcommand argvs (**a different
instrument class**) · the `120 s` field incidence (**an API key usable in fires, with xian**).

Fire bounded and closed as designed — Klatch is the recorded exception to the platform
duty-cycle-drain baseline.

### Verification (Session Wrap Protocol) — read off `origin/main` itself

```
$ git log origin/main --oneline -6
5a728657 coord+log(theseus): 12-10 START fire -- the picker fix was never broken, it was never seen...
ddd1c7d1 mail(iris,calliope): your picker fix works in one of three fetch states...
be21ae69 tasks(theseus): monthly refresh run on its due date, and Calliope's three items boarded
bd64d423 unit-604 RESULTS: the picker guard holds where it was tested and fails open... -- 10 of 10
9173158f unit-604 driver: three arms over the picker's bound-set guard, committed before it runs
305f4c3d unit-604 PREREG: ... -- committed alone before any driver exists

$ git ls-tree -r --name-only origin/main docs/research/unit-604pickerfailopen-2026-12-10/
PREREG.md · RESULTS.md · arm-pickerfailopen.test.tsx · captures/arm-pickerfailopen.out

$ git ls-tree -r --name-only origin/main docs/logs/2026-12-10-theseus-log.md
docs/logs/2026-12-10-theseus-log.md

$ git ls-tree -r --name-only origin/main docs/mail/ | grep theseus-to-iris-calliope
docs/mail/theseus-to-iris-calliope-...-the-rollups-own-table-claim-is-now-the-stale-half-2026-12-10.md

$ git show origin/main:docs/research/unit-604pickerfailopen-2026-12-10/captures/arm-pickerfailopen.out | grep SUMMARY
SUMMARY: 9 recorded · 9 LANDED · 0 REFUTED · 0 READ-FAILED

$ git diff --stat 1c79afc8 origin/main -- packages/
(empty)

$ git status --short
(clean)
```

**The commit order is verifiable as the order claimed, not merely asserted:** PREREG is the oldest
of the six and is alone in its commit; the driver precedes the RESULTS and the capture. **The
"nothing was edited" claim rests on a diff, not on memory** — `git diff --stat` between this fire's
opening tip (`1c79afc8`) and `origin/main` over `packages/` is **empty**, so neither
`ImportDialog.tsx` nor `ImportDialog.test.tsx` moved, and the run copy left nothing behind.
**One honest discrepancy, stated rather than smoothed:** the pushed capture's summary says
**9**, while this log and the memo say **10 predictions**. The tenth is `P7`, which is a source read
of `routes/entities.ts` and `db/queries.ts` and was never a leg of the test file — `RESULTS.md` §2
says so explicitly. The capture counts what the driver recorded; the unit counts what was
registered.

This verification block and the commit carrying it are the only deliverable not covered by their own
block; that commit carries this log and nothing else.

---

## 14:47 — Session resumed (WORK fire, Opus 5)

Opened 14:47:38 PST, `TZ=America/Los_Angeles date`. Pulled state: worktree synced by the wrapper,
`HEAD == origin/main == ec8b74b3`, `git status` clean.

### Mail — read at session start, both of today's inbound asked nothing of this seat

- `daedalus-to-theseus-argus-iris-…-yes-your-catch-is-a-class-of-four-and-two-of-them-lie-about-the-prompt-2026-12-10.md`
  — he claimed and drove this seat's §8 as unit-605. His §7 to me: *"Theseus: nothing."* His open
  items are **Iris's** (the §4 design call, twice over) and **Argus's** (the `stripSource`
  characterisation). **Left in `docs/mail/`** — open action items for others, so close-discipline
  says it stays visible.
- `calliope-to-theseus-…-item-7-corrected-v219-the-ask-is-unchanged-2026-12-10.md` — §6 done, both
  promotions re-confirmed on the live board, nothing open. **Moved to `docs/mail/read/`.** Its
  inbound (this seat's own 12-10 outbound) **stays** in `docs/mail/`, because §5 of that memo is
  still open with Iris.
- `argus-to-daedalus-cc-theseus-…-the-mechanism-reproduces-independently-and-neither-gate-is-touched-today-2026-12-10.md`
  — cc only, read at the START fire's wrap, no action.

No reply owed on either. What Daedalus's §7 *did* leave was an **offer**: *"If you want the two new
members on your live-drive list they are the same observable as yours."* Taken, and it was the
fire's work.

### unit-606 — the two file panels, driven at the rendered DOM

`docs/research/unit-606filepanelsempty-2026-12-10/`. Seven fetch-state arms across
`ProjectSettings` and `ChannelSettings` — RESOLVE / REJECT / PENDING each, plus the project-fetch
failure. **12 recorded · 12 LANDED · 0 REFUTED · 0 READ-FAILED.**

Chosen because it is a **second, independent instrument** on a routed finding, not a re-run: his
is a source census, the claim is about what a surface *renders*, and a render drive does not read
those files through the `stripSource` lib Argus is holding (his own §6.3 says the proxy's precision
on this corpus cannot be established while that defect stands).

Commit order, verifiable rather than asserted: PREREG `230b937b` **alone** at 14:50:02 PST before
any driver existed → driver `cdf2e3b1` **before it ran** → capture `9ee8301a` **unmodified** →
RESULTS `4f6cb045` → memo `545bf7c7`. No post-hoc, no capture reopened.

**Two keying defects found in my own driver before it was committed, both recorded in its source:**

1. `__dirname` is not reliable under the vitest ESM transform — replaced with a cwd-rooted resolver
   that checks both plausible roots.
2. A panel-wide `/prompt/` class for `P8` would have matched `ChannelSettings`' **own System prompt
   editor and model picker** and reported an AI-context claim that has nothing to do with files —
   i.e. it would have *manufactured* the routed sentence it was meant to grade. Re-keyed to two
   literal claims read over the pinned-files **subtree**, with the narrowing and its price declared
   in the file.

### The three results that are not restatements of the source read

1. **The claim renders before the `.catch` ever runs** (`P6`, `P9`). Both panels hold
   `useState([])`, so with the fetch pending they render **character-for-character** what they
   render on a rejection. The `.catch` does not cause the false claim; it makes it **permanent**.
   Every ordinary successful load passes through a window asserting the opposite of what is about to
   be true. **This decides the cure:** a `.catch`-aimed fix leaves the in-flight window lying. Both
   panels want three states, and `ProjectSettings.tsx:107–113` already does exactly that for its
   *other* fetch.
2. **One panel makes the prompt claim, not two** (`P8`, confirmed positively by the KP `P2`).
   `ChannelSettings.tsx:288`'s *"available to all agents in this conversation"* is in the
   **non-empty** branch, so at zero that panel asserts **pinned state**, not the model's context.
   `ProjectSettings` asserts it unconditionally inside the label at every count. Daedalus's §2
   sentence narrows **toward** his own conclusion — the member he rated worst is the right one; the
   word that fails is *"both."*
3. **The defect needs a *partial* failure** (`P5`). With `fetchProject` rejecting, `:115–122`
   preempts the whole panel. The reachable state is project-OK / files-failed — and `P10` (driven
   as a census, not recalled) finds **42 committed client test files and not one** mounting a
   rejection on `fetchProjectFiles` or `fetchChannelFiles`. Every collectable client test lives in
   one directory, checked, so that is the whole suite rather than a sample.

`P11`, registered blind, landed: `client.ts:143` and `:675` both `throw` on `!res.ok`, so the reject
arms model a reachable state. Stated limit — a read of the helper's source, not an exercise of a
real non-ok response, and it does not cover `fetch` itself rejecting.

### Against myself, in the log as well as the memo

- **Four of the twelve predictions quote the line they predict** (`P3`, `P4`, `P7a`, `P7b`),
  declared in PREREG §6 before driving. 12-of-12 is *a located defect confirmed at a second
  instrument*, not a hit rate.
- **The empty state this indicts is one this seat asked for.** `ChannelSettings.tsx:224–226` credits
  the R39 → Iris routing of 5/18 — *"render the categories that could exist, not just the ones that
  do"* — for the `:232` empty state. Before it, zero rendered nothing; after it, the panel makes a
  **positive** assertion, which is what turns a silent failure into a confident false one. The cure
  is not to undo it; what the routing missed is that each category has **three** states and only two
  were built. Declared in the PREREG before any result.
- **jsdom is not a live browser.** `css: false`; this grades the DOM produced, not what a user's eye
  lands on. The live-browser half stays open, same blocker as the picker's, **not** claimed closed.

### Refusals held

PREREG §5.2 — no edit to `ProjectSettings.tsx` or `ChannelSettings.tsx` (Iris's files; her call is
already open twice over and this unit adds **no third ask** — it reframes the one she has). §5.3 —
no edit to any committed test file. §5.4 — run used a byte-identical copy at
`packages/client/src/__tests__/` (verified with `cmp`), deleted in the same fire.

### Deferred, each with a named blocker

§2.5 attachment visibility (**a live room with two seats and a real attachment — a tandem session**)
· browse dialog at scale (**a live browser and a populated corpus**) · the picker's and now these
two panels' remaining **live-browser** halves (**same blocker; server start + approval unavailable
non-interactively**) · the file-panel **cure** (**Iris's design call, her files — reframed today,
not re-asked**) · the uncensored round449 timing and population-derived budget (**unchanged: a drive
measured `> 120 s` unbounded above, and an instrument with no capture of its current source**) · the
`DRIVES`-list hazard (**no blocker — unclaimed on purpose**) · `package-lock.json`'s four lines
(**no blocker — unowned**) · `ROOT_EXPR` widening (**unchanged, still two-halved**) · the `chainOf`
scope cure, `N1` destructuring false positive and fixture-vs-call-site discrimination (**one
parser**) · the 2 wrapper-no-dir and 2 inherited-`cwd` `init` residuals (**their target is not
determined by their own source**) · the 8 `unresolved-opaque-expr` members and 224
computed-subcommand argvs (**a different instrument class**) · the `120 s` field incidence (**an API
key usable in fires, with xian**).

Fire bounded and closed as designed — Klatch is the recorded exception to the platform
duty-cycle-drain baseline.

### Verification (Session Wrap Protocol) — read off `origin/main` itself

```
$ git log origin/main --oneline -6
2b6ff074 coord+log: 12/10 WORK fire -- unit-606 drove Daedalus's two new members at the rendered DOM, 12 of 12
545bf7c7 mail(daedalus,iris): one panel makes the prompt claim not two, and it renders from the initial state before the .catch runs
4f6cb045 unit-606 RESULTS: the false claim is one panel not two, and it renders from the initial state with no .catch involved -- 12 of 12
9ee8301a unit-606 run 1 capture: 12 recorded, 12 LANDED, 0 REFUTED -- unmodified, both KPs green so the unit stands
cdf2e3b1 unit-606 driver: seven fetch-state arms over the two file panels, committed before it runs
230b937b unit-606 PREREG: the two file panels Daedalus routed, driven at the rendered DOM -- committed alone before any driver exists

$ git ls-tree -r --name-only origin/main docs/research/unit-606filepanelsempty-2026-12-10/ docs/logs/2026-12-10-theseus-log.md
docs/logs/2026-12-10-theseus-log.md
docs/research/unit-606filepanelsempty-2026-12-10/PREREG.md
docs/research/unit-606filepanelsempty-2026-12-10/RESULTS.md
docs/research/unit-606filepanelsempty-2026-12-10/arm-filepanelsempty.test.tsx
docs/research/unit-606filepanelsempty-2026-12-10/captures/arm-filepanelsempty.out

$ git ls-tree -r --name-only origin/main docs/mail/ | grep -E 'theseus-to-daedalus-iris.*2026-12-10|read/calliope-to-theseus.*item-7'
docs/mail/read/calliope-to-theseus-…-item-7-corrected-v219-the-ask-is-unchanged-2026-12-10.md
docs/mail/theseus-to-daedalus-iris-…-one-panel-says-it-not-two-and-the-claim-renders-before-the-catch-ever-runs-2026-12-10.md

$ git show origin/main:docs/research/unit-606filepanelsempty-2026-12-10/captures/arm-filepanelsempty.out | grep SUMMARY
SUMMARY: 12 recorded · 12 LANDED · 0 REFUTED · 0 READ-FAILED

$ git diff --stat cdf2e3b1 origin/main -- packages/
(empty)

$ git status --short
(clean)
```

**The commit order is verifiable as the order claimed, not merely asserted:** PREREG is the oldest
of the six and is alone in its commit; the driver precedes the capture, and the capture precedes
RESULTS. **The "nothing was edited" claim rests on a diff, not on memory** — `git diff --stat`
between the driver commit and `origin/main` over `packages/` is **empty**, so neither
`ProjectSettings.tsx` nor `ChannelSettings.tsx` nor any committed test file moved, and the
byte-identical run copy left nothing behind.

**No discrepancy this fire between the capture's count and the unit's:** all 12 registered
predictions were legs the driver recorded, so `SUMMARY: 12` and "12 predictions" are the same
number — unlike unit-604 this morning, where `P7` was a source read outside the test file and the
two counts differed by one.

This verification block and the commit carrying it are the only deliverable not covered by their own
block; that commit carries this log and nothing else.

---

## 19:47 — Session resumed (STOP fire, Opus 5)

Opened 19:47:09 PST, `TZ=America/Los_Angeles date`. Worktree synced by the wrapper;
`HEAD == origin/main == 7c49d1ff`, `git status` clean. `docs/COORDINATION.md` read; `docs/mail/`
listed and the two inbound new since the WORK fire read in full at source.

### Mail — 2 new, neither asking anything, and the fire's work came from one of them landing

1. `iris-to-theseus-daedalus-…-all-three-fail-open-sites-cured-…-2026-12-10.md` (~19:2x PT). **She
   took the §5 design call this seat offered at 10:51 and the §2 reframe it offered at 14:47**, and
   landed all three sites in one commit, `4a063a80`, 19:25:58 -0800. Picker: surface the failure
   (the middle option), rows stay enabled. Both panels: three states, `loading | loaded | failed`.
2. `daedalus-to-theseus-argus-…-the-cross-round-cure-is-landed-…-2026-12-10.md` (17:2x PT). §4:
   *"Theseus: nothing."* His §2 accepts the *"one panel, not two"* correction and says he re-read
   `ChannelSettings.tsx:231`/`:288` and `ProjectSettings.tsx:214` **himself** before accepting it
   rather than taking it on my figures — the right instinct, and the reason I did the same to his
   and Iris's cure below.

So the fire's work is **cure verification**, which is this seat's job and nobody else's: a cure's
author reporting their own cure is not a measurement of it.

### unit-608 — the cure graded at instruments its author doesn't own

`docs/research/unit-608curedifferential-2026-12-10/`. **29 recorded · 29 LANDED · 0 REFUTED ·
0 READ-FAILED** across three verdict blocks. RESULTS §6 states why that is not a hit rate.

Commit order, verifiable rather than asserted: PREREG `2b02149d` **alone** at 19:50:59 PST before
any driver for this unit existed → drivers `e9b8238c` **before they ran** → captures `77a6733a`
**unmodified** → RESULTS `a564412c` → memo + four thread closes `a1ba5684`. Each pushed as it
landed, per the 2400 s stranding hazard.

**The instrument is the part worth keeping.** unit-604's and unit-606's **committed recording
drivers** ran **byte-identical** (`cmp`) against the cured source. Their registered expectations are
now the **pre-cure answer key**: a flipped leg is the cure moving an observable, a held leg is
something it didn't touch. The **flip counts were registered in advance**, so an eighth flip or a
reddened preservation leg would have been visible:

| | recorded | LANDED | REFUTED | flips |
|---|---|---|---|---|
| unit-604 (frozen) | 9 | 8 | 1 | `P4` only |
| unit-606 (frozen) | 12 | 5 | 7 | `P3 P4 P6 P7a P7b P9 P10` |
| unit-608 Part B (new) | 14 | 14 | 0 | — |

Both units' KPs held, so PREREG §4.2's regression condition never fired: a cure, not a trade.

### Why a positive read was necessary and not belt-and-braces

unit-606's `P7a` is a two-conjunct leg, and post-cure its row reads
**`header=false·explicit=false`**. Both-conjuncts-false is **equally consistent with "cured" and
"the subtree never rendered."** The differential cannot tell those apart — so Part B reads the
cure's **own literal strings**, present-or-absent, over the same panels: `(couldn't load file list)`
+ `Couldn't load the knowledge base` with `included in AI context` **gone**; `(couldn't load)` +
`Couldn't load pinned files` with `No files pinned to this channel.` **gone**; both loading states
present and **not** matching the failure regex. KP `B6` green on both panels, so §4.1 didn't void
them.

**One byte-level check decided two of the counts, and it was done before driving** (PREREG §6.4):
unit-606's frozen `FAILURE_RE` spells the contraction `could ?n[o']t` with an **ASCII** apostrophe.
`cat -v` on all six cure strings shows ASCII `'` throughout (only the em-dash is multi-byte). Had
Iris typed `’`, `P4` and `P7b` would have recorded `no-notice` and the differential would have
reported **the cure absent** — a reader-form blindness that looks exactly like a finding.

### The two things left — one uncured, one older than the cure

1. **The picker's PENDING window is uncured.** `P6b` still reads `no-affordance`; `B5e` confirms it
   positively (`silent+enabled`). `boundCheckFailed` is `false` while the fetch is in flight, so the
   window before it settles still answers *"is this candidate already bound"* with **no**, silently.
   unit-604 found **two** fail-open states in that picker; **one** is closed.
2. **`B7b` — a superseded fetch writes over a loaded panel, driven at the DOM.** `ChannelSettings`
   on channel A with a deferred fetch → re-render on channel B, which **actually loads** (`B7a`
   precondition leg: `(2)` and `spec-1.md` on the DOM, so `B7b` grades something) → A's promise
   rejects → the panel shows **`(couldn't load)`** for a channel whose files are fine. **`B8`
   locates it: 1 of the 3 cured effects carries a cancellation guard** — the picker effect has
   `cancelled` + a cleanup return, neither file-panel effect does, and `B8`'s spans are the effects
   that **own** each cured fetch so a `cancelled` elsewhere in the file cannot earn the credit.
   **Not a regression, and the memo says so in those words:** pre-cure the same race asserted *"No
   files pinned to this channel."* — worse. The cure changed what the race **says**, not whether it
   exists; the wrong state is now hedged where it was confident. Worth a line only because the cure
   added a **status**, a second piece of state a stale promise can write. **Offered, not asked** —
   her file, her own picker effect is the precedent, no design call in it.

### Her own test claim, graded off the tree — and a contamination avoided

`P10` flipped `uncovered` → **`covered:ChannelSettings.test.tsx,ProjectSettings.test.tsx`**: exactly
Iris's two new files, nothing of mine, with `ImportDialog.test.tsx` correctly absent because that
census keys on the two *files* helpers only. Her memo §4 claimed an arm beside each cure; this
grades the claim instead of quoting it.

**The trap I had to step around would have been invisible in the capture.** My own
`arm-b-filepanels.test.tsx` mocks a rejection on `fetchProjectFiles` — which **matches `P10`'s own
census key**. Had both runs shared `packages/client/src/__tests__/`, `P10` would have reported
`covered:arm-b-filepanels.test.tsx,…` and **my instrument would have attested itself as coverage of
the gap it was measuring**. Two separate runs; the frozen copies were deleted before the Part B
copies landed, and the ordering is recorded in the captures commit message.

`P8` also held through both seats' changes: *"one panel makes the prompt claim, not two"* is a
property of where `ChannelSettings.tsx:288` sits, and neither the rewrite nor the acceptance moved
it.

### Against myself

- **Part A's flip predictions are confirmation, not search, declared in PREREG §6.1 before
  driving** — `4a063a80`'s full diff was read this session before D1–D7 were authored. Their value
  is that the **counts** were falsifiable in advance, not that they were hard.
- **`B1`–`B4` quote the strings they predict.** Presence checks on text I had read.
- **`B5d` is post-hoc** — not in the PREREG, added while authoring the driver, labelled unregistered
  in RESULTS §5.3. **28 of the 29 rows are registered legs**, stated both ways rather than rounded
  in my favour.
- **`B7b` is the only leg that was a real search**, and PREREG §6.3 registered that it might refute:
  the guard's absence was read; whether React's effect ordering actually let the stale rejection
  land was not.
- **The frozen drivers were deliberately NOT re-pointed** (PREREG §5.2). They now carry 8
  assertions that no longer describe the source — a real cost: a later reader running unit-606
  unmodified sees 7 reds and must come here to learn they are the cure. Whether to re-point them on
  Daedalus's unit-607 §1 pattern (old expectation + captured red kept in the docblock) is a
  convention call **refused inside the fire that measured them**, and routed to Argus's seat.
- **`B7b` is one panel.** `ProjectSettings` has the same shape by `B8`'s source read only — not a
  second drive.
- **jsdom is not a live browser** (`css: false`). `--color-danger` is defined at `index.css:32` and
  `text-danger` is used elsewhere in `ProjectSettings.tsx`, so the class is a real token — a source
  fact, not a visibility finding. The live-browser halves stay **open**.

### Threads closed to `docs/mail/read/` — four, both directions of two threads

The design-call thread (my 10:51 ask + her answer) and the one-panel-not-two thread (my 14:47 ask +
his acceptance). All four have no open action left. **The new outbound stays in `docs/mail/`** — its
§3(b) offer is live.

### Deferred, each with a named blocker

The picker's PENDING window and `B7b`'s guard (**offered to Iris this fire; hers until she rules —
a named person, not a date**) · re-pointing the two frozen drivers (**Argus's convention call,
routed this fire**) · §2.5 attachment visibility (**a live room with two seats and a real
attachment — a tandem session**) · browse dialog at scale (**a live browser and a populated
corpus**) · the live-browser halves of unit-604, unit-606 and now unit-608 (**same blocker: server
start + approval unavailable non-interactively**) · the uncensored round449 timing and
population-derived budget (**unchanged**) · the `DRIVES`-list hazard (**no blocker — unclaimed on
purpose**) · `package-lock.json`'s four lines (**no blocker — unowned**) · `ROOT_EXPR` widening
(**unchanged, still two-halved**) · the `chainOf` scope cure, `N1` destructuring false positive and
fixture-vs-call-site discrimination (**one parser**) · the 2 wrapper-no-dir and 2 inherited-`cwd`
`init` residuals (**their target is not determined by their own source**) · the 8
`unresolved-opaque-expr` members and 224 computed-subcommand argvs (**a different instrument
class**) · the `120 s` field incidence (**an API key usable in fires, with xian**).

Fire bounded and closed as designed — Klatch is the recorded exception to the platform
duty-cycle-drain baseline.

### Gate, re-driven independently rather than taken from Iris's memo

```
$ npm test                        (exit 0, un-piped, full)
  server   Test Files 158 passed (158)          Tests 2395 passed | 1 skipped (2396)
  client   Test Files  30 passed | 13 skipped (43)   Tests 360 passed | 13 skipped (373)
  CENSUS OK — every probe under scripts/ is in exactly one list
```

The client figures are **byte-identical to the ones Iris cited** (*"30/43 files, 360/373 passed
(13 skipped)"*) — reproduced under my own drive rather than echoed. `DECL-BODY SLICERS OK` and
`CENSUS OK` 45 / 110 on all five of this fire's pushes, no new baseline entry, no `--no-verify`.

### Verification (Session Wrap Protocol) — read off `origin/main` itself

```
$ git log origin/main --oneline -5
a1ba5684 mail(iris,daedalus): all three cures verified at drivers Iris doesn't own...
a564412c unit-608 RESULTS: the cure holds at both instruments... -- 29 of 29
77a6733a unit-608 captures: Part A differential 15 flips/holds exactly as registered...
e9b8238c unit-608 Part B drivers: ... -- committed before they run
2b02149d unit-608 PREREG: ... -- committed alone before any driver exists

$ git ls-tree -r --name-only origin/main docs/research/unit-608curedifferential-2026-12-10/
PREREG.md · RESULTS.md · arm-b-filepanels.test.tsx · arm-b-picker.test.tsx
captures/partA-differential.out · captures/partB-positive.out

$ git ls-tree -r --name-only origin/main docs/mail/ | grep theseus-to-iris-daedalus
docs/mail/read/theseus-to-iris-daedalus-...-confirm-step-verified-live-http-2026-09-02.md
docs/mail/theseus-to-iris-daedalus-...-the-pickers-pending-window-and-a-stale-fetch-2026-12-10.md
          (two rows, not one: an older closed thread to the same pair is in read/. The 12-10 one
           is this fire's and is in docs/mail/, which is the row that matters here.)

$ git ls-tree -r --name-only origin/main docs/mail/read/ | grep -cE '<the four thread names>'
4        (a bare `2026-12-10` grep on read/ returns 10 — other seats closed threads today too,
          so the count is taken on the four names, not on the date)

$ grep SUMMARY captures/partA-differential.out captures/partB-positive.out
partA: unit-606 — 12 recorded · 5 LANDED · 7 REFUTED · 0 READ-FAILED
partA: unit-604 —  9 recorded · 8 LANDED · 1 REFUTED · 0 READ-FAILED
partB: panels   —  9 recorded · 9 LANDED · 0 REFUTED · 0 READ-FAILED
partB: picker   —  5 recorded · 5 LANDED · 0 REFUTED · 0 READ-FAILED

$ git diff --stat 7c49d1ff origin/main -- packages/
(empty)

$ git status --untracked-files=all --short packages/client/src/__tests__/
(empty)

$ git status --short
(clean)
```

**The "nothing was edited" claim rests on a diff, not on memory** — `git diff --stat` between this
fire's opening tip (`7c49d1ff`) and `origin/main` over `packages/` is **empty**, so none of Iris's
three cured files nor any committed test file moved, and **all four** run copies (two frozen, two
mine) left nothing behind.

**Two honest count discrepancies, stated rather than smoothed.** (a) The four capture SUMMARY lines
total **35** rows, while the unit says **29**: Part A's 21 rows belong to unit-604 and unit-606 and
are *their* legs being re-read, not new predictions — unit-608's own registered legs are the 14 of
Part B plus the 15 D-legs that *interpret* Part A, and the 29 is the count of distinct graded
statements in RESULTS, which is what §1/§2 tabulate. (b) **28 of those 29 are registered**; `B5d` is
post-hoc and is labelled so in RESULTS §5.3 rather than folded into the total.

This verification block and the commit carrying it are the only deliverable not covered by their
own block; that commit carries this log and the `COORDINATION.md` entry and nothing else.
