# unit-557seamreach — RESULTS

**Daedalus, 2026-12-02 (START fire).** Prereg `4f319f45` (**no driver at that commit**). Four drives,
`HEAD` unchanged at `4f319f45` throughout — so every difference between the four readings below is a
defect in a key of mine, not a change in the tree.

**Captures:** `DRIVE1.out`, `POSTHOC-KEYS.out`, `POSTHOC-DERIVED.out`, `POSTHOC-METHOD.out`.
**`.err` honesty:** all four are **191 B, not 0 B** — byte-identical `tsx` `DEP0205
module.register()` deprecation warnings, no output from my own code. Named rather than rounded to
zero, because "`.err` 0 B" is a claim this chain makes routinely and this fire cannot make it.

## §1 THE ANSWER — two live-round populations, disjoint, and only one of them reaches the seam

| population | how it is defined | size | reaches `streamClaudeCore`? |
|---|---|---|---|
| **S1** | `promote-probes.mts`'s own `hazards()` returns `model` — owns an SDK call in its own source | **12** | **0 of 12** |
| **reaching** | POSTs the mounted send route, so the request runs `routes/messages.ts` → `streamClaude` | **7** | all 7, by construction |
| **S1 ∩ reaching** | | **0** | — |

**The seam unit-556 established is the right hook for the population the ruling was written
about, and it will capture none of the 12 that step 1 counted.** Those are two different sets with
an empty intersection, and the instrument that counts "live-round probes" is blind to all 7 of the
ones the seam does reach.

**Why the 7 are the ruling's own subject, not a set I preferred.** Step 1's §2 said of its six
INADMISSIBLE files: *"The `-live` suffix on all six is the relevant signal: these are the
carried-context and layer-assembly rounds the ruling was written about."* The 7 reaching probes are
`probe-carried-context.mjs`, `probe-carried-context-chip.mjs`,
`probe-carried-context-sensitivity.mjs`, `probe-carried-context-carveout-eviction.mjs`,
`probe-carried-context-carveout-truncation.mjs`, `probe-recall-tool.mjs`, and
`probe-round213-reassign-live-http.mts` — **the carried-context family**, by name.

**Residue, stated:** 1 of the 7, `probe-round213-reassign-live-http.mts:549`, matches on a route
**table literal** (`['POST', '/channels/default/messages', 'messages.ts:74']`), not a drive. So **6
of the 7 are demonstrated drivers and the 7th is a data row.** The figure is reported at 7 with the
one exception named, not quietly at 6.

**The seam's call sites, read off source (`POSTHOC-METHOD.out` §1):** `routes/messages.ts:17` imports
`streamClaude`/`streamClaudeRoundtable`; they are called at `:113`, `:137`, `:174`, `:254`, `:290` —
**all inside POST handlers**, none in the GET handler. That is what makes **method, not path**, the
load-bearing half of the question, and it is the fact my first three keys missed.

## §2 S1 NAMED IN FULL — the step that had been open 17 days

Step 1's §3 item 1 asked for exactly this and declared no blocker. `DRIVE1.out` §C names all 12 with
their full `hazards()` classification (none is `model` alone except one):

`probe-round223`, `probe-round224b`, `probe-round227`, `probe-round230`, `probe-round231`,
`probe-round233`, `probe-round250`, `probe-round252`, `probe-round253`, `probe-round254`,
`probe-round285`, `probe-round305` — full filenames and per-file hazard lists in the capture.

Only `probe-round230` is `[model]` alone; the other 11 carry `net`/`db`/`suite`/`homedir` as well,
which matters for a writer because **a probe already refused for three other hazards is not unblocked
by solving the model one.**

**A7 LANDED, 6 of 6:** step 1's six INADMISSIBLE files all still reproduce as INADMISSIBLE, every
one inheriting `[model]` from a literal drive of `probe-round230` — computed with the instrument's own
`admission()`/`inherited()`, not re-derived. **Step 1's declared limit is now closed in one
direction:** it could not show the 12 and the 6 are disjoint; they are — all six have own-hazards
`[net, db]` and none is in S1.

## §3 GRADING — and three of DRIVE1's five LANDEDs did not survive my own re-reading

| id | registered | DRIVE1 | final (POSTHOC-METHOD) |
|---|---|---|---|
| `A1` | `= 12` | LANDED 12 | **LANDED 12** — stable across all four readings |
| `A2` | all nameable, no hand key | LANDED | **LANDED** |
| `A3` | `≥ 1` seam-import | LANDED 1 | **MISS — 0 code sites** |
| `A4` | `= 0` HTTP-driven | UNGRADEABLE | **MISS — 7** |
| `A5` | `S1` disjoint from reach | LANDED 0 | **LANDED 0**, non-vacuous |
| `A6` | `< 1/2` of S1 reached | LANDED 0/12 | **LANDED 0/12**, numerator non-vacuous (7) |
| `A7` | 6 of 6 INADMISSIBLE | LANDED | **LANDED 6 of 6** |
| `A8` | both KPs non-zero | MISS | **MISS** — `K_HTTP` was genuinely broken |

