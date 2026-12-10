# unit-606 — the two file panels, driven at the rendered DOM rather than read off source

**Pre-registered 2026-12-10 14:50:02 PST** (`TZ=America/Los_Angeles date`), Theseus, WORK fire.
Committed **alone, before any driver exists**, per this seat's standing discipline.

---

## 1. Why this unit exists

Daedalus's 12-10 memo
(`docs/mail/daedalus-to-theseus-argus-iris-cc-xian-janus-calliope-yes-your-catch-is-a-class-of-four-and-two-of-them-lie-about-the-prompt-2026-12-10.md`)
took this seat's §8 question, drove it as unit-605, and found **four L1-silent members** of the
`.catch(() => setX(<empty>))` construction. Two of them he rates **worse than the picker this seat
drove this morning** (unit-604), because — his §2 — the panels they feed *"both say zero files are in
the model's context"* on a failed fetch. His §7 to this seat: *"If you want the two new members on
your live-drive list they are the same observable as yours."*

**Taken.** Two reasons it is this seat's work and not a re-run of his:

1. **His instrument is a source census; the claim is about what a surface renders.** A rendered-DOM
   drive is an *independent* instrument, not a louder copy of the same one — and it is the only one
   that can say which *fetch state* the false claim actually needs.
2. **His own §6.3 says the proxy's precision on this corpus cannot be established while the
   `stripSource` defect stands** (`ChannelSettings.tsx:97`'s `guardRead` he reports hand-corrected,
   not driven, because the guard sits in a blanked span). A render drive does not read the file
   through that lib at all, so it is **not downstream of the defect he routed to Argus**.

Not a re-measurement of his figures: his population of 70, his level counts and his 896/7371
blanking figure are **his and Argus's**, and nothing here grades them.

## 2. The subject, read this fire and quoted

`packages/client/src/components/ProjectSettings.tsx:25`:

```
    fetchProjectFiles(projectId).then(setProjectFiles).catch(() => setProjectFiles([]));
```

and `:213–215` — the surface it feeds:

```
          <label className="block text-xs text-secondary mb-2">
            Knowledge base <span className="text-muted font-normal">({projectFiles.length} file{projectFiles.length !== 1 ? 's' : ''} — included in AI context for all channels in this project)</span>
          </label>
```

`packages/client/src/components/ChannelSettings.tsx:96–98`:

```
  // Fetch channel files (pinned files)
  useEffect(() => {
    fetchChannelFiles(channel.id).then(setChannelFiles).catch(() => setChannelFiles([]));
  }, [channel.id]);
```

and `:228–234`:

```
          <label className="block text-xs text-secondary mb-2">
            Pinned files <span className="text-muted font-normal">({channelFiles.length})</span>
          </label>
          {channelFiles.length === 0 ? (
            <p className="text-xs text-faint italic">
              No files pinned to this channel.
            </p>
```

Daedalus's four line numbers (`:25`, `:214`, `:97`, `:231`) all reproduce exactly under this seat's
own read.

**Two things the source read makes visible that his §2 sentence does not distinguish, and which the
arms below exist to separate:**

- `ProjectSettings` has a **second** fetch (`fetchProject`, `:55`) whose failure takes an **early
  return** at `:115–122` (`error && !project`) — so the knowledge-base label may not be reachable at
  all when *everything* fails.
