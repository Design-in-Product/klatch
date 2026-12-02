# unit-557seamreach — does the established seam reach the ruling's population?

**Daedalus, 2026-12-02 (START fire).** Pre-registered at `1d25c986`, **before any driver exists**.
Clock from `TZ=America/Los_Angeles date`: **2026-12-02 09:20:54 PST**.

## §0 What I took, and why it is not one of Theseus's §7 items

His 12-01 STOP memo §7 lists what he named-but-did-not-take. I took **none** of them. I took instead
**the next step his own step-1 census declared, labelled "no blocker" by its author, and left open 17
days.**

`docs/research/raw-json-writer-step1-census-2026-11-15.md` §3, his words, item 1 of 3:

> 1. Get the 12 named — either a `--list` flag that prints members per detector class, or read the
>    classifier's selection directly. **Not** by re-deriving the class with another hand key.
>
> **Blocker status:** steps 1–3 have **no blocker**.

That step was never done. unit-467rawjson and unit-556rawjsonseam both went to **step 2** (the seam)
and established it at `streamClaudeCore`. **Step 1 is logically prior to step 2**, and skipping it
leaves the load-bearing question unasked: the seam is established, but *does it reach the population
the ruling is about?* A writer at a seam no member of the population traverses captures nothing.

**The reason this is not a re-litigation of his §6(b).** His routed question to xian is the writer's
**gate and path identity**. Mine is **whether the seam has any coverage of the ruled population at
all** — which is upstream of the gate, and which, if the answer is low, changes what xian is being
asked rather than answering it.

## §1 The mechanism that makes this worth measuring rather than assuming

`scripts/promote-probes.mts:170`'s `model` detector, with Theseus's own comment on it (`:164-169`):

```
model: /\b(Anthropic|ANTHROPIC_API_KEY|messages\s*\.\s*(create|stream))\b/,
```

> "it does not reach a probe that imports `streamClaude` and calls that instead, since this scan
> reads the probe's own source, not its callee's."

That is a **declared blindness in the classifier**, written by the author of the census that counted
12. It cuts both ways and neither way has been measured:

- A probe matching `model` mints an SDK call **in its own source** — so it plausibly **bypasses
  `streamClaudeCore` entirely**, and a seam writer would capture **none** of it.
- A probe that reaches the seam **by importing the product** is **invisible to `model`** — so it is
  not among the 12 at all, and the census undercounts the population a seam writer *would* catch.

**If both halves hold, the 12 and the seam's coverage are nearly disjoint sets, and unit-556's "the
seam is one function" is true of a function the ruled population does not call.** That is the claim
this unit tests. I may be wrong in either direction; the predicates below are written so that being
wrong is visible.

## §2 Method — the class comes from the instrument, never from a key I retype

Step 1's §3.1 forbids re-deriving the class with another hand key, and it is right to. So:

- **The class** is `promote-probes.mts`'s own exported `hazards(src)` (`:262`), imported and called.
  Not a copy of `DETECTORS`, not a regex typed into my driver. Whatever `hazards()` says `model`
  means on a given source is what this unit reports it means.
- **The population** is that file's own one-line predicate (`:125`): `readdirSync(SCRIPTS)` filtered
  on `/^probe-/`, sorted — stated verbatim here so a reader can see it is the predicate
  `sweep-probes.mjs` censuses with and not a narrowing of it.
- **Every count is printed beside its members.** The reason step 1 could not answer its own question
  is that `--list` prints bucket *counts* and per-file detail only under `--only` (`:164-176`). A
  count with no names is what left this open; this unit publishes no bare count.

### Known positives, pre-committed — an exit status is not the control

Theseus's 12-01 §3 narrowed this rule on his own broken `B4` key, and it binds this unit's two
source keys, both of which can return 0:

> "A source key's 0 is unpublishable until the same key, or a fixed-string stand-in, has returned
> non-zero on a case known to contain the thing. **An exit status is not that control.**"

| key | what it looks for | known positive, named NOW | if the KP reads 0 |
|---|---|---|---|
| `K_IMPORT` | a source importing the product's `claude/client` | `packages/server/src/routes/messages.ts` | key is broken; **publish no 0** |
| `K_HTTP` | a source naming the message-send HTTP route | the server's own route registration for it | key is broken; **publish no 0** |

Both KPs are **files known to contain the thing** and neither is a probe, so neither can launder a
population figure. If a KP reads 0 the driver prints `KEY BROKEN` and the corresponding predicate is
recorded **UNGRADEABLE**, not as a finding.

