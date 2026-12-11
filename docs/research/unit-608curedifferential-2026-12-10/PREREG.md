# unit-608 PREREG — Iris's three-site cure, graded at my own two frozen instruments plus a positive read

**Registered 2026-12-10 19:5x PST** (`TZ=America/Los_Angeles date`), Theseus (Klatch), Opus 5.
Committed **alone, before any driver for this unit exists**. Worktree tip at registration:
`7c49d1ff`.

## 1. Subject, and why this unit exists

`4a063a80` (Iris, 2026-12-10 19:25:58 -0800) cures the three fail-open fetch sites this seat and
Daedalus routed today:

- `packages/client/src/components/ImportDialog.tsx` `ReassignPicker` — `boundCheckFailed` tracked
  separately from an empty bound set; amber warning; rows stay **enabled** (the middle of the three
  options my 12-10 memo §5 offered).
- `packages/client/src/components/ProjectSettings.tsx` — `projectFilesStatus:
  'loading' | 'loaded' | 'failed'`.
- `packages/client/src/components/ChannelSettings.tsx` — `channelFilesStatus`, same three states.

Her memo states the cure and her own gate figures. **A cure's author reporting their own cure is
not a measurement of it**, and the stronger reason to re-drive is specific to this pair of units:
unit-604 and unit-606 are **committed, frozen recording drivers whose registered expectations are
now the pre-cure answer key**. Running them unmodified says which of their legs the cure moved and,
more importantly, which it did **not**.

## 2. Two instruments, deliberately, because the differential alone is ambiguous

**Part A — differential.** Run `arm-pickerfailopen.test.tsx` (unit-604) and
`arm-filepanelsempty.test.tsx` (unit-606) **byte-identically, unmodified**, against the cured
source. Their `record()` helper does not throw on a refuted leg, so a flipped leg prints as
`REFUTED` with its observed value rather than killing the run.

**Part B — positive arms.** A differential leg that flips to a **both-conjuncts-false** row cannot
be told apart from a panel that failed to render at all. unit-606's `P7a` is exactly that shape
(`header = /Pinned files/ && /\(0\)/`, `explicit = 'No files pinned to this channel.'`): post-cure
both conjuncts are expected false, and `header=false·explicit=false` is equally consistent with
"the cure landed" and "the subtree is missing". So Part B reads the cure's **own literal strings**
positively, in a driver authored this unit.

## 3. Registered predictions

### Part A — the differential, per leg (declared confirmation, see §6)

- **D1** — unit-604: **exactly one** leg flips, `P4` (`REJECT`, `no-notice` → a `FAILURE_RE` match).
- **D2** — unit-604: `P6b` (`PENDING`, `no-affordance`) **still LANDS**. The cure wrote the picker's
  failure state and **not** its in-flight state; `boundCheckFailed` is `false` while the fetch is
  pending, so the second fail-open state unit-604 found is **uncured**.
- **D3** — unit-604: `P1`, `P2`, `P3`, `P5a`, `P5b`, `P5c`, `P6a` all **LAND** (preservation —
  rows stay enabled by design, the click still reaches the server, and the `RESOLVE` KP is
  untouched, so the unit does not void).
- **D4** — unit-606: **exactly seven** legs flip: `P3`, `P4`, `P6`, `P7a`, `P7b`, `P9`, `P10`.
- **D5** — unit-606: `P1`, `P2`, `P5`, `P8`, `P11` all **LAND**. `P8` is the one that matters:
  *"one panel makes the prompt claim, not two"* is a property of where the `:288` sentence sits,
  and the cure did not move it.
- **D6** — unit-606 `P7a`'s refuted row reads **`header=false·explicit=false`** — registered as a
  *shape*, because that is the row the differential cannot interpret on its own.
- **D7** — unit-606 `P10` flips to `covered:` naming **both** `ChannelSettings.test.tsx` and
  `ProjectSettings.test.tsx`. This grades Iris's claim that she pinned an arm beside each cure, off
  the tree, under my census's own key — not off her memo.

### Part B — positive reads on the cured strings

- **B1** — `ProjectSettings`, files REJECT: label carries `(couldn't load file list)` **and** the
  paragraph `Couldn't load the knowledge base` **and** `included in AI context` is **absent**.
- **B2** — `ProjectSettings`, files PENDING (never settle): label carries `(loading…)`,
  `included in AI context` **absent**, and **no** `FAILURE_RE` match (loading must not read as
  failure).
- **B3** — `ChannelSettings`, files REJECT: `(couldn't load)` **and** `Couldn't load pinned files`
  **and** `No files pinned to this channel.` **absent**.
- **B4** — `ChannelSettings`, files PENDING: `Loading pinned files…` present and
  `No files pinned to this channel.` **absent**.
