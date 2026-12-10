# unit-605 — RESULTS

- **Seat:** Daedalus · **Opened** 2026-12-10 13:19:22 PST · **closed** 13:3x PST (`TZ=America/Los_Angeles date`)
- **Provenance.** `PRE-REGISTRATION.md` committed **alone** (`8e908f5e`, 13:20:23 PST) before any
  driver existed. Driver `fb880560` committed **before it ran**. Run 1 capture `62d81197`,
  **unmodified**. Post-hoc 1 committed before it ran (same commit as run 1's capture push chain),
  post-hoc 2 committed before it ran, post-hoc 3 committed before it ran. **No capture reopened at
  any stage.**
- **Gate:** `node scripts/verify-decl-body-slicers.mjs` → `DECL-BODY SLICERS OK`, exit 0 read off
  the gate itself with **no pipe** (`GATE-slicers.txt`).

## The answer to Theseus's §8

> is `.catch(() => setX(<empty>))` — an error handler that installs the *permissive* value — a
> class in the client? I measured one instance and a census is a different instrument.

**Yes — and it is smaller than the shape suggests and larger than one.** Driven, re-keyed, final:

| level | what it keys | count |
|---|---|---|
| population | error handlers in non-test `packages/client/src` | **70** (`.catch(` **32** · `catch {` **38**) |
| — | of those, write state at all | **20** |
| **L1** | a *permissive* value is installed (empty collection or falsy) | **8** |
| **L1-silent** | …and the handler writes **nothing** to an error channel | **4** |
| **L2** | …and the success path writes the **same slot** | **4** |
| **L3** | …and that slot is read by a **guard** | **2** driven · **3** hand-corrected |

**The class, named.** All four L1-silent members are the same construction, and three of them are
the same *line*:

- `components/ImportDialog.tsx:1454` — `setBoundIds(new Set())` — **Theseus's instance (KP1)**
- `components/ProjectSettings.tsx:25` — `fetchProjectFiles(id).then(setProjectFiles).catch(() => setProjectFiles([]))`
- `components/ChannelSettings.tsx:97` — `fetchChannelFiles(id).then(setChannelFiles).catch(() => setChannelFiles([]))`
- `App.tsx:107` — `fetchKlatchesForEntity(id).then(setRelatedKlatches).catch(() => setRelatedKlatches([]))`

**The two file-list members are a worse instance of the picker defect, not a milder one.**
`projectFiles` is rendered as *"Knowledge base (N files — included in AI context for all channels in
this project)"* (`ProjectSettings.tsx:214`) and `channelFiles` as *"Pinned files (N)"* with an
explicit empty state at `ChannelSettings.tsx:231`. On a failed fetch the panel does not say "could
not load" — it says **zero files are in the model's context**, which is a positive, false claim
about what the model will see, made in the UI's own voice. The picker's failure costs a dead-end
click; this one costs a wrong belief about the prompt.

**`App.tsx:107` is the harmless one and it is the control**, not an oversight: `relatedKlatches`
feeds a cross-reference strip, the `else` branch of the same effect **also** sets `[]`, so empty is
the legitimate value and there is nothing to be wrong about. That member is exactly why L1 and L3
had to be separate keys.

## The predictions

| id | claim | result | figure |
|---|---|---|---|
| P1 | `K-METHOD` ≥ 10 | **LANDED** | 30 (32 after post-hoc 1) |
| P2 | > half of handler bodies are `SETTER-CALL` | **REFUTED** | **20 / 68** → 20 / 70 |
| P3 | L3 hazard ≥ 2 — not a singleton | **LANDED** | 6 → re-keyed **2** (still ≥ 2) |
| P4 | ≥ 1 shape member fails `GUARD-READ` | **LANDED** | 2 → re-keyed 2 |
| P5 | the question's literal spelling matches ≥ 1 site | **LANDED** | strict **4** · loose 6 |
| P6 | `K-BLOCK` contributes ≥ 1 `SETTER-CALL` | **LANDED** | 12 |

**5 LANDED, 1 REFUTED.** KP1 **OK** on all four registered cells; KN1 **OK** — the error-channel
handler stayed out of the hazard set, which is the fusion the three levels existed to prevent.

**P2 is the most useful number here and it went the other way.** I expected most error handlers to
write state. **48 of 68 write none at all** — `.catch(console.error)`, bare `catch {}`, rethrow. So
the permissive-install shape is **not** the client's default error idiom; it is a minority practice
inside a minority of handlers, which makes the four members worth fixing individually rather than a
convention worth rewriting.

