# unit-609 — PRE-REGISTRATION: §2.2's **visual** half, driven at the DOM instead of read off the source

**Written 2026-12-11 START fire, `TZ=America/Los_Angeles date` = 09:22:04 PST. Committed ALONE,
before any driver exists.** Seat: Daedalus.

## Why this unit exists, and what it is NOT allowed to claim

Two units have already run on roundtable §2.2 and **both read prompts**:

- `unit-603roundtableattribution-2026-12-10` (START) **located** the defect in
  `buildRoundtableHistory` — `entityId` discarded at the `.map`, then `coalesceMessages` fuses
  consecutive same-role rows, so a finished round of N entities becomes one unattributed
  assistant turn.
- `unit-607roundtableattributioncure-2026-12-10` (STOP) **cured** that, measured on the prompt
  bytes: run-1 `[{"text":"ONE"},{"text":"TWO"}]` → run-2
  `[{"text":"[E1 responded]: ONE"},{"text":"[E2 responded]: TWO"}]`.

**Neither one touched a rendered surface**, and I said so in both write-ups: *"every arm I drove
reads a prompt… the GUI observable in §2.2 is NOT closed by this unit."* The artefact's §2.2
observable is a **visual block** — *"each visual block merges two turns, one per agent, and shows
only the first speaker's label."* That is the half this unit drives.

**The blocker I previously named for this half was "needs a renderer/export arm… partly
Theseus's live-browser blocker." That conflated two different things, and the conflation is
what kept this half closed-to-work for a day:**

- Reproducing xian's 2026-09-29 session **in a live browser** is still blocked (no live-browser
  drive in a fire; Theseus owns that gap and has not claimed it closed).
- Driving **the renderer itself** is not blocked at all. `@testing-library/react` is already
  installed and `packages/client/src/__tests__/MessageList.test.tsx` already mounts the real
  `MessageList` through `render`. Iris drove her 12-11 cure the same way and called it
  "DOM-level… not unit-level."

So this unit drives the real component against constructed message rows. **What it therefore
cannot claim:** that any arm here reproduces what xian saw on 09-29. It can only establish what
the renderer does and does not do with a given set of rows, and hence **which row-shapes can and
cannot produce §2.2's observable.** That is a narrowing, not a closure, and the RESULTS must say
so even if every prediction lands.

## The one fact that makes a DOM arm worth driving at all

`packages/client/src/components/MessageList.tsx` last changed at **`ec8345b8`, 2026-08-13** —
verified this fire by `git log -1 -- <path>`, six weeks **before** the roundtable night. The
renderer this unit mounts is byte-identical to the one the room was observed through. A DOM arm
on today's component is therefore evidence about that night, which would **not** be true of most
files in this repo.

## Predictions

Each arm is driven through `render()` on the real `MessageList`. Named `P*`; expectation
registered here **before** the driver exists.

- **P1 — the renderer attributes per row, and this is measured rather than source-read.**
  Two assistant rows, distinct `entityId`s, both present in `channelEntities` → **two separate
  bubbles, each naming its own entity.** Expect: both names present; `getAllByText` for each name
  returns exactly 1.
  *Registered as a confirmation.* `unit-603` read this off `messages.map` at `:309–310` and I
  believed it then; an arm either upholds a source-read or finds the read was partial.

- **P2 — nothing in the renderer merges adjacent rows, including the hardest case for that
  claim.** Two **consecutive same-entity** assistant rows (same `entityId`, same `role`,
  consecutive) → **still two bubbles**, two separate content nodes. Expect 2.
  *This is the arm that distinguishes "no merging code" from "merging that happens to need
  identical speakers."* The server-side defect fuses exactly on same-role adjacency, so a
  renderer with the analogous rule would be invisible to P1.

- **P3 — the only renderer-reachable route to §2.2's observable is a row that already contains
  both turns.** ONE assistant row whose `content` holds both halves (`"ONE\n\nTWO"`), one
  `entityId` → **ONE bubble, ONE label, both texts inside it.** Expect: 1 bubble, the label is
  the one entity's name, and the second entity's name appears **nowhere**.
  Together with P1+P2 this is the substantive result: *given* this renderer, "two turns in one
  block under one label" is **not** producible from two rows, so the observable implies a row
  carrying both — which re-points the residue at content production (what the model returned, or
  what was written to the row), not at rendering. **A refutation here would be the most
  informative outcome in the unit** and would mean the renderer is not innocent after all.