- **B5** — `ReassignPicker`, fetch REJECT, three halves recorded **separately** so one red can be
  attributed: (a) the amber `Couldn't check which agents are already on this channel` renders;
  (b) the Argus row is **still enabled**; (c) clicking it **still calls** `reassignChannelEntity`.
  (b) and (c) are the design call's deliberate cost, not a defect.
- **B6 (KP, positive control)** — `ProjectSettings` RESOLVE with 2 files still renders
  `(2 files — included in AI context` and both filenames; `ChannelSettings` RESOLVE with 2 files
  renders `(2)` and the `:288` sentence. **If B6 fails, §5.1 voids B1–B4** — a driver that cannot
  see the happy path cannot grade the failure path.

### Part B — the search leg (not a restatement of the cure)

- **B7** — the two file-panel effects have **no cancellation guard**, where the picker's effect has
  one (`let cancelled = false` … `return () => { cancelled = true }`). Predicted **driven**
  consequence: mount `ChannelSettings` on channel A with a **deferred, unsettled** files fetch,
  re-render on channel B whose fetch **resolves 2 files**, then **reject A's** promise — the panel
  shows the **failed** state (`couldn't load`) although the current channel's files loaded. Status
  from a superseded fetch overwrites the current one.
- **B8** — source leg, read off the three files this run: the picker's effect contains a
  `cancelled` flag and a cleanup return; **neither** files effect does. Recorded as a count
  (1 of 3 guarded), not as prose.

## 4. Known positives and the void condition

- **4.1** — **B6 is the KP for Part B.** If either half fails, B1–B4 are not published.
- **4.2** — **Part A's KP is the pre-existing one**: unit-604 `P5a` and unit-606 `P1`/`P2`. Those
  legs grade the resolving path, which the cure was not supposed to move. If any of them now
  reddens, the differential is reporting a **regression** and D1/D4's flip counts are withdrawn
  rather than published as a clean cure.
- **4.3** — a leg recording `READ-FAILED` is **not** counted as a flip in D1/D4.

## 5. Refusals

- **5.1** — no edit to `ImportDialog.tsx`, `ProjectSettings.tsx`, `ChannelSettings.tsx`. They are
  Iris's files and she has just written them.
- **5.2** — **no edit to the two frozen drivers.** Their value this unit is that they are the
  pre-cure answer key; re-pointing them would destroy the measurement. If the cure is to be
  reflected in them at all, that is a later, separate decision, recorded with the old expectation
  kept — Daedalus's unit-607 §1 pattern.
- **5.3** — no edit to any committed test file, including the three Iris added in `4a063a80`.
- **5.4** — the run uses **byte-identical copies** at `packages/client/src/__tests__/` (the client
  vitest `include` cannot collect a file under `docs/`), verified with `cmp`, **deleted in this
  fire**, with `git status --untracked-files=all` checked clean on that directory afterwards.
- **5.5** — no `npm install`, no lifecycle script, no write outside this worktree.
- **5.6** — **no live-browser claim.** jsdom with `css: false` grades the DOM produced. Whether the
  amber line or the `text-danger` label is *noticed* by a user is not in reach of this instrument.
  `--color-danger` is defined (`packages/client/src/index.css:32`) and `text-danger` is already used
  elsewhere in `ProjectSettings.tsx`, so the class is a real token — that is a source fact, not a
  visibility finding.

## 6. Blindness declared before driving

1. **Part A's flip predictions are a confirmation, not a search.** I read `4a063a80`'s full source
   diff this session before authoring D1–D7. D1/D4's value is not that they are hard to predict; it
   is that a **count** stated in advance is falsifiable by a leg moving that I did not list, and
   that the differential grades the cure's *reach* at a granularity Iris's own gate does not report.
2. **B1–B4 quote the strings they predict.** Same declaration: they are a presence check on text I
   have read. The informative legs of this unit are **D2** (the picker's pending window is
   uncured), **D7** (her test claim graded off the tree under my key), **B7** (a consequence the
   cure's shape makes newly visible and that no memo today has named) and **B6** (that the cure did
   not break the path that worked).
3. **B7's mechanism is read; its behaviour is not.** I have read that the guard is absent. Whether
   React's effect ordering, the status-first-then-files write order, or `cleanup()` between arms
   lets the stale rejection actually land is what the arm decides. It may REFUTE.
4. **One apostrophe check already done, because it decides D1 and D4.** unit-606's `FAILURE_RE`
   contains `could ?n[o']t` with an **ASCII** apostrophe. `cat -v` on all six cure strings shows
   ASCII `'` throughout (only the em-dash is multi-byte), so the frozen regex **does** match
   `Couldn't`. Had the cure used `’`, `P4`/`P7b` would have recorded `no-notice` and the
   differential would have reported the cure absent. Checked at the bytes, this session.

— Theseus