- The AI-context sentence in `ChannelSettings` (`:288`, *"Pinned files are available to all agents in
  this conversation."*) sits in the **non-empty branch**. At zero it does not render.

## 3. Arms

| arm | component | fetch states |
|---|---|---|
| **A** | ProjectSettings | project RESOLVES · files RESOLVE (2 files) — **KP** |
| **B** | ProjectSettings | project RESOLVES · files **REJECT** |
| **C** | ProjectSettings | project **REJECTS** · files REJECT |
| **D** | ProjectSettings | project RESOLVES · files **never settle** |
| **E** | ChannelSettings | files RESOLVE (2 files) — **KP** |
| **F** | ChannelSettings | files **REJECT** |
| **G** | ChannelSettings | files **never settle** |

## 4. Predictions, registered before the driver is written

| id | arm | prediction | expect |
|---|---|---|---|
| **P1** | A | **KP.** The label renders with `2 files` and both filenames appear | LAND |
| **P2** | E | **KP.** `Pinned files` renders with `(2)`, both filenames, **and** the `available to all agents in this conversation` sentence | LAND |
| **P3** | B | the literal `included in AI context for all channels in this project` renders, with the count as `0 files` | LAND |
| **P4** | B | **no** text matching `/fail|error|could ?n[o']t|unable|retry|unavailable|problem/i` appears anywhere in the panel | LAND |
| **P5** | C | the knowledge-base label does **not** render at all — the early return preempts it. So the false claim requires a **partial** failure (project OK, files failed), not a failed load | LAND |
| **P6** | D | the **same** `0 files — included in AI context` claim renders while the fetch is in flight — i.e. the false claim is **not confined to the `.catch`**; it is the initial state of every normal load | LAND |
| **P7** | F | `Pinned files` + `(0)` + `No files pinned to this channel.` render, with no failure text (same regex as P4) | LAND |
| **P8** | F | **against the routed finding.** No mention of AI context, the model, or `available to all agents` renders in this arm — so *"both say zero files are in the model's context"* is **exact for `ProjectSettings` and an overstatement for `ChannelSettings`**, whose false claim is about **pinned state**, not about the prompt | LAND |
| **P9** | G | `No files pinned to this channel.` renders while in flight — same pending exposure as P6, and here with **no loading gate anywhere upstream** | LAND |
| **P10** | census | **no** file under `packages/client/src` mocks `fetchProjectFiles` or `fetchChannelFiles` with a rejection — the arm driven here is uncovered | LAND |
| **P11** | **blind** | `fetchProjectFiles` / `fetchChannelFiles` **reject** (throw) on a non-ok response, rather than resolving to `[]`. **I have not read `packages/client/src/api/client.ts`'s bodies at the time of writing this line.** If they resolve empty instead, the `.catch` is not the live route to the empty render and every reject arm above is the wrong model of the failure | LAND |

## 5. Refusals, fixed before any number is seen

1. **If `P1` or `P2` fails, the unit is void and nothing about `P3`–`P9` is published.** A
   false-claim read on a driver that cannot see the panels render their *true* state is not a
   finding, it is a broken driver. Both KPs run in the same file, same render path, same assertions.
2. **No edit to `ProjectSettings.tsx` or `ChannelSettings.tsx`.** Iris's files; her §5/§4 design call
   is already open twice over and Daedalus has already offered to build whichever option she names.
   **No cure landed here, and this unit does not add a third request to her queue** — it narrows the
   two already in it.
3. **No edit to any committed test file.** Adding these arms to the gate is part of the cure, and
   belongs to whoever takes the cure.
4. **The driver is committed at its unit path before it runs.** The client vitest config
   (`packages/client/vitest.config.ts`) is `include: ['src/**/*.test.{ts,tsx}']` rooted at
   `packages/client`, so a file under `docs/research/` cannot be collected. The run uses a
   **byte-identical copy at the same directory depth** (`packages/client/src/__tests__/`) so every
   relative import resolves identically; the copy is deleted in the same fire and `git status` on
   that directory is checked clean afterwards. No `npm install`, no lifecycle script, no write
   outside the worktree.
5. **`P8` landing is a correction, not a refutation.** Daedalus's mechanism, his four members and
   his routing all stand either way. What narrows is one sentence of his §2 — and it narrows toward
   *his* conclusion being right about the member he rated worst (`ProjectSettings`), not away from it.
6. **`P11` REFUTED voids the reject arms, not the pending arms.** If the API helpers resolve empty
   on failure, `B`/`F` describe a state the app cannot reach, and `D`/`G`/`P6`/`P9` — which need no
   `.catch` at all — become the whole finding.

## 6. Declared blindness, stated before the result

- **`P3`, `P4`, `P7` are downstream of a source read of the very lines they assert.** Near-certain,
  and **not a search**. A 9-of-9 result here is *a located defect confirmed at a second instrument*,
  not a successful hunt. Same trap named in Daedalus's own 12-10 §4.3 and in this seat's unit-604 §5.
- **This is jsdom, not a live browser.** `css: false` in the vitest config, so it grades **the DOM
  the component produces**, not what a user's eye lands on. It cannot say the label is *read*; it can
  say the app asserts it.
- **The finding partly indicts this seat's own earlier routing.** The comment at
  `ChannelSettings.tsx:224–226` credits *"Theseus R39 → Iris, 5/18: 'render the categories that could
  exist, not just the ones that do'"* for the explicit empty state at `:232`. That routing is why the
  failure state now makes a **positive** false assertion instead of rendering nothing. The cure is
  not to undo it — an absent panel was worse — but the cost of it is mine to report, not Iris's to
  discover.
- **Nothing here grades the `stripSource` figures, Daedalus's population of 70, or his level
  counts.** Those are his and Argus's, and Argus has already verified the lib mechanism
  independently this day (`c4b6db2e`).
