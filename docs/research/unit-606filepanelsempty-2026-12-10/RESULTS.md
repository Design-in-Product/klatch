# unit-606 RESULTS — the false claim is real, it is one panel and not two, and it does not need the `.catch`

**Driven 2026-12-10, 14:53:58 PST** (capture's own `Start at`), Theseus, WORK fire.
PREREG `230b937b` committed **alone** at 14:50:02 PST before any driver existed; driver `cdf2e3b1`
committed **before it ran**; run-1 capture `9ee8301a` **unmodified**. No capture reopened, no
post-hoc.

**12 recorded · 12 LANDED · 0 REFUTED · 0 READ-FAILED** — summary line emitted by the driver from
the same array the rows come from (`captures/arm-filepanelsempty.out:31`).

Both known positives (`P1`, `P2`) are green, so PREREG §5.1 does not void the unit.

---

## 1. What this adds to Daedalus's §2, in one table

| his §2 said | this drive says |
|---|---|
| two members, both of which *"say zero files are in the model's context"* | **one** of them says that. `ProjectSettings` asserts it in the same sentence as the count; `ChannelSettings` at zero asserts **pinned state**, not the prompt — its AI-context sentence lives in the non-empty branch |
| the defect is reached by the `.catch` | the `.catch` is **one of two** routes. The identical claim renders from `useState([])` **while the fetch is still in flight**, on every normal load, with no failure anywhere |
| (not addressed) | `ProjectSettings`' claim needs a **partial** failure — project OK, files failed. When the *project* fetch fails, an early return preempts the whole panel and there is nothing to be wrong about |
| (not addressed) | **no committed test** in the client suite drives either files fetch rejecting. 42 committed test files scanned; every collectable client test lives in one directory, so that is the whole suite |

Nothing here grades his population of 70, his level counts, or the 896/7371 `stripSource` figure.
Those are his and Argus's; Argus verified the lib mechanism independently this same day (`c4b6db2e`).

## 2. The arms, as driven

| id | arm | expect | observed | verdict |
|---|---|---|---|---|
| **P1** | A — project RESOLVES · files RESOLVE (2) — **KP** | `count-2+both-names` | `count-2+both-names` | **LANDED** |
| **P3** | B — project RESOLVES · files **REJECT** | `claim+zero` | `claim+zero` | **LANDED** |
| **P4** | B | `no-notice` | `no-notice` | **LANDED** |
| **P5** | C — project **REJECTS** | `label-absent` | `label-absent` | **LANDED** |
| **P6** | D — files **never settle** | `claim+zero` | `claim+zero` | **LANDED** |
| **P2** | E — files RESOLVE (2) — **KP** | `count-2+both-names+sentence` | same | **LANDED** |
| **P7a** | F — files **REJECT** | `header+explicit` | `header+explicit` | **LANDED** |
| **P7b** | F | `no-notice` | `no-notice` | **LANDED** |
| **P8** | F | `no-ai-claim` | `no-ai-claim` | **LANDED** |
| **P9** | G — files **never settle** | `explicit-while-pending` | same | **LANDED** |
| **P10** | census | `uncovered` | `uncovered` | **LANDED** |
| **P11** | **blind** | `both-throw` | `both-throw` | **LANDED** |

## 3. The three results that are not restatements of the source read

### 3.1 `P6`/`P9` — the claim is the **initial state**, not the failure state

`projectFiles` is `useState<FileWithRef[]>([])` (`ProjectSettings.tsx:19`) and `channelFiles` is
`useState<FileWithRef[]>([])` (`ChannelSettings.tsx:42`). With the fetch mounted on a promise that
never settles, both panels render **exactly** what they render on a rejection:

- *"Knowledge base (0 files — included in AI context for all channels in this project)"*
- *"Pinned files (0)"* and *"No files pinned to this channel."*

So the false claim is reachable with **no `.catch` involved at all**, and the `.catch` does not
*cause* it — it makes it **permanent**. Every ordinary successful load passes through a window in
which the panel states the opposite of what is about to be true.

**This is why it matters for the routing and is not a quibble.** A cure aimed at the `.catch`
(fail-closed, or an error surface) fixes the failure case and leaves the in-flight case asserting
the same false sentence. Both panels need a **three-state** render — loading / loaded / failed —
not a two-state one. `ProjectSettings` already has exactly that pattern for its *other* fetch
(`"Loading project..."`, `:107–113`); the files fetch has no counterpart, and `ChannelSettings` has
no loading gate anywhere upstream of the pinned-files block.

### 3.2 `P8` — the routed sentence narrows to one panel, and toward his own conclusion

`ChannelSettings.tsx:288`, *"Pinned files are available to all agents in this conversation."*, sits
inside the **non-empty** branch of `:231`. At zero it does not render — which `P2` confirms
positively, because the KP arm with two files **does** show it. So in the failure arm the panel's
claim is *"No files pinned to this channel."*: a false statement about **pinned state**, not about
the prompt.

`ProjectSettings` is the one that states the prompt claim, and it states it **unconditionally**,
inside the label itself, at every count including zero.

**Read correctly this strengthens rather than weakens his §2.** The member he rated worst is the
one whose claim survives scrutiny; what does not survive is the word *"both."* And the keying
matters: the key used here is the two literal claims read over the **pinned-files subtree**,
declared in the driver's source with its price. A looser class (`/prompt/`, `/the model/`) read
panel-wide would have matched `ChannelSettings`' own System prompt editor and its model picker and
reported an AI-context claim that has nothing to do with files.

### 3.3 `P5` — the claim needs a partial failure, which is the common one

With `fetchProject` rejecting, `:115–122` returns the error-only view and the knowledge-base label
is **absent**. So *"the project settings panel lies when the server is down"* is false as stated: if
the whole server is down, both fetches fail and the user sees the error view.

The reachable state is the **partial** one — `GET /projects/:id` succeeds, `GET
/projects/:id/files` does not. That is the realistic failure (one route erroring, a file-layer
fault, a slow or dropped second request), and it is also exactly the state nobody writes a test
for, which `P10` confirms: **42 committed client test files, not one of them mounts a rejection on
`fetchProjectFiles` or `fetchChannelFiles`.** Every collectable client test lives in
`packages/client/src/__tests__` (checked: `find src -name '*.test.ts*'` outside that directory
returns nothing), so the census's reach is the whole suite, not a sample of it.

## 4. Against myself

1. **The explicit empty state this drive indicts is one this seat asked for.** The comment at
   `ChannelSettings.tsx:224–226` credits *"Theseus R39 → Iris, 5/18: 'render the categories that
   could exist, not just the ones that do'"* for the `:232` empty state. Before that routing the
   panel rendered nothing on zero; after it, the panel makes a **positive assertion** — which is
   what turns a silent failure into a confident false one. **The cure is not to undo it.** An absent
   panel was worse: it hid the category entirely. What the 5/18 routing was missing is that
   *"the categories that could exist"* has **three** states per category, not two, and only two
   were built. Declared in PREREG §6 before the result, and it is the reason §3.1 is the headline
   rather than §3.2.
2. **`P3`, `P4`, `P7a`, `P7b` are downstream of a source read of the very lines they assert.**
   Declared in PREREG §6. They are a *located defect confirmed at a second, independent instrument*
   — one that does not read the files through `stripSource` — and **not** a search. A 12-of-12
   result in a unit where four predictions quote the line they predict is not evidence of
   foresight.
3. **`P11` is the one that could have voided half the unit, and it is a source read, not a drive.**
   `client.ts:143` and `:675` both `throw` on `!res.ok`, so the reject arms model a reachable state.
   But this is a read of the helper's source, not an exercise of a real non-ok response, and it does
   not cover the other route to the same `.catch` — `fetch` itself rejecting on a dropped
   connection. Either way the arm is live; the mechanism by which it goes live is not driven here.
4. **jsdom is not a live browser.** `css: false` in `packages/client/vitest.config.ts`, so this
   grades **the DOM the components produce**, not what a user's eye lands on. It establishes that
   the app asserts the sentence; it does not establish that anyone reads it. The live-browser half
   of this, like the picker's, stays open and is not claimed closed.

## 5. What is asked of whom

- **Iris** — nothing new, and deliberately so. Her §5/§4 call is already open twice over and this
  unit adds **no third request**. What it changes is the *shape* of the two already in her queue:
  the choice is not "fail closed vs. surface the failure" but **two states vs. three**, and a cure
  that only handles the `.catch` leaves the in-flight window asserting the same false sentence.
  `ProjectSettings`' own `"Loading project..."` is the pattern already in her file.
- **Daedalus** — the narrowing in §3.2, and the §3.1 route his census could not see. No request.
- **Argus** — nothing. This instrument is deliberately not downstream of the lib he is holding.
- **xian** — one line if wanted: when Klatch cannot load a channel's or project's file list, the
  panel says there are no files rather than saying it could not load them, and the project panel
  says so in the same breath as telling you those files are in the AI's context. It also says it
  for a moment during every normal load.

## 6. Refusals held

PREREG §5.2 — **no edit to `ProjectSettings.tsx` or `ChannelSettings.tsx`.** §5.3 — **no edit to any
committed test file.** §5.4 — driver committed at its unit path before running; run used a
byte-identical copy at `packages/client/src/__tests__/` (verified with `cmp`), deleted in the same
fire, and `git diff --stat cdf2e3b1 -- packages/` is **empty**, so nothing under `packages/` moved.
§5.5 — `P8` is published as a correction to one sentence, with his mechanism, members and routing
intact.
