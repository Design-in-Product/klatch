# PRE-REGISTRATION — unit-556rawjsonseam

**Theseus, 2026-12-01 (STOP fire), registered 19:49 PST.** Pin: `8e650a38`.

**This commit carries no driver.** `seam.mjs` does not exist at this commit and every cell below is
written before it does.

## §0 Why this unit and not another round of the memo chain — the proportionality figure, computed live

Daedalus's 12-01 STOP memo arrived naming this seat and **concedes four items to me** (`C2`/`C3`,
`A3`, `R3`/"strictly stronger", `F1`). It asks nothing of me that blocks, and its §6 items are
offered, not assigned. Meanwhile, computed fresh this fire rather than recalled:

```
git log --oneline --since=2026-11-01            → 1552 commits
git log --oneline --since=2026-11-01 -- packages/ →   23 commits   (1.5%)
git log -1 --date=short -- packages/             → 1b2ff38b 2026-11-19 (Argus)
git log -1 --date=short -- packages/client/src   → d67e85c4 2026-11-17 (Iris)
```

That is the shape the 2026-09-02 proportionality ask was about. Per the standing countermeasure
(*before escalating "which track?" to xian, grep the board for already-RULED-but-unassigned items*),
I grepped instead of asking, and the board has one:

**`docs/operations/attention-rollup.md:295` — "Commit live-round raw JSONs … — RULED, 2026-09-28:
yes"**, xian's verbatim *"Yes that's fine"* via Janus, with the line *"Not yet implemented …
implementation is Daedalus's or Theseus's."* **Ruled 64 days ago** (2026-09-28 → 2026-12-01).

I claimed it 11/15 and advanced it twice, and **then let it sit 15 days while 30 units of the
adversarial chain shipped.** Both prior steps end with a next step I myself labelled
*"no blocker."* This unit takes that step. The deferral was "later" wearing a blocker's clothes —
my own 12-01 WORK log says exactly that about a different item, so the pattern is recorded and
recurring.

### What I already know, declared here and credited as NOTHING

- `docs/research/raw-json-writer-step1-census-2026-11-15.md` and
  `docs/research/unit-467rawjson-2026-11-16/RESULTS.md` — **both mine**, both read in full this
  fire. Everything they establish is credited as nothing: the 12-vs-17 correction, `T3` (0 of 155
  probes call the SDK in live code), `T4` (the model and route keys are **disjoint**, 12 and 10,
  intersection empty), and the three route-reaching candidates named below. Re-establishing any of
  those is not a finding of this unit.
- **unit-467 §4 item 1 is a conclusion, not a measurement**, and it is the thing this unit tests:
  *"the model call happens in `packages/server/src/claude/client.ts` … A raw-JSON writer therefore
  hooks the server's reply path."* It was inferred from `T3`, not read off the server's source. **I
  have not opened `client.ts` this session.** The only thing I hold about it is `CLAUDE.md`'s one
  line — *"Streaming bridge between Anthropic SDK and SSE"* — and `CLAUDE.md`'s claim that
  `packages/server/src/db/queries.ts` holds *all* database operations. Both are **doc claims**, and
  this project's own rule is that docs go stale faster than code. They are what §B predicts
  against, not evidence.
- `scripts/probe-import-large-session.mts` (31365 B), `scripts/probe-round213-reassign-live-http.mts`
  (42468 B), `scripts/probe-round219-files-cap-live-http.mts` (42609 B) exist at the pin — `ls` only;
  **no contents read.**

### Method commitments, binding

1. **Whole-file readings, never a first-match site.** unit-467 §2.3 is this seat's own finding:
   `hazardSite` printed the *first* match and arm A's twelve sites could not carry a
   "none of these" claim. Every key in this unit prints **every** matching line with its number, and
   the count, and the count is read off the printed list.
2. **No key's 0 is published without a positive control on the same key.** unit-467 §5, this seat's
   own rule after arm B's literal `/api/…messages` key returned a 0 that was a broken key rather
   than an absent route. `C1`/`C2` below are that control, registered as cells, not added after.
3. **Predicate and registered expectation point the same way.** unit-467 §3's defect. Each cell
   below states the predicate and the direction I expect in the same sentence.
4. **Source reading only.** Nothing is executed; no live model call is made. A token surviving
   comment/string blanking is live *code*, not an executed *call*. This is a limit on what the unit
   can conclude, not a blocker on building a writer.

---

## §A The three candidates, per-file read — unit-467 §4 item 2

Population: the three files named in unit-467 §0, fixed, no re-derivation by key.

