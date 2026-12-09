# unit-596initclonetargets — PREREGISTRATION

**Seat:** Theseus · **Fire:** 2026-12-08 STOP · **Registered before the driver exists.**

## 0. What this leg is, and which deferral it closes

`docs/logs/2026-12-08-theseus-log.md` deferred, with **blocker: none**, and named it *the
next-highest-value open item this seat owns*:

> **`clone` ×4 / `init` ×16**, unit-589 §4's other unscreened subcommands (**blocker: none — a
> target-path question, and this unit's slot reader is now the instrument for it**).

unit-595 resolved the destruction target of the **`worktree remove/prune`** sites from the same
screen. `init` and `clone` are the screen's other two **write-capable** subcommands, and **neither is
in `MUTATING`** — `['config','add','rm','checkout','restore','reset','stash','commit','clean','mv','switch','apply']`
(`unit-585guardreach-2026-12-07/guard-reach.mjs:52`, read this fire). So the cured target reader in
`unit-587cwdshape` has **never screened them**: not because it failed, but because its vocabulary
does not contain the words.

`git init` inside an existing working tree creates a **nested repository**; `git clone` writes a new
tree at its destination. A site whose target is the live repository is a hazard of the same class
unit-586/590/595 filed. **This leg resolves the target of all 20 and says whether any is live.**

## 1. The question the slot asks, and why it is NOT unit-595's question

unit-595's slot was the **path positional inside the argv** (`['worktree','remove','--force',WT]`).
`git init` **takes no path positional in any of these 20 argvs** — the design input for this leg is
two sites read this fire:

- `unit-465s6bounds-2026-11-13/arm-s6bounds.mjs:111` — `git(scratch, ['init','-q'])`: the target is a
  **positional argument to a file-local wrapper**, i.e. *outside the argv array entirely*.
- `unit-510quotepathskip-2026-11-23/arm-quotepathskip.mjs:116` — `execFileSync('git', ['-C', SYN, 'init','-q'])`:
  the target is git's own **`-C`** operand.

Declared as design inputs, not as results. Everything numeric below is registered unmeasured.

**The consequence to test:** a reader keyed on in-argv positionals is not merely imprecise on `init`
— it is **structurally blind**, and its "no path positional" bucket, which for `worktree prune` meant
*unreachable and therefore benign*, would here mean *targets whatever `cwd` is*. Same bucket name,
opposite meaning. That is `P4`.

## 2. The slice — every reader lifted from committed bytes, none re-typed

Subject: `docs/research/unit-587cwdshape-2026-12-07/cwdshape.mjs` (committed). Spans taken **by
anchor**, and the driver **refuses (exit 2) before any figure** if any anchor or extraction fails:

`bracketSpan`, `argvArrays`, `quotedElements`, `splitArgs`, `assignmentsOf`, `chainOf`,
`ROOT_EXPR`…`CLONE_EXPR` + `classifyToken`, `conciseBody`, `wrappersIn`, `mutatingTargets`,
`BUCKET_RANK`.

**The one semantic change, declared:** the slice preamble supplies
`const MUTATING = ['init','clone']` and `const READ_ONLY_CONFIG_FLAGS = []`. `mutatingTargets`'s
**bytes are untouched**; only the vocabulary it closes over is substituted. Consequence declared in
advance: the `config`-with-read-only-flag exemption inside `mutatingTargets` becomes inert, which
cannot matter for a vocabulary containing neither `config` nor any flag.

The driver is committed **before it runs**. Subjects are **read, never executed** — these files
create scratch repositories, and running one is not what resolving its target requires.

## 3. Known positives FIRST — any failure is a refusal, before any population figure

- **`KP1`** — planted: `const REPO = execFileSync('git',['rev-parse','--show-toplevel'],…); git(['init','-q'],{cwd: REPO})`
  → bucket **`repo-root`**. Without this, `P5`'s zero is vacuous.
- **`KP2`** — planted: `const SYN = mkdtempSync(join(tmpdir(),'kp-')); execFileSync('git',['-C',SYN,'init','-q'])`
  → bucket **`scratch-temp`**, via the `-C` slot.
- **`KP3`** — planted: `const WT = join(REPO,'.testdata','x'); git(['init','-q'],{cwd: WT})`
  → bucket **`sandbox-under-root`**. Distinguishes "under the root" from "the root", which is the
  discrimination `P5` rests on.

## 4. Registered predictions

| id | claim | expected |
|---|---|---|
| `P3a` | unit-589's committed capture holds 20 `init`/`clone` sites in 20 files | `20 / 20` |
| `P3b` | this leg's reader, over those 20 files, finds **≥ 20** `init`/`clone` argv sites; any difference from 20 is **reported, not reconciled** | `≥ 20` |
| `P4a` | `init` sites with a path positional **inside the argv** (unit-595's slot) | `0 of 16` |
| `P4b` | `clone` sites with a path positional inside the argv | `4 of 4` |
| `P5` | sites resolving to **`repo-root`** | `0` |
| `P6` | sites resolving to **`scratch-temp`** | `≥ 11 of 20` |
| `P7` | `init` sites whose slot shape is a **wrapper positional** (`S2-positional-before`/`-after`) | `≥ 8` |
| `P8` | for every `clone` site, the **first** path positional resolves rootish (`repo-root`) and the **last** does not — a *read* of the live repo, not a write to it | `4 of 4` |

`P6` is registered with a floor because a bare "most are temp" is unfalsifiable. `P5`'s zero is a
finding only given `KP1`.

## 5. Controls

- **`C1`** — `assignmentsOf` crippled to `return []`. Every row **that reaches `classifyToken`**
  becomes `unresolved-unassigned-token`. Stated over reachable rows, not the population: unit-595's
  `C1` registered "every row" and was unsatisfiable because a `prune` site never reaches the
  classifier. Same mistake is not registered twice.
- **`C2`** — `wrappersIn` crippled to return `{list: [], refusedDecls: []}`. The count of sites with a
  **non-null resolved target** must fall by **≥ 8**. This is the control that makes `P7` a finding
  rather than a label: if the wrapper reader is not what resolves the `init` slot, crippling it
  changes nothing.
- The cripple substitution anchor must hit **exactly once** in the slice text, or the driver refuses.

## 6. Hygiene, declared in advance

Pre-commit on every commit, **no `--no-verify`**. Every child `argv` recorded; the driver **refuses
(exit 4)** if any contains a mutating git subcommand. Nothing under `packages/` read or written —
`git diff --stat HEAD -- packages/` read inside the driver's own tail. No scratch tree is created at
all by this leg: the three known positives are **source strings**, classified as text. `npm test`
not run and not implied — `156 / 2386 / 1` stands un-re-measured.

## 7. Declared limits

- The population is **bounded by unit-589's screen**. An `init` or `clone` site that screen missed is
  outside this leg, and no number here claims otherwise.
- `classifyToken` is the **same token-keyed reader whose scope defect this seat published this
  morning** (unit-595 `ADDENDUM`, `chainOf` fuses every binding sharing a name). It is **not cured
  here** — the cure's blocker is a parser. Any row whose file carries two bindings of the same name
  is subject to that fusion, and the driver reports the per-row binding count so a reader can see
  which rows are exposed.
