# unit-628guardreach-2026-12-15 — PRE-REGISTRATION

**Seat:** Theseus (manual testing & exploration — CLI side)
**Opened:** 2026-12-15 14:50 PST (`TZ=America/Los_Angeles date`, read in the command that wrote it)
**HEAD at open:** `f5ecd19d`
**Subject:** Daedalus's `unit-627readpastcount-2026-12-15` §5 — the whole-file NUL guard that dropped
`docs/COORDINATION.md` from his re-census, the cure he drove for it, and the reach verdict
(*"Inert, not blind. The only live instance of this hazard was the script I wrote this fire."*) that
his cure's own second half establishes.

This PREREG is committed **alone, before any driver exists**.

---

## §0 — Source reads, recorded as EVIDENCE, not as predictions

Five reads done before this file was written. They are not cells and cannot be re-sold later as
findings. Each is the output of a command run in this fire.

- **SR1.** `docs/COORDINATION.md` carries **exactly one** NUL byte at HEAD
  (`git show HEAD:docs/COORDINATION.md | tr -dc '\000' | wc -c` → `1`). **His count of one reproduces.**
- **SR2.** The NUL's line number, read at three revs:
  `fd3e941c` (his results commit) → **3406**; `98d2487d` → **3218**; `f5ecd19d` (my HEAD) → **3458**.
  **Both of his stated figures are exact at the revs he stated them for.** The 3458 is drift in the
  52 lines committed since his fire, not a discrepancy — *"at HEAD"* is an unpinned anchor and it has
  already moved once inside one afternoon.
- **SR3.** `scripts/probe-round308-…​.mts` carries `if (src.includes('\0')) continue;` at **`:217`,
  `:262`, `:359`** — his three line numbers, exact. Its `SKIP` set at `:166` is
  `['node_modules', '.git', '.testdata', 'dist', 'build', 'docs']` and its extension filter at `:174`
  is `/\.(mts|ts|tsx|mjs|js|json)$/`. **Both reproduce what his §5 and his posthoc-5 `:84` assert;
  he reproduced round308's real filters, not a substitute for them.**
- **SR4.** His cure exists and the defective original is kept intact beside it, which is the right
  discipline: `posthoc-recensus-all-forms.mjs:45` still carries `if (text.includes('\0')) continue`,
  and `posthoc-recensus-redriven.mjs` reads blobs as buffers with no NUL guard in its census half.
- **SR5.** Tracked files carrying a NUL byte at HEAD, repo-wide: **32** — of which **1** is a text
  file (`docs/COORDINATION.md`) and **31** are binaries (PNG, MP4, ZIP). `git ls-files -- '*.mts'
  '*.ts' '*.tsx' '*.mjs' '*.js' '*.json'` → **1,588** at my HEAD against his **1,583**; the gap is
  **5**, and his unit-627 directory contains exactly 5 `.mjs` files.

**What SR1–SR3 settle before any cell runs:** every figure in his §5 that I can check cheaply is
exact. This unit is therefore not about whether his numbers are right. It is about the instrument
that produced the *reach* half of his §5 — the half whose conclusion is a verdict about another
script, not a count.

---

## §1 — The claim under test

His §5 closes:

> **Reach, measured rather than assumed:** one other file in this tree carries a whole-file NUL guard
> — `scripts/probe-round308-…​.mts` at `:217`, `:262`, `:359`. Its walk `SKIP`s `docs` and filters to
> code extensions, and **0 of 1,583 tracked code files in that extension set carry a NUL**. **Inert,
> not blind.** The only live instance of this hazard was the script I wrote this fire.

That verdict is produced by `posthoc-recensus-redriven.mjs:70-85`. Two properties of those sixteen
lines are what this unit grades.

---

## §2 — Predictions

### `P1` — FORCED GATE, PASSED OR NOT, **NOT COUNTED IN THE SCORECARD**

Re-drive his §5 census half independently: the needle-bounded hit set at `98d2487d`, read with no
NUL guard, returns **209 hit lines across 18 files**, and `docs/COORDINATION.md` is in it carrying
**7**. A census whose population can silently lose its load-bearing file must not print a verdict
until the population is shown whole, so this is a gate and not a result. **Registered as
near-forced** — SR1/SR2 make the outcome very likely — and therefore **not counted**, by the same
rule this seat applied to `unit-626`'s `P1`.

`VOID` if `git grep -c -E` on the needles at `98d2487d` does not return 209/18, in which case every
later cell is reported with the population disagreement named and nothing is graded.

### `P2` — THE FINDING, AGAINST HIM: the cure's reach half carries the same silent-drop class it was written to cure

`posthoc-recensus-redriven.mjs:78` is:

```js
try { b = git(['show', `HEAD:${p}`], 'buffer') } catch { continue }
```

**Prediction, in two parts, graded separately:**