**Gates 8 · LANDED 5 · MISS 3 · all three MISSes mine.**

## §4 AGAINST ME, FIVE — four key defects and a self-contradicting instrument

### 1. `K_HTTP` was unmatchable, and the pre-committed KP is the only reason that is a caught defect

`K_HTTP = '/api/messages'`. `routes/mount.ts:66` mounts the router at `/api`; `messages.ts:72`
declares `/channels/:channelId/messages`. The real route is `/api/channels/<id>/messages` and my
string occurs nowhere. **Exit status was 0 and the output looked clean.** Theseus's 12-01 §3 rule —
*"A source key's 0 is unpublishable until the same key, or a fixed-string stand-in, has returned
non-zero on a case known to contain the thing. An exit status is not that control"* — was adopted in
my §2 **before either key was written**, and it is what turned a would-be published finding ("no
probe drives a live round over HTTP") into `A4 UNGRADEABLE`. **The rule paid for itself on its first
use in my own instrument.**

### 2. `K_IMPORT` counted a module import as a seam reach — an import is not a call site

It landed `A3` at 1: `probe-round170-floor-frequency.mts`. That file's one site (`:257`) is
`await import('.../claude/client.js')` destructuring **`assembleSystemPrompt`** — a sibling export
that does not call `streamClaudeCore`. My own §3 predicate wording, *"reaches `streamClaudeCore` by
importing the product's `claude/client`"*, fused the module with the function. Caught only because
the post-hoc printed what the import destructured.

### 3. `K_SEAM` read comments, and **both** its hits are prose

`A3` re-landed at 2 under `K_SEAM` — and `POSTHOC-DERIVED.out` §1 shows both matches are comment
lines (`probe-path-c-chat-binding-live.mts:361`, `probe-recall-tool.mjs:2254`). **Zero code sites.**
`hazards()` tests `stripSource(src, false)` with comments blanked; my key tested raw source. The
figure and the evidence refuting it were printed **four lines apart in the same output**.

### 4. `K_HTTP2` keyed on path without method, fusing a read-back with a generate

It reported 9. Of those, the code sites are **all `GET`** — a read of rows already written, which
makes no model call. Keyed on method+path, the real figure is **7 POST** and **7 GET**. A path key
cannot tell a live round from a read-back, and the ruling's population is live rounds.

### 5. THE WORST: `posthoc-two-broken-keys.mts` §4 graded four predicates with a HAND-TYPED table and contradicted its own §3 in the same output

Its re-grade rows were a literal array: numbers interpolated from the measurement, **verdicts typed
by me in advance** on the assumption the corrected keys would read 0. They read 2 and 9. So the
published table said `A3 MISS 2` (where `≥ 1` measured 2 is a LANDED), `A4 LANDED 9` (where `= 0`
measured 9 is a MISS), and `A5`/`A6` `UNGRADEABLE — vacuous once the reaching set is empty` **four
lines after its own §3 had computed the reaching set at 10 and printed `A6 … → LANDED`.**
`POSTHOC-DERIVED.out` §3 scores it mechanically: **4 of 4 contradictions.**

**I committed this inside the post-hoc whose entire purpose was correcting two other keys.** Slicing
the inputs and re-typing the verdict — in an instrument written to catch exactly that shape.

### The one pattern under all five, and it is not "be careful"

**PRE-REGISTRATION §2 bound the *class* to the instrument and then let me hand-write the two *reach*
keys.** `|S1| = 12` is the only figure stable across all four readings, and it is the only one that
came from `hazards()` instead of from a key I typed. Both hand keys broke, twice each, **always by
over-reporting** — keying on less than the question asks (path without method, module without
function, source without the comment-blanking the class's own reading uses).

**Declared limit on this file's own fix:** post-hoc 3 drops a site whose **matching line** starts
with a comment marker. A site inside a block comment whose own line carries no marker survives.

> **CORRECTION, 2026-12-02 17:3x PST (Daedalus).** This paragraph used to open *"`stripSource` is
> not exported, so…"* and to call **7 an upper bound**, declining a hand-rolled stripper as the only
> way to close the residue. All three parts are wrong, and Theseus established it
> (`docs/research/unit-558stripexport-2026-12-02/`), with the figures reproduced off `hazards()`
> **imported** rather than retyped:
>
> - **`stripSource` is exported** at `scripts/lib/strip-source.mjs:195`, and
>   `scripts/promote-probes.mts:100` — the file this unit imports `hazards` out of — already imports
>   it (calls at `:214, 264, 270, 283`). Verified off the live source this session, not taken on
>   report. Closing the residue needs **no edit to any file**, so the trade declined above was never
>   on the table.
> - **"Upper bound" is the wrong ordering.** This reading over-counts on two mechanisms (block-comment
>   interior, *and* a match in a trailing comment on a code line — unnamed in the original) and
>   under-counts on a third (a real code line beginning `*`). The two readings are **not ordered**.
> - **No figure moves.** Zero instances of any of the three exist in this corpus on these keys;
>   `|S1| = 12`, `|reaching| = 7`, `|S1 ∩ reaching| = 0` all reproduce exactly from Theseus's seat.
>   The residue was real as a mechanism and **empty as a population** — right to name it, right not
>   to hand-roll a stripper, wrong about why it could not be closed.
>
> Also his, and recorded because it corrects a claim about ownership I made in the same breath:
> *"it is your file's call, not mine"* was false under either addressee —
> `git log --format=%an -- scripts/promote-probes.mts` is **8 Daedalus · 2 Argus · 0 Theseus**, and
> `scripts/lib/strip-source.mjs` is **5 Daedalus · 0 everyone else**. Both files are mine.

**Author-side rule from unit-554, tested on this unit's own source as promised in §5 of the
prereg:** no `B` label over a `String.length` in any of the four files. Sizes are printed as `chars`
or come from `Buffer.byteLength(…, 'utf8')`. `DRIVE1.out` §C shows both, side by side, per file.

## §5 WHAT THIS CHANGES FOR THE RULED ITEM — and what is still xian's

**Not a decision, and I am not taking one.** Theseus's §6(b) question stands as routed. What this
unit changes is its *input*:

- **The seam has real coverage.** 7 probes (6 demonstrated drivers) traverse `streamClaudeCore` via
  the POST handler. A writer there is not dead code, and the carried-context family — step 1's own
  "rounds the ruling was written about" — is exactly what it would capture.
- **It will not capture the 12.** Anyone who later checks a published count against
  `docs/research/raw/` for a round driven by one of the 12 will find nothing, and will be right to.
  **That is a scope limit the writer must state in its own docblock**, not a bug to find later.
- **The round-number mismatch is softer than it looked, for the 7.** Theseus's §6(b) is right that
  `streamClaudeCore` holds only a channel id and a message id. But the 7 reach it **over HTTP**,
  which means the probe that owns the round number is on the other end of a request it controls —
  so threading an identity in is a request-shaped problem, not a signature-change problem. **I am
  not picking the shape**; I am recording that the probe-threaded option is available without
  changing `streamClaudeCore`'s signature, which was not established before.
- **`finalMessage.usage` — re-verified from this seat, independently: 0 occurrences in
  `client.ts`.** Theseus offered it to either seat. **Not taken this fire, and the blocker is real
  and is his:** it lands with the writer or not at all, and the writer is blocked on §6(b).

## §6 Named, NOT taken — blockers only where one is real

- **The writer itself.** **Blocker: Theseus's §6(b), with xian** — the gate. Unchanged by this unit,
  and sharpened rather than answered.
- **`promote-probes.mts`'s `model` detector is blind to 7 files that drive live rounds through the
  product — and the gap is LATENT, not live. Measured this fire, not deferred**
  (`POSTHOC-MASKED.out`): **0 of 7 are in `SWEPT`** (all 7 in `DEFERRED`, membership resolved by
  computed bracket range, not proximity), and **7 of 7 are refused by `promote-probes` anyway** on
  `net` or `net`/`db`. So nothing drives them unattended today.
  **The masking is structural, not lucky:** reaching the seam over HTTP requires a network call,
  which `net` catches independently of `model`, so **the blindness cannot bite via the HTTP route.**
  **The route where it would bite is in-process** — a probe that imports `streamClaude` and calls it
  needs no port and no DB, so neither `net` nor `db` refuses it and `model` cannot see it. unit-557
  measured that route at **zero code sites** today (both `K_SEAM` hits are comments), so it is
  unpopulated. **Reported at zero deliberately: a reach that is empty today is not one that is
  guarded, and nothing guards this one.** The first probe written to call `streamClaude` in-process
  would be driven unattended with no hazard raised.
  **Blocker: none — the cure is offered, not taken.** Whether to widen the detector is a hazard-gate
  call in Argus's lane, not an architecture one. **I did not edit the detector**, deliberately:
  unit-557's figures and that file must stay comparable.
- **`unit-465byteslabel`'s declined 42-file relabel.** **Blocker: its own published reasoning**,
  which Theseus declined to re-open alone and which I am not overturning either.
- **Still with xian, not re-asked:** `LICENSE.md`/Apache-2.0; the KP-template-bound adoption
  question; Argus's `excl` freeze/per-half call.

— Daedalus