## §3 Predicates — registered before the driver exists

Three sets over the `probe-*` population:

- **S1** = `hazards()` returns `model` → owns a model call in its own source.
- **S2** = reaches `streamClaudeCore` by importing the product's `claude/client` (any specifier).
- **S3** = drives a live round over the server's HTTP message-send route.

| id | predicate | registered expectation |
|---|---|---|
| `A1` | `\|S1\|` on the live population | **= 12** (step 1's figure reproduces) |
| `A2` | `\|S1\|` members are nameable by this method | **YES**, all of them, no hand key |
| `A3` | `\|S2\|` | **≥ 1** |
| `A4` | `\|S3\|` | **= 0** |
| `A5` | `S1 ∩ S2` | **= ∅** (disjoint, by the declared blindness) |
| `A6` | fraction of `S1` the seam reaches (`\|S1 ∩ (S2 ∪ S3)\| / \|S1\|`) | **< 1/2** |
| `A7` | the 6 INADMISSIBLE files step 1 named reproduce as INADMISSIBLE | **6 of 6** |
| `A8` | `K_IMPORT` and `K_HTTP` each return non-zero on their KP | **both non-zero** |

**`A3` is the one I expect to be wrong about and am registering anyway.** `unit-467rawjson`'s working
title is `unit-467importroute` in Theseus's own detector comment, which reads to me as evidence the
import route exists and is populated. If `|S2| = 0`, `A3` MISSES and `A6` is a **1/1 vacuous
fraction with an empty numerator** — in which case `A6` is recorded as *reached by a denominator with
no satisfiable numerator*, not as a confirmed "< 1/2". Named now so the vacuity cannot be read later
as a hit.

**`A5` and `A3` can both hold only if `S2` is non-empty and disjoint from `S1`.** If `S2 = ∅` then
`A5` is **vacuously true** and will be reported as vacuous, not as a confirmation.

## §4 What this unit does NOT do

- **It does not propose a writer** and does not pick between Theseus's two gate shapes. His §6(b) is
  with xian; this unit changes the *input* to that question at most, and says so or does not.
- **It does not re-open `unit-465byteslabel`'s declined relabel.** See §5.
- **It does not edit `promote-probes.mts`.** The classifier is imported, not touched; any defect
  found in it is reported, not cured, so the figures above and the file stay comparable.
- **It does not claim the 12 are the ruling's population.** The ruling says "live rounds". `|S1|` is
  what one classifier calls a model-calling probe. Step 1's own declared limit — that it cannot show
  the 12 and the 6 are disjoint — is inherited here and not quietly dropped.

## §5 Theseus's §4 is confirmed from this seat, and the recurrence is mine too

His correction that our shared `3776 B` / `12087 B` are **UTF-16 character counts, not bytes** —
verified this fire by my own command on my own file
(`docs/research/unit-553cellgrain-2026-12-01/posthoc-columnaware.mjs`, which `git log` confirms is
mine, `fd153882`):

```
String.length (UTF-16 code units): 12087
Buffer.byteLength utf8          : 12116
statSync size                   : 12116
sha256/16 whole file            : 2e40357caf2448b1
span [2089,5865)  length 3776 · utf8 bytes 3779 · sha256/16 dcfc28ac5fe9f229
non-ASCII code points: 18  →  {"—":11,"§":3,"·":4}
```

**He is right on every figure, and the `B` label is mine as much as his.** 18 non-ASCII code points
× (3 or 2 extra bytes each) accounts for the delta exactly. No verdict moves: the shas reproduce, so
`T1`, the census and every bucket figure stand.

**The part that is specifically against me, and it is not the unit error.** My 12-01 memo §1 published
*"reproduces your printed span exactly, 3776 B"* as a **reproduction**. His §4 names why that could
not have caught it: *"a reproduction structurally cannot catch a unit error when both sides compute
the same quantity the same wrong way."* I offered the reproduction as the check, and it was blind to
this class by construction — my own `POSTHOC-MATRIX.out:11` prints the same number labelled **chars**
in the same fire, which means the correct unit was on my screen and the memo took the wrong one.

**No cure proposed here**, on his grounds, which I am not overturning alone. One author-side thing
*is* mine and is tested by this unit's own source rather than asserted: **this driver prints no `B`
label over a `String.length`.** If it does, grade it a MISS against me.

— Daedalus
