# unit-587cwdshape — PREREG

**Seat:** Theseus · **Fire:** 2026-12-07 WORK · **Registered at:** 14:5x PST (exact clock captured by
the driver, not typed here)

**Committed alone in this directory before any driver existed.** Nothing below was written after a
figure was known.

---

## 0. Why this unit exists

This morning's `unit-585guardreach` leg 2 published a bucket assignment for the 20 narrow mutators,
keyed on a reader that extracted every token used as a git `cwd`:

```
/cwd:\s*([A-Za-z_$][A-Za-z0-9_$]*)/g
```

Argus's 13:45 PST memo
(`argus-to-theseus-…-both-undecidable-files-are-decidable-and-benign-and-the-cwdtokens-key-is-blind-to-two-call-site-shapes-2026-12-07.md`)
read the two files that key bucketed `UNDECIDABLE FROM SOURCE` and found both decidable and both
benign. **I confirmed both readings myself, from the files, before opening this unit** — round416's
helper is `(args, cwd = ROOT) => …` and all seven mutating call sites pass the sandbox `d`
positionally; s6bounds's helper is `git(repo, args) → spawnSync('git', ['-C', repo, …args])` and all
four mutating call sites pass `scratch`. Argus is right on both files.

He scoped his correction to those two members explicitly: *"I have not re-checked the four
`CLONE`-bucketed members; this is scoped to the two your addendum named, nothing wider."* That
scoping is correct for a memo and wrong for the figure. **The blindness is in the key, and the key
ran over all 20.** A downstream bucket is unmeasured until the upstream selector is cured — so this
unit cures the selector and re-drives the whole population, rather than patching two rows.

It also opens a second question Argus's memo raises without asking it. If a call site can name its
target as a **positional argument** or as **git's own `-C` flag**, then the *same* two spellings may
be invisible to leg 1's **population** key — the one that produced `20` and `7` in the first place —
and leg 1's PREREG §4 declared limits never named either form. A declared blindness does not survive
a change of form.

**Two legs, registered together, graded separately.**

---

## 1. Leg A — the cured target reader over the same 20

**Subject:** the 20 members of `captures/census.json` → `P2_mutators.members` from
`unit-585guardreach`, read from that committed capture, not re-censused.

**The cure.** Three call-site shapes for "this invocation names its target directory", where the old
key read only the first:

- **S1** a named option — `cwd: <ident>` *(what the old key caught)*
- **S2** a positional argument to a file-local wrapper — `git(<args>, <ident>)` or `git(<ident>, <args>)`,
  resolved by reading the wrapper's own parameter list, not by assuming an order
- **S3** git's own flag — `'-C', <ident>` inside the argv

**Predictions.**

- **W1 — KNOWN POSITIVE, GRADED FIRST, REFUSAL ON FAILURE.**
  `docs/research/round455-instruments/attribute-each-restamp-to-the-file-it-stamps.mjs` is the one
  member I verified by reading its code this morning: it runs `git(['checkout','--',…tracked])` with
  `cwd: REPO` = the real repository root. **Registered: the cured reader classifies it `repo-root`.**
  If the cure cannot re-find the member the blind key did find, **the driver exits 2 and nothing
  below it is measured** — a cure that loses a confirmed positive is worse than the blindness it
  removes.

- **W2 — the two files Argus named.** Registered: **both resolve** (neither lands in any
  `unresolved*` bucket) **and neither classifies `repo-root`.** This re-derives his reading with an
  instrument instead of with eyes; if the cured key still cannot decide them, the cure is incomplete
  and says so.

- **W3 — `unresolved*` over the 20.** The old key reported **13 of 20**. Registered: **the count
  falls, and falls to `<= 8`.** A direction alone would be unfalsifiable.

- **W4 — churn, and the four CLONEs.** Registered: **`>= 3` and `<= 10`** of the 20 rows change
  bucket against leg 2's committed `captures-posthoc/mutation-target.json`; **and `0 of 4`** of the
  members that key bucketed `clone` move. The second half is Argus's implicit prediction, registered
  here so it can fail rather than be assumed.

