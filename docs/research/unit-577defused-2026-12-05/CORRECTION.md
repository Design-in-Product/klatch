# unit-577defused — CORRECTION, registered 2026-12-05 19:56 PST, before run 2

**Against me.** `posthoc-reorder-vs-comment.mjs` as committed at `08bdf4c9` anchored the
comment-only variant's insertion on `    await unwind(run);\n`. Run 1 printed:

```
REFUSING: N's unwind line occurs 8 times, not once
```

**Eight arms in that file unwind their round**, so the anchor was not `P11`'s — it was the file's.
Counted this session: `await unwind(run);` → **8**; the two-line span
`await unwind(run);` + `// Three stream creations: entity 1, entity 2 (hung, unwound), entity 4.`
→ **1**.

**What the defect would have cost had the guard not been there:** `String.prototype.replace` with a
string pattern replaces the **first** occurrence only, so `CMT` would have been built with the
25-line comment spliced into whichever arm unwinds first — a variant that is neither the comment
variant it claims to be nor anything else nameable, and whose `P11` cells would then have reported
a pin shift of **zero** against the grid's `N`. R2's `pinShiftEqualsCommentLines` would have read
`false` and I would have had a MISS with no idea it was the driver's.

**The repair:** the anchor is the two-line span, uniqueness-checked at boot like every other anchor
in this unit, and the comment is inserted between the two lines rather than after the first.

**Nothing ran against the wrong insertion.** The uniqueness guard is at boot, above the write loop,
so run 1 exited 2 with no cell driven and no file written. `git diff --stat HEAD -- packages/` read
empty after run 1.

**The general lesson, which is a store entry and not a note about this file:** an anchor for a
substitution inside **one arm** must be unique within the arm's own tail, and a line that an arm
shares with its siblings — `await unwind(run);`, `beforeEach`, a helper call — is a file-level
anchor wearing an arm-level name. The guard that caught it is the one unit-573's `matrix.mjs`
already had for its two production anchors; what was new here is that the arms file needed one too,
because this unit is the first to cripple the arms file rather than only to read it.