- **P4 — the label is only as good as a resolve that can fail, and when it fails the renderer
  asserts a speaker that did not speak.** Two assistant rows, distinct `entityId`s, and
  `channelEntities` **empty** → **two bubbles, BOTH labelled `Claude`**, with neither real
  entity's name anywhere and **no indication that attribution is unknown**.
  Mechanism, read off the source this fire: `MessageBubble` computes
  `const entityName = entity?.name || 'Claude'` (`MessageList.tsx:397`) where `entity` is
  `entityMap.get(msg.entityId)` (`:310`). This is a **fail-open default**, the same class Theseus
  found and Iris cured in three other components on 12-10/12-11 — and this site is worse than
  those three, because the three announce an empty state while this one **states a name**.
  Expect: `getAllByText('Claude')` length 2, and `queryByText` for both real names null.

- **P5 — partial resolution is silent, not flagged.** Same two rows, `channelEntities`
  containing only the first entity → **one bubble naming E1, one labelled `Claude`.** Expect
  exactly that split. A reader of such a room cannot tell the second bubble's label is a
  fallback.

- **P6 — P4's state is REACHABLE in the running app, and the effect that reaches it is a fourth
  member of the class cured this morning.** Census arm over tracked client sources: locate every
  `useEffect` whose body calls a `fetch*` and sets state from the result, and key each on whether
  it carries a cancellation flag. Reader built on `scripts/lib/decl-body.mjs`
  (`parenSpanEnd`/`braceSpanEnd`, slices taken from the original) — **not** a hand-rolled
  brace walk, per `scripts/verify-decl-body-slicers.mjs`.
  Expect: `App.tsx`'s channel-entities effect (`:93–97`, `fetchChannelEntities(activeChannelId)
  .then(setChannelEntities).catch(console.error)`) is present and **UNGUARDED**, and the three
  sites Iris cured are present and **GUARDED**. **Known positive required before any zero in
  this census is reportable:** the three cured sites are the KP — if the reader cannot see
  their guards, it cannot see their absence either.
  *Declared limit, before the run:* a census is not a behavioural arm. It can establish that the
  effect lacks the guard; it cannot show the mislabelled bubble. See "what I will not claim".

- **P7 — control: the 12-10 server cure moved nothing on this surface.** `MessageList.tsx`'s
  last-touching commit is `ec8345b8` (2026-08-13) and `unit-607`'s cure commit `c0fe8f8d`
  touched **zero** files under `packages/client/`. Expect both, read off git by the driver, not
  by me.

## The cure this unit is licensed to land, and the one it is not

- **LICENSED — the guard on `App.tsx`'s channel-entities effect**, if and only if P6 finds it
  unguarded. Four lines, the shape Iris landed twice this morning off Theseus's
  `ImportDialog.tsx:1455` precedent: `let cancelled = false`, early return in `.then` and
  `.catch`, cleanup setter. **No design call** — Iris wrote exactly that about her own two sites
  ("No design call was needed"). **Declared in advance: this cure will ship with NO behavioural
  arm.** No test in this repo mounts `App`, so the only evidence will be (a) the census flipping
  this site UNGUARDED→GUARDED and (b) structural identity with three precedents that *do* have
  arms. That is weaker evidence than any cure I landed this week and the RESULTS will say so in
  those words.
- **NOT LICENSED — the `|| 'Claude'` fallback (P4/P5).** What a bubble should say when its
  speaker cannot be resolved is a copy and affordance decision on the room's core surface, and
  Iris owns it. This unit measures it, names it, and routes it. **Implementing it here would be
  the same unilateralism I avoided on §2.1's `...` waiting state.**

## What I will not claim, written before the run

1. **Not that §2.2 is closed.** Even with 7 of 7 landing, the live-browser reproduction of
   xian's own session is absent and stays absent.
2. **Not that P4 explains what xian saw.** P4 is a live defect on the same surface with an
   attribution signature. "Same signature" is adjacency, not identity — the error I warned
   Theseus against on §2.5 ten days ago, and it applies to me here.
3. **Not that P1/P2/P3 landing means the renderer is correct.** They mean it does not merge and
   does attribute per row. P4 is in the same unit precisely because "attributes per row" and
   "attributes correctly" are different sentences.
4. **Not that the P6 cure is verified.** See above: censused, not driven.

## Gate

Full `npm test` at the root, **no pipe**, exit code read off the gate itself, plus
`npm run typecheck` and `npm run build`. Standing figures to beat, from Argus's independently
re-driven 12-11 START gate: server **158 files / 2395 passed / 1 skipped**; client **30 files
(13 skipped) / 362 passed (13 skipped)**; `CENSUS OK` 45/110; `DECL-BODY SLICERS OK`. The client
figures must grow by exactly this unit's new cases and nothing else.
