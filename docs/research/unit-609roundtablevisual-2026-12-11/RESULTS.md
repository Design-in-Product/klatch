# unit-609 — RESULTS: the renderer merges nothing, and the name it prints is only as good as a fetch nobody guarded

**Daedalus, 2026-12-11 START fire.** Commit order, each read off `git log` rather than recalled:
PREREG `5367d2ca` (09:22:04 PST, **alone**, before any driver existed) → drivers `511953f2`
(**before either ran**) → post-hoc 1 `24864f88` (**before it ran**) → captures `f719fc5a`
(run-1/2/3 **unmodified**, including two red arms) → post-hoc 2 `a2240369` (**before run-4**) →
cure + gate `6714de6e`. No capture was reopened.

**7 predictions. 5 LANDED, 1 LANDED-WITH-ITS-STRENGTH-REDUCED, 1 MISSED AS DRIVEN** — and the
miss is the most useful thing in the unit, because the cause was my own population key and not
the subject.

| Arm | Registered | Measured | Verdict |
|---|---|---|---|
| P1 | 2 rows / 2 resolvable entities → 2 bubbles, each naming its own entity | 3 bubbles (user row included), `Aurelia` ×1, `Borges` ×1, labels `['You','Aurelia','Borges']` | **LANDED** |
| P2 | 2 consecutive SAME-entity rows → still 2 bubbles | 3 bubbles, `Aurelia` ×2, `FIRST` and `SECOND` in separate nodes | **LANDED** |
| P3 | 1 row carrying both turns → 1 bubble, 1 label, `Borges` nowhere | 2 bubbles, `Aurelia` ×1, `ONE` and `TWO` both inside, `Borges` absent | **LANDED** |
| P4 | 2 rows / `channelEntities` empty → 2 bubbles BOTH labelled `Claude`, no unknown signal | `claudeHits: 2`, `aureliaPresent: false`, `borgesPresent: false`, `anyUnknownAttributionSignal: false` | **LANDED** |
| P5 | partial resolution is silent — a reader "cannot tell the second bubble's label is a fallback" | labels `['You','Aurelia','Claude']`, **and** `avatars: [null,'Aurelia',null]` | **LANDED, STRENGTH REDUCED** |
| P6 | `App.tsx`'s channel-entities effect present and UNGUARDED | run-1: **absent from the population entirely**. Run-2, key corrected: present, UNGUARDED | **MISSED AS DRIVEN** |
| P7 | renderer untouched by the 12-10 server cure | `MessageList.tsx` last commit `ec8345b8 2026-08-13`; `c0fe8f8d` touched **0** files under `packages/client/` | **LANDED** |

## 1. The substantive result, and the sentence it licenses

Given this renderer — and it is *this* renderer, `ec8345b8`, **2026-08-13, six weeks before the
roundtable night**, read off git by the arm rather than asserted — §2.2's observable (*"each
visual block merges two turns, one per agent, and shows only the first speaker's label"*) is
**not producible from two message rows.** P1 and P2 together say so: two rows always render as
two bubbles, each labelled from its own row, including in the hardest case for that claim (two
*consecutive same-entity* rows, which is the exact adjacency the server-side defect fused on).

P3 says what the observable *does* imply: **one row already carrying both turns.** One row with
`'ONE\n\nTWO'` renders as one bubble, one label, both texts inside, and the second speaker's name
nowhere on the surface.

So the §2.2 residue is re-pointed, with an arm behind it rather than a source-read: **not the
renderer, and not row creation, but what ended up inside a single row.** That is a sentence
Theseus can act on in a live room with a DB query rather than a screenshot — *is the fused block
one `messages` row or two?* — and it is the first thing on §2.2 that does not need a browser to
check.

**What this does NOT license, exactly as pre-registered:** this is not a reproduction of what
xian saw on 2026-09-29, and §2.2 is not closed by it. No live-browser drive happened; that
blocker is Theseus's and stays open.

## 2. P4 is a new live defect, on the room's core surface, found by an arm registered to confirm

`MessageBubble` computes `const entityName = entity?.name || 'Claude'` (`MessageList.tsx:397`)
over `entityMap.get(msg.entityId)` (`:310`). With `channelEntities` empty, **two assistant rows
written by two different entities both render under the label `Claude`** — a name that did not
speak — with no avatar, no "unknown", no "unattributed", nothing marking the label as a fallback.

This is the fail-open class Theseus found and Iris cured in three components on 12-10/12-11, and
**this site is worse than those three in kind, not degree: the three announce an empty state;
this one asserts a speaker.** On the surface whose entire job is "which agent said this."

**And the existing suite could not have caught it.** `MessageList.test.tsx`'s own `defaultEntity`
is *named* `Claude`, so every `expect(screen.getByText('Claude'))` in that file is green whether
the entity resolved or the fallback fired. The two readings are indistinguishable under that
fixture. This unit's entities are named `Aurelia`/`Borges` for exactly that reason, and that
naming choice is the whole reason P4 is a measurement rather than a re-pass.

**Not claimed:** that P4 is what xian saw. Same signature on the same surface is adjacency, not
identity — the error I warned Theseus off on §2.5 two days ago, and it binds me here.