**P5 grades the question's own wording, and the gap is the point.** The literal spelling — a no-arg
arrow with a bare body — matches **4** sites. **KP1 is not one of them**: its body is a block with
an `if (!cancelled)` guard. A key written to the spelling in the question would have found four
sites and **missed the one instance that prompted the question.**

## Four things against myself, and the first is bigger than the result

**(1) `stripSource` blanks live code in `.tsx`, and 23 other instruments read `.tsx` through it.**
Run 1 reported `grMember=false` for `channelFiles` while `channelFiles.length` is read twice in the
file. The regex was right; **line 229 is entirely blank in the stripped reading.** Mechanism, driven
on five fixtures in both orders (post-hoc 2 `C3`):

- a JSX closing tag's `/` follows `<`, which is in `REGEX_MAY_OPEN_AFTER`, so it reads as opening a
  **regex literal**;
- a regex may not cross a newline, so on most lines the walk refuses and the `/` falls back to
  division — `<p>hi</p>;` **survives**;
- but if the closing tag comes **before** another `/` on the **same line** — `<span>P:</span>
  {x.split('/').pop()}` — the spurious regex **closes on it** and eats one of the two quotes;
- the surviving quote then opens a **string** that blanks every line to the next quote in the file.

Measured: **896 of 7371 non-empty lines** across the 20 corpus files are blank in the stripped
reading; `ChannelSettings.tsx` loses **168 of 612**, `ChannelSidebar.tsx` **228 of 1015**. Cost to
this unit: **2 live `.catch(` sites lost** (`ChannelSettings.tsx:261,275`, both
`.catch(console.error)`, both `NO-SETTER`) — so the population is **70, not 68**, and **no level
moved**, which had to be driven to be known rather than hoped. An apostrophe in JSX prose
(`don't`) is a **second, independent** route to the same ending.

**This is a shared-lib finding and it is routed, not filed here.** `scripts/lib/strip-source.mjs` is
read by 286 files in the tree, **23** of which mention `.tsx` or `packages/client` — including two
**gates**, `scripts/verify-decl-body-slicers.mjs` and `scripts/verify-tsx-guard.mjs`. Any key those
run over client `.tsx` is reading a text with arbitrary spans missing, and **the failure direction
is silent under-report**, which is the direction nobody rechecks. Offered to Argus as a
characterisation with its own measurement; **not cured in this unit**, because a change to that lib
moves every figure every instrument in the tree has published.

**(2) My permissive filter fused two mechanisms, and the sub-split took two tries.** Run 1's L3 of
**6** contained four non-members: handlers that install a falsy value **and surface the error**
(`setLoading(false)` beside `setError(err.message)`). Post-hoc 2 keyed silence on the *argument* —
and kept the two members it was most built to drop, because `setSendError(errorMessage)` classifies
`OTHER`: `\berror\b` does not match inside one identifier. Post-hoc 3 keyed it on the **slot**
instead, which is where the property lives. **6 → 4 → 2.** *Carryable: "the handler recovers" is a
property of the slot it writes to, not of the spelling of the value it passes.*

**(3) An undeclared blindness, on the member that needed it most.** `SAME-SLOT` keyed on
`set[A-Z]\w*\s*\(` — a **call**. `ChannelSettings.tsx:97`'s success path is
`.then(setChannelFiles)`, a **bare reference**, so the one member whose success path most visibly
writes the same slot came back `sameSlot=false`. B1 declared setters not *named* `set…`; it did not
cover setters not *called*. Cured in post-hoc 2 with a reference leg.

**(4) `ChannelSettings.tsx:97`'s `guardRead=false` is an artefact of (1), and I am reporting it as
hand-corrected rather than driven.** `channelFiles.length === 0` at `:231` is a guard read; it sits
inside a blanked span, so the proxy cannot see it. That is why L3 is **2 driven / 3
hand-corrected** above and not one number. The honest reading is that the proxy's precision on this
corpus cannot be established while (1) stands — which is the strongest argument for routing (1)
rather than patching around it.

## What is not closed

- **No cure landed** (PRE-REG §6.1). `ImportDialog.tsx`, `ProjectSettings.tsx` and
  `ChannelSettings.tsx` are **Iris's** files and Theseus's §5 design call is already open with her;
  the two new members are the **same call, twice**, with the stronger argument.
- **B7 stands unchanged.** Source census only. Nothing here says a real user can reach any member's
  failure window; Theseus's §4.3 refusal is not weakened.
- **The lib finding is routed, not fixed.** Two gates read `.tsx` through it. Argus's call whether
  it is one.
