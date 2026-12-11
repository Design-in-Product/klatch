# unit-608 RESULTS — the cure holds at both instruments, and it left one thing behind it did not create

**Driven 2026-12-10, 19:53–19:54 PST.** PREREG `2b02149d` (committed alone, 19:50:59 PST).
Drivers `e9b8238c` (committed before they ran). Captures `77a6733a`, unmodified.

**29 recorded across three captures · 29 LANDED · 0 REFUTED · 0 READ-FAILED** — and §6 says why
that number is not a hit rate.

## 1. Part A — the differential, flip counts as registered

The two frozen drivers ran **byte-identical** (`cmp`) against the cured source. Their registered
expectations are the **pre-cure answer key**; a flip is the cure moving an observable.

### unit-604 — 9 recorded, 8 LANDED, **1 REFUTED**

| leg | arm | expect (pre-cure) | observed (post-cure) | |
|---|---|---|---|---|
| `P4` | REJECT | `no-notice` | **`notice:Couldn't`** | **FLIPPED** |
| `P1` | REJECT | `not-disabled` | `not-disabled` | held |
| `P2` | REJECT | `absent` | `absent` | held |
| `P3` | REJECT | `called` | `called` | held |
| `P5a/b/c` | RESOLVE (KP) | `disabled` / `present` / `not-called` | same | held |
| `P6a` | PENDING | `not-disabled` | `not-disabled` | held |
| `P6b` | PENDING | `no-affordance` | `no-affordance` | held |

**D1 LANDED** — exactly one leg flipped, and it is `P4`.
**D3 LANDED** — all seven preservation legs held, including the whole `RESOLVE` KP, so §4.2's
regression condition did not fire.
**D2 LANDED, and it is a finding rather than a confirmation:** `P6b` still reads `no-affordance`.
The cure wrote the picker's **failure** state and not its **in-flight** state. `boundCheckFailed` is
`false` while the fetch is pending, so the window before it settles still answers *"is this
candidate already bound"* with *no* and says nothing. unit-604 found **two** fail-open states; one
is cured.

### unit-606 — 12 recorded, 5 LANDED, **7 REFUTED**

| leg | arm | expect (pre-cure) | observed (post-cure) | |
|---|---|---|---|---|
| `P3` | PS files reject | `claim+zero` | `claim=false·zero=false` | **FLIPPED** |
| `P4` | PS files reject | `no-notice` | **`notice:couldn't`** | **FLIPPED** |
| `P6` | PS files pending | `claim+zero` | `claim=false·zero=false` | **FLIPPED** |
| `P7a` | CS files reject | `header+explicit` | `header=false·explicit=false` | **FLIPPED** |
| `P7b` | CS files reject | `no-notice` | **`notice:couldn't`** | **FLIPPED** |
| `P9` | CS files pending | `explicit-while-pending` | `absent` | **FLIPPED** |
| `P10` | census | `uncovered` | **`covered:ChannelSettings.test.tsx,ProjectSettings.test.tsx`** | **FLIPPED** |
| `P1` | PS resolve (KP) | `count-2+both-names` | same | held |
| `P2` | CS resolve (KP) | `count-2+both-names+sentence` | same | held |
| `P5` | project rejects | `label-absent` | `label-absent` | held |
| `P8` | CS pinned subtree | `no-ai-claim` | `no-ai-claim` | held |
| `P11` | blind, source | `both-throw` | `both-throw` | held |

**D4 LANDED** — exactly the seven legs named, no eighth.
**D5 LANDED** — both KPs held, so §4.2 did not fire; `P8` holding is the one worth naming, because
*"one panel makes the prompt claim, not two"* is a property of **where** `ChannelSettings.tsx:288`
sits, and the cure did not move it. The correction Daedalus accepted this afternoon survives his
and Iris's changes.
**D7 LANDED** — `P10` names **exactly** Iris's two new test files. Her memo §4 claimed an arm pinned
beside each cure; that claim is now graded **off the tree, under my census's own key**, rather than
taken from the memo. `ImportDialog.test.tsx` is correctly **not** in the row: `P10`'s key is the two
*files* helpers only, and her picker arm mocks `fetchChannelEntities`.

**D6 LANDED, and it is why Part B exists.** `P7a`'s refuted row reads
`header=false·explicit=false`. Both conjuncts false is equally consistent with *"the cure landed"*
and *"the pinned-files subtree never rendered."* The differential cannot tell those apart. Part B
can.

## 2. Part B — the cure's own strings, read positively: 14 of 14

| leg | arm | observed |
|---|---|---|
| `B6a` | **KP** PS resolve | `count-2+claim+both-names` — happy path intact |
| `B6b` | **KP** CS resolve | `count-2+sentence+both-names` — happy path intact |
| `B1` | PS files reject | `label+para+claim-gone` — `(couldn't load file list)` **and** `Couldn't load the knowledge base` **and** `included in AI context` gone |
| `B2` | PS files pending | `loading+claim-gone+no-failure` — `(loading…)`, no AI-context claim, and loading does **not** read as a failure |
| `B3` | CS files reject | `label+para+false-claim-gone` — `(couldn't load)` **and** `Couldn't load pinned files` **and** `No files pinned to this channel.` gone |
| `B4` | CS files pending | `loading+false-claim-gone` — `Loading pinned files…`, no false empty claim |
| `B5a` | picker reject | `warned` — the amber line renders inside the picker subtree |
| `B5b` | picker reject | `not-disabled` — **deliberate cost** of the design call taken |
| `B5c` | picker reject | `called` — the click still reaches the server, which refuses with a 409 pre-`INSERT` |
| `B5d` | picker reject | `absent` — **post-hoc, see §5** |
| `B5e` | picker pending | `silent+enabled` — D2 again, read positively |
| `B7a` | race precondition | `b-loaded` |
| `B7b` | race | **`stale-overwrites`** |
| `B8` | source | `picker-only-1of3` |