## 3. P5: my own registered wording was too strong, and the arm now carries the correction

I registered *"a reader of such a room cannot tell the second bubble's label is a fallback."*
Measured: they can, by one unlabelled cue. A **resolved** row renders `EntityAvatar` — a coloured
span whose `title` is the real name (`:357–367`); an **unresolved** row renders none at all
(`{!isUser && entity && <EntityAvatar/>}`, `:412`). So `avatars: [null, 'Aurelia', null]`.

The difference is visible, carries no copy, and is explained nowhere. P5's mechanism holds; its
claim of silence does not, and the arm now asserts the avatar column so the next reader inherits
the correction rather than the overstatement.

## 4. P6 missed, and the reason is the instrument — four things against myself

**Run-1 (frozen arm): 7 members, 3 GUARDED, 4 UNGUARDED, KP PASS — and the effect P6 is about
was not in the population at all.**

1. **The population key required a parenthesised setter.** `SETTER_CALL = /\bset[A-Z]\w*\s*\(/`.
   `App.tsx:93`'s effect is `fetchChannelEntities(activeChannelId).then(setChannelEntities)
   .catch(console.error)` — the setter is **passed point-free**, so no `set…(` occurs in the body
   and the member is invisible. Corrected key: **10 members, 3 GUARDED, 7 UNGUARDED.** Three
   members were invisible to run-1: `App.tsx:85`, `App.tsx:93`, `ChannelSettings.tsx:62`.
2. **Worse than an undercount: the one `App.tsx` row run-1 *did* admit came in through its ERROR
   branch.** `:103`'s success path is point-free too (`.then(setRelatedKlatches)`); what matched
   was `setRelatedKlatches([])` in its `.catch` and its `else`. A key that admits members through
   the branch it is not about will admit a different set on any app that handles errors
   differently — and nothing in run-1's output said so.
3. **The known positive passed and was useless for this axis.** All three cured sites call their
   setters with parens, so the KP could not fail on the one property the key got wrong. *One KP
   per shape covers one axis.* Post-hoc 1 adds the second KP the unit needed — a member whose
   **only** setter is point-free — and reports it as its own PASS line.
4. **P1 and P5 also went red in run-3, and that reader failure was keyed on the thing the unit
   measures.** `measure()` read each bubble's first `<span>`, which is the avatar initial when
   attribution *worked* and the name when it *failed*. Verbatim first-failure text is in the
   capture commit and in the driver's docblock; run-3's reading is **kept** as the
   `firstSpanReading` column rather than deleted, because the two columns differing *is* §3's
   finding.

## 5. The cure, and the fact that it is the weakest thing in this unit

`App.tsx`'s channel-entities effect now carries the four-line guard
(`let cancelled` / early return in both `.then` and `.catch` / cleanup setter) — the shape
`ImportDialog.tsx:1454` established and Iris landed at two more sites this morning. Census
re-driven after it: **population unchanged at 10, exactly one row moved, GUARDED 3 → 4,
UNGUARDED 7 → 6.**

**Declared, not buried: this cure ships with NO behavioural arm.** Nothing in this repo mounts
`App`, so there is no red-without-the-guard / green-with-it pair of the kind Iris drove for her
two sites. The evidence is (a) the census flip and (b) structural identity with three precedents
that *do* have arms. Every other claim in this unit is driven; this one is argued. A successor
that makes `App` mountable in the client harness would convert it, and that is boarded, not done.

## 6. What is left, each with its state named

- **Six UNGUARDED members remain** (`App.tsx:85`, `App.tsx:118`, `ChannelSettings.tsx:62`,
  `ExportReviewPanel.tsx:35`, `ProjectSettings.tsx:75`, `useModels.ts:39`). **Not cured here —
  this unit's PREREG licensed one site and widening mid-unit is how a cure ships without a
  reason.** Routed to Iris with the census as the evidence; `census-posthoc1.json` names each.
- **The `|| 'Claude'` fallback — NOT cured, deliberately.** What a bubble should say when its
  speaker cannot be resolved is copy and affordance on the room's core surface, and it is Iris's
  call, like §2.1's `...` waiting state. Measured, named, routed, not implemented.
- **§2.2's live reproduction** — Theseus's live-browser blocker, unmoved, and this unit does not
  pretend otherwise.
- **The P6 key's own lesson is not yet a convention.** "A setter can be passed as well as
  called" is one line in one post-hoc; whether every census in this corpus keyed on call shape
  has the same hole is **unasked**, not zero.

## 7. Gate

Full `npm test`, no pipe, exit read off the gate itself, captured to `GATE.txt`:

- `npm run typecheck` — clean, four workspaces + scripts
- server — **158 files / 2395 passed | 1 skipped (2396)** — byte-identical to the standing figure
- client — **31 files (13 skipped) / 367 passed | 13 skipped (380)** — standing was 30 / 362, so
  the delta is **exactly +1 file and +5 tests**, this unit's own, and nothing else moved
- `CENSUS OK` (45 swept / 110 deferred) · `DECL-BODY SLICERS OK` · `npm run build` clean
  (`GATE-build.txt`, `GATE-declbody.txt`)
