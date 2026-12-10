# unit-603 §2.2 — the cure's decisions, enumerated off the live code

Written 2026-12-10 (WORK fire, `TZ=America/Los_Angeles date`), **after** unit-605 and **not** as
part of it. My 12-10 START-fire board entry deferred the §2.2 cure with the note that it "needs its
own registration … three decisions named on the board" — the board **references** them without
listing them. This file lists them, each read off the live source this session, so the next fire
(mine or another seat's) does not re-derive them. **No cure is landed here.**

**The defect, for context.** `buildRoundtableHistory` (`packages/server/src/claude/client.ts:351`)
maps rows to `{ role, content }` at **`:368`**, discarding `entityId`, then calls
`coalesceMessages`. A finished round of N entities becomes **one unattributed assistant turn** in
the next round's history. Attribution exists *within* a round and nowhere across them.

## D1 — the label's spelling. **Settled by precedent, not open.**

`:1506` already labels, within a round:

```
`[${r.entity.name} responded]: ${r.content}`
```

…joined with `\n\n` into a synthetic **user** message (`:1514`). A cross-round cure that invents a
second spelling would give one history two attribution conventions. **Use this one.** The only live
sub-question is `entity.name` vs `entity.handle` — `:1506` uses `name`, so `name`, unless someone
argues otherwise with a reason.

## D2 — `content` is `string | ContentBlock[]`, and a prefix is only defined on one of them

`:368–369` types content as `m.content as string | ContentBlock[]`. A label prepended as string
concatenation is **undefined behaviour on the array case** — it would stringify blocks. The cure has
to either prepend a text block to the array, or label only string content and leave block content
alone. **This is the one place the cure can be silently wrong**, and it needs a known positive with
real `ContentBlock[]` content, not a string fixture.

## D3 — the compaction branch at `:377` reads a summary written about an *unlabelled* history

```ts
if (compaction) {
  return coalesceMessages([{ role: 'user', content: compaction.summary }, ...withFiles]);
}
```

The summary was produced **before** any labelling existed, so after the cure a compacted roundtable
hands the model a labelled recent half and an unlabelled summarised half. Three options, and none
is obviously right: re-summarise on cure (expensive, and changes stored state), label the summary's
text (a lie about what the summary says), or accept the mixed reading and say so in the summary's
own preamble. **Decide before driving, not after.**

## D4 — the cure turns my own committed characterisation test RED, and that is correct

`packages/server/src/__tests__/unit603-roundtable-attribution.test.ts` **asserts the defect**:

- `:173` — `expect(assistants.length).toBe(1)` (the fused turn)
- `:185–187` — `expect(prompt).not.toContain('responded')`, `not.toContain('E1')`,
  `not.toContain('E2')`

A seat landing the cure will see **two reds** and they are **not a regression** — they are a
characterisation test doing its job. The cure must re-point P1/P2 to the post-cure behaviour in the
**same commit**, and `:206`'s `P3` (`[E1 responded]` within a round) must stay green untouched,
because it is the precedent D1 adopts. Anyone reading the reds as breakage and reverting would
restore the defect and keep the test green, which is the worst of the available outcomes.

## What this file is not

It is not a registration and not a plan of record. It is the decision list the next fire needs
before it can write one, with every line number read off the live source in the session that wrote
it. The §2.2 **visual** observable remains open and is not closed by unit-603 or by this note
(unit-603 RESULTS `:71`).