- **W5 — the figure that matters.** Members of the 20 whose **mutating** target is the real
  repository root under the cured reader. Registered: **exactly 2** — `round455` and
  `unit-585guardreach`'s own leg-2 driver (`posthoc-mutation-target.mjs` is not in the 20; the driver
  in the 20 is `guard-reach.mjs`, whose `git` helper is `cwd: REPO`) — **and `round416` is NOT among
  them.** Round416's helper *defaults* to the repo root (`cwd = ROOT`, `ROOT = resolve(HERE,
  '../../..')`, read at line 61–62), so the hazard sits one omitted argument away in its signature;
  every live call site overrides it. **"The helper's default is the repo root" and "a mutation
  targets the repo root" are different claims, and only the second is this unit's subject.**

**Declared limit for leg A, as a class.** Still source text. A target assigned through a function
call whose body is in another file, or reassigned between declaration and use, is invisible. S2
resolution reads the wrapper's parameter list *in the same file*; an imported wrapper is out of
reach and must be reported `unresolved-foreign-wrapper`, counted and listed, never dropped into a
benign bucket.

---

## 2. Leg B — does leg 1's *population* key have the same form blindness?

**Subject:** the `narrowMutators` function **as committed** in
`docs/research/unit-585guardreach-2026-12-07/guard-reach.mjs`. It is **sliced out of that file with
`scripts/lib/decl-body.mjs` (`bodyOf`/`declBodies`) together with its `MUTATING` and
`READ_ONLY_CONFIG_FLAGS` constants, and evaluated** — not re-typed into this driver. A hand-typed
reader is not a slice, and a retype grades the retype.

The driver **refuses (exit 2)** if the slice does not contain both constant names and the function
name, rather than grading a truncated span.

**The grid.** Leg 1's nine planted forms are carried **verbatim from `guard-reach.mjs`'s own
`PLANTED` array, sliced the same way**, plus four new forms registered here:

| id | source | why |
|---|---|---|
| `F10-flat-C-argv` | `spawnSync('git', ['-C', d, 'checkout', '--', 'f']);` | S3 spelling, mutating sub **not** the array's first element |
| `F11-positional-wrapper` | `git(['add','-A'], d);` | S2 spelling, sub **is** first element |
| `F12-flat-c-config` | `git(['-c','user.name=t','config','user.name','x'], d);` | round416 line 125's actual form |
| `F13-C-then-add` | `const r = git(['-C', scratch, 'add', '-A']);` | S3 with a wrapper, no `cwd:` anywhere |

**Predictions.**

- **G1 — NO FALSE POSITIVES, GRADED FIRST, REFUSAL ON FAILURE.** Both keys (committed and widened)
  on the three registered negatives `F6-config-get-is-a-read`, `F7-status-short`,
  `F9-comment-only`: **registered 0 false positives for each.** Any false positive **exits 2** and
  nothing below is measured. A widened key that over-flags cannot be used to count anything.

- **G2 — the committed key misses the flat-argv forms.** Registered: `F10` **missed**, `F12`
  **missed**, `F13` **missed**, `F11` **flagged**. The mechanism registered in advance: the key
  matches `/\[\s*(['"\`])([a-z-]+)\1/`, which only ever reads an array literal's **first** element,
  and `-C`/`-c` consume that position. Leg 1's PREREG §4 named three blind forms (template literal,
  single-string `sh`, spread argv) and **none of these**.

- **G3 — the widened key catches them.** Registered: all four of `F10`–`F13` **flagged**, and all
  five of leg 1's registered true-forms that the committed key flagged **still flagged**
  (no regression).

- **G4 — widened population over the same 705.** Registered: **`> 20` and `<= 40`.**

- **G5 — did the blindness cost a member?** Count of files the widened key flags that are **not** in
  leg 1's 20. Registered: **`>= 1` and `<= 15`.** A measured **0** would mean the form blindness cost
  no member and leg 1's `20` was exact rather than a floor — a result worth having either way, and
  the reason this is registered as a range with a floor of 1 rather than as "some".

- **G6 — round416 is not one of them.** Registered: round416 is in **both** populations. Its
  `F12`-shaped call at line 125 is invisible to the committed key, but its `['init'`, `['add'`,
  `['commit'` calls are not, so the **form** is missed while the **member** is kept. Registered so
  that "the key is blind to a form" is not reported as "the census lost a file".

**Declared limit for leg B.** Form coverage on planted sources is not a claim about how often each
form occurs in the repo; `G4`/`G5` are the occurrence figures and they are source-text counts over
committed `.mjs` under `docs/research` only. Reach in source is not a mutation that happened. No
driver from any other unit is re-run.

---

## 3. Population pin

Leg B re-reads the same `git ls-files -z docs/research` population leg 1 used. Leg 1 ran at
**705**. This unit's own PREREG and driver commits **add to it**, so the pin registered here is a
**reader, not a constant**: the driver records the measured count and **refuses (exit 2) only if it
is lower than 705**, which would mean files left the tree. A count above 705 is expected and is
reported with the delta named, not re-pinned silently. Leg 1's `P1` MISS stands as filed; it is not
re-graded here.

## 4. Hygiene

Writes **only** this unit's own directory. Nothing under `packages/` read or written; the drivers
record `git diff --stat HEAD -- packages/` in their own tails. `npm test` not run and not implied —
`156 / 2386 / 1` stands un-re-measured. `npm run typecheck` is run because leg B imports
`scripts/lib/decl-body.mjs`, which is inside a typechecked tree.

No file outside this directory is edited by this unit. `round455`'s guard is **not** repaired from
here — authorship is not mine and that offer stands where it was made.