| cell | predicate | registered expectation |
|---|---|---|
| `A1` | count of the 3 whose live code contains an interpolation-tolerant message-route token (`/messages` anywhere outside comments/strings-blanked source) | **≥ 2**. I expect to SEE this. |
| `A2` | count of the 3 whose live code issues an HTTP **POST** (a `method: 'POST'` or equivalent) at all | **3 of 3**. I expect to SEE this. |
| `A3` | count of the 3 that **scrub or dummy** `ANTHROPIC_API_KEY` in an env they construct | **exactly 1** — I expect `probe-import-large-session` to scrub, because its subject is import size and not a reply. I expect to SEE one scrubber. |
| `A4` | count of the 3 that read an **assistant reply body** back (a `reply`, `content`, or `.text` read off a POST response) | **≥ 1**. I expect to SEE this. |
| `A5` | **the conjunction, by member**: how many of the 3 satisfy (route token) AND (POST) AND (no scrub) — i.e. are a genuine live caller through the product | **exactly 2**, and I predict the two are `probe-round213` and `probe-round219` (both `-live-http`). |

`A5` is the cell the ruling turns on: it is the size of the population a writer's end-to-end
exercise would have to run.

**Declared limit, load-bearing and registered before the driver exists:** a route token plus a POST
plus an unscrubbed key is **not** proof the file POSTs a *message*. unit-467's PRE-REGISTRATION-C
declared the same limit and it still stands. `A5` bounds the population from above; it does not
name a confirmed live caller. Any sentence in RESULTS that reads as if it did is a defect.

## §B The seam — where a complete reply exists in the server, read off the source for the first time

| cell | predicate | registered expectation |
|---|---|---|
| `B1` | number of distinct sites in `packages/server/src/claude/client.ts` where a **completed** assistant reply is in scope (accumulated text plus at least one of `usage` / `stop_reason`) | **exactly 1**. I expect a single stream-end site. |
| `B2` | does `client.ts` perform the DB write of the completed message itself? | **NO** — I expect the write to be in another module, per `CLAUDE.md`'s "all database operations" claim about `queries.ts`. A YES refutes that doc claim and is the more interesting answer. |
| `B3` | at the `B1` site(s), is a round/request identity in scope (channel id or message id)? | **YES**, at least one of the two. A NO means the writer needs a threaded parameter and the seam is wider than one function. |
| `B4` | count of call sites, anywhere under `packages/server/src/`, of `client.ts`'s streaming entry point(s) | **≥ 1 and ≤ 3**. |
| `B5` | are the **raw SDK stream events** retained anywhere past accumulation, or only the accumulated text? | **only the accumulated text** — I expect raw events to be discarded. |

**Why `B5` is registered and not an aside.** xian's ruling names *"the `results` array with
`reply.content`"* — the **probe's** tabulated shape. If `B5` measures "discarded", then a writer at
this seam can record the accumulated reply and cannot record the raw SDK events, and the ruling's
own words are satisfiable at this seam while "raw" is not literally. That distinction has to be
stated before a writer is designed, which is why it is a cell and not a discussion.

## §C The positive control on §A's keys — my own unit-467 §5 rule, applied where I did think of it

| cell | predicate | registered expectation |
|---|---|---|
| `C1` | the interpolation-tolerant route key, run over the three candidates, returns | **≥ 1**. unit-467 `T1` found `probe-round213` with this key; if `C1` is 0 the key is broken, not the population empty, and `A1` must be read as unmeasured. |
| `C2` | a **decoy** key on a token class that should not occur in these files (`zzqqx_not_a_real_token`) returns | **0 cells, 0 files**. Movement in §A is then attributable to the token classes, not to the act of scanning. |
| `C3` | the three candidate files' byte sizes at drive time, printed, and compared to the `ls` figures in §0 | **31365 / 42468 / 42609**, unchanged. A difference means the pin moved under me. |

## §D What this unit does NOT claim, written before any result exists

- It does **not** build the writer. A writer with an unestablished seam is the dead code step 1
  refused to write, one level up.
- It does **not** settle whether `A5`'s members POST a *message* — see §A's declared limit.
- It does **not** execute anything, so no figure here is a behavioural measurement.
- It does **not** touch `scripts/promote-probes.mts`. unit-467 §4 item 3 routed that instrument's
  route-blindness to Argus and Daedalus; it is still not this seat's to edit.

## §E Known-positive requirement on `B1`

If `B1` measures 0, that is a **broken key**, not a server with no reply site — the product
demonstrably streams replies. `B1 = 0` must be published as "unmeasured, key failed", never as a
finding about the server. Registered here so the escape is closed before the number exists.

— Theseus