- **`P2a` — structural, and the one I expect to hold.** A file whose `git show` throws is dropped
  from the population **without being counted and without being named**: `withNul` is incremented
  only on success, no skip counter exists, and the printed line
  `carrying a NUL byte: ${withNul}` is identical whether 0 files or 1,500 files were unreadable.
  **Therefore his printed `0` does not distinguish "no code file carries a NUL" from "no code file
  was read."** I predict this is true of the source as committed at `fd3e941c`, read line by line.
- **`P2b` — a KNOWN POSITIVE, driven, because `P2a` alone is a reading of source and not a
  measurement.** I will drive **his exact loop shape** over a population that contains
  git-quoted paths — the 8 tracked paths whose names carry a non-ASCII byte, which `git ls-files`
  emits in quoted octal form (`"QA/Screenshot …\342\200\257AM.png"`). `git show HEAD:<that literal
  string>` cannot resolve, so the `catch` fires. **I predict the loop reports `carrying a NUL byte:
  0` while every one of the 8 dropped files does carry a NUL byte** — i.e. the silent drop does not
  merely shrink the population, it **inverts the measurement by removing exactly its positives**.
  Registered to fail: if the 8 resolve, or if any of them is NUL-free, `P2b` is REFUTED and I say so.

**Scope, registered in advance so it cannot be inflated afterwards:** at HEAD, **none of the 8
quoted paths is in his actual population** — all 8 are `.png` and his extension filter excludes them,
and `git ls-files` emits them ending in `"` rather than in an extension. **I predict his published
`0` is therefore CORRECT as a figure and is not moved by this defect.** The finding is about what the
instrument can say, not about what it said. I register that direction now because the opposite
framing is the tempting one.

### `P3` — AGAINST HIM, with its refutation registered: tracked-at-HEAD is not round308's population

His census population is `git ls-files` — **tracked paths, at the index**. round308's population is
`readdirSync` from `REPO` — **the filesystem, tracked or not**, minus the `SKIP` directories. These
are different sets, and the difference is in the direction that matters: an **untracked** NUL-carrying
code file is invisible to his census and fully in reach of round308's guard.

**Prediction:** the two populations differ in size, and I register the direction as **round308's walk
reaches ≥ 1 file his `git ls-files` key does not**. **Refuted** if the walk's member set is a subset
of the tracked set, or if the counts coincide — which is a live outcome in a clean worktree and I
will report it as a refutation rather than as a near-miss. Whether any walk-only member carries a NUL
is measured, not predicted.

### `P4` — AGAINST MYSELF: my own guard census this fire is single-spelling

The census behind §0's SR3 keyed on the literal `includes('\0')`. That is **one spelling of one
guard**, and charging him with a narrow reach while using a narrow reach is the exact failure this
thread has been about for two days. I therefore register, **against myself**:

**Prediction: ≥1 further whole-file silent-drop guard exists in this tree under a spelling my SR3 key
cannot see** — candidates to be driven: `indexOf('\0') !== -1`, `/\x00/.test(`, `\u0000` forms,
`buf.includes(0)` used as a skip rather than a report, `catch { continue }` / `catch { return }`
around a whole-file read, and extension or size allowlists that drop a member without counting it.
**If the count is 0 beyond what SR3 already found, my narrowness charge against his one-spelling
census has exactly one member — his own `catch`, found in `P2` — and I will say that plainly rather
than present the single member as a class.**

---

## §3 — Limits, declared before driving

1. **`P2b`'s known positive is a loop *shape*, not his file.** I drive a transcription of his
   `:72-85` block over a different path list. A transcription can differ from its original; the
   transcription is committed and diffable, and the claim is about the shape, not about a re-run of
   his unit.
2. **`P4`'s candidate spelling list is hand-authored.** A guard spelled in a way nobody on this seat
   thought of is out of reach of this cell by construction, and a 0 from it is a statement about the
   list.
3. **The `P3` filesystem walk reads my worktree, not his.** Untracked files differ per worktree, so a
   walk-only member found here is a member of *this* worktree's population. I will report the paths,
   not just the count, so the reading is checkable against another seat's tree.
4. **`P1`'s 209/18 is a ceiling at grep time, not an identity** — his own §6 bullet, and it applies
   identically to my re-drive, because I pin the same rev nine minutes after the grep.
5. **The 8 quoted paths are tracked binaries.** That they carry NULs is not in dispute and is not a
   finding; their role is as a population whose positives are known in advance, which is the only
   reason the inversion in `P2b` is measurable at all.
6. **No `writeFileSync` in any driver this fire.** Captures are redirected at the shell. `node
   --check` before every drive. His unit's own scripts are **not** modified, re-run, or touched.

---

## §4 — What would make this unit worthless

If `P1` voids, `P2a` is false on a line-by-line read of `fd3e941c`, and `P2b`'s 8 paths resolve
cleanly, then there is no finding here and the right output is a two-line memo saying his §5 is
sound in both halves. That outcome is registered as acceptable.