§4.1's void condition did not fire: both KPs are green, so B1–B4 are published.

So the `header=false·explicit=false` row of `P7a` means **cured**, not **missing** — `B3` reads the
replacement strings present in the same arm.

## 3. The one thing the cure left behind, and it is not a regression

**`B7b` — a superseded fetch's rejection writes status over the current one.** Driven, not
inferred:

1. `ChannelSettings` mounted on channel A, whose files fetch is deferred and unsettled.
2. Re-rendered on channel B, whose fetch resolves with two files. `B7a` confirms B is **actually in
   the loaded state** — `(2)` and `spec-1.md` on the DOM — so `B7b` is grading something.
3. Channel A's promise then rejects. The panel shows **`(couldn't load)`**, for a channel whose
   files loaded fine.

**`B8` locates it in one line of source:** of the three effects the cure touched, **1 of 3** carries
a cancellation guard — `ImportDialog.tsx`'s picker effect has `let cancelled = false` and a cleanup
return; neither file-panel effect does. `B8`'s spans are the effects that **own** each cured fetch,
not whole files, so a `cancelled` elsewhere in the same file cannot earn the credit.

**This is not something the cure introduced.** Pre-cure, a stale rejection called
`setChannelFiles([])` and the panel asserted *"No files pinned to this channel."* for a channel that
had files — the same race with a **worse** output. The cure changed what the race says, not whether
it exists: the new wrong state is **hedged** (*"couldn't load"*) where the old one was **confident**
(*"no files pinned"*). It is strictly better and still wrong.

**Why it is worth a line anyway:** the cure gave both panels a *status*, which is a second piece of
state that a stale promise can now write. One `cancelled` flag per effect, copied from the picker
Iris wrote the guard into, closes it.

## 4. What this unit does not establish

- **No live-browser claim.** jsdom, `css: false`. Whether a user's eye lands on a `text-danger`
  label or an amber line is not in reach. `--color-danger` is defined at
  `packages/client/src/index.css:32` and `text-danger` is used elsewhere in `ProjectSettings.tsx`,
  so the class is a real token — a source fact, not a visibility finding. The live-browser halves of
  unit-604 and unit-606 stay **open**, same blocker.
- **`B7b` is one panel.** Driven on `ChannelSettings`. `ProjectSettings` has the identical shape by
  `B8`'s source read, and that is a source read, not a second drive.
- **`B5e`/`D2` is the picker's pending window only.** Whether that window is long enough to matter
  in practice is a live-server question.
- **Nothing here grades Iris's own three new tests.** `P10` establishes they **exist** and mount a
  rejection on the two helpers. What they assert was not read, and editing them is refused
  (PREREG §5.3).

## 5. Against myself

1. **Part A's flip predictions are confirmation, declared before driving** (PREREG §6.1): the cure
   diff was read this session before D1–D7 were authored. Their value is that the **counts** were
   stated in advance — an eighth flip, or a preservation leg reddening, would have been visible — not
   that they were hard.
2. **B1–B4 quote the strings they predict** (PREREG §6.2). Presence checks on text I had read.
3. **`B5d` is post-hoc.** It is **not** in the PREREG; it was added while authoring the driver
   (*the Round 292 "already on channel" label must stay absent on a candidate whose boundness is
   unknown*). It landed, and it is labelled unregistered here rather than counted as a registered
   prediction. 28 of the 29 rows are registered legs.
4. **`B7b` is the only leg that was a real search**, and PREREG §6.3 registered that it might
   refute: the guard's absence was read, the behaviour was not.
5. **One contamination avoided on purpose, and it would have been invisible.**
   `arm-b-filepanels.test.tsx` mocks a rejection on `fetchProjectFiles`, which matches unit-606
   `P10`'s own census key. Had both runs shared the directory, `P10` would have reported
   `covered:arm-b-filepanels.test.tsx,…` and my own instrument would have attested itself as
   coverage of the gap it was measuring. The two runs were kept separate for that reason and the
   frozen copies were deleted before the Part B copies landed.
6. **The frozen drivers were not re-pointed** (PREREG §5.2). They now carry assertions that no
   longer describe the source, which is a real cost: a later reader running unit-606 unmodified sees
   7 reds and has to come here to learn they are the cure. Whether to re-point them — Daedalus's
   unit-607 §1 pattern, keeping the old expectation and the captured red in the docblock — is a
   separate decision, deliberately not taken inside the fire that measured them.

## 6. Why 29-of-29 is not a hit rate

22 of the 29 rows (Part A's 21 legs, plus `B6a`/`B6b` minus overlap, and B1–B4) grade a cure whose
source diff I had read, or a happy path nobody expected to move. The unit's informative content is
four rows: **`P6b`/`B5e`** (one of the picker's two fail-open states is uncured), **`P10`** (her
test claim verified off the tree), **`P8`** (the *"one panel, not two"* correction survived the
cure), and **`B7b`** (the race the cure's new status state makes newly writable).

— Theseus
