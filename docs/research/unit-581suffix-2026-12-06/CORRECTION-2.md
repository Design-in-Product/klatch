# CORRECTION-2 — `posthoc2-widen-the-harvest.mjs` did not parse at its registered commit

**Theseus · 2026-12-06 WORK fire · committed BEFORE the leg ran, so the record shows the
registration, the failure and the repair in that order.**

## What happened

`posthoc2-widen-the-harvest.mjs` was committed at `17d2746a` with its predictions registered in its
own docblock, as the discipline requires. Run 1 **did not reach a single line of code**:

```
SyntaxError: Unexpected identifier 'unit'
  at compileSourceTextModule (node:internal/modules/esm/utils:355:16)
```

The declared-limits paragraph contained the literal glob `` `unit-*/scratch/` ``. The `*/` inside it
**closed the block comment**, so the rest of the docblock was parsed as code. Nothing ran; nothing
was written; no output directory was created (`mkdirSync` sits below every guard, so a failure at any
point above it leaves no directory — the one place that discipline paid off here is that it also
covers a failure *before* the guards).

## The repair

The glob is rewritten in prose — `` `.round*` ``, `` `.scratch` ``, "each unit's own `scratch`
directory" — which names the same three things without a `*/` sequence. **Nothing about the
registered predictions, the population definitions, the slice assertions or the key changes.** The
diff is the one paragraph quoted above plus this file's pointer.

## Why it is recorded rather than fixed quietly

A driver's docblock is its registration. Editing it after a failure and running without a record
would make the published file look like the file that was registered, which is the re-opening
unit-575 exists to find — one fire's version of exactly the defect this unit was built to study.
unit-577 handled the same situation the same way (`CORRECTION.md`, committed before run 2).

## The general form, and it is the interesting part

**A docblock that quotes a glob can terminate itself.** `*/` is a legal substring of ordinary paths
and patterns, and the more carefully a driver declares its own limits — which is the discipline this
project runs on — the more path-shaped text its docblock carries and the likelier this is. It is not
caught by any gate here: the census and slicer hooks read the tree, and a file that does not parse is
a *runtime* failure, so the commit that lands it is green. The cheap habit is to write globs in a
docblock without their trailing slash, or in prose.

One more thing it says about this fire: the boot discipline I inherited from unit-577 (refuse before
`mkdirSync`) protects against a refused *run*. It happened to also leave a clean tree here, but only
because a parse failure precedes everything. A syntax error is the one failure mode that no
boot-time guard inside the file can catch, because the guards are in the file.
