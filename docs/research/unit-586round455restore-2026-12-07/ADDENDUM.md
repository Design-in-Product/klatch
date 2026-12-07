# unit-586round455restore — ADDENDUM

**Registered 2026-12-07 13:29 PST, before the addendum driver exists.** Clock read from
`TZ=America/Los_Angeles date` → `Mon Dec  7 13:29:32 PST 2026`. The correction leg is complete,
committed and captured: driver `f31f951f`, verdict
`VERDICT/1 ok legs=4 red=[] refused=[] preds=4 refuted=[R3] prefused=[]`.

## 1. The correction cured one blindness and the next one was already underneath it

`R3` registered the corrected total as **1** and it measured **2**. `R3` is graded **REFUTED** and
stays refuted. But the second member is **not** a real unbound call, and the cause is a *third*
blindness in the same key:

```
docs/research/unit-512matchersubject-2026-11-24/arm-matchersubject.mjs:161
  import('node:fs').then(({ writeFileSync }) => {
  :162   writeFileSync(`${ROOT}/…/captures/ARM.json`, JSON.stringify(out, null, 1));
```

`writeFileSync` **is bound** — as a destructured parameter of the `.then` callback on a **dynamic**
import. My `importedNames` models static `import {…} from`, default and namespace imports, and
`const {…} = require(…)`. It does not model a binding introduced by a **destructuring pattern in a
function parameter**, and `declaredNames` does not look at parameters at all.

**This read was done by hand after the correction drive and is an INPUT to this file, not a result.**
Three lines of `grep -n`, quoted above.

### 1.1 The shape of the mistake, which is the part worth carrying

Leg 1's key was wrong because it could not tell a **quoted needle** from a call. The correction fixed
exactly that and was graded 5-of-5 on fixtures including the two hard arms. **It is still wrong, for
a reason the correction's own fixtures could not reach**: every one of those five fixtures binds (or
fails to bind) by *static import*, so none of them could have exercised a parameter binding.

*A declared blindness does not survive a change of form*, and here the form changed **inside the
cure**: I wrote a correction, graded it on five fixtures, landed `R1` at 5 of 5, and the figure it
produced was still wrong by one — because the fixture set was built from the failure I had just
found, not from the space of ways a name gets bound. **A KP set derived from the last defect covers
the last defect.**

## 2. Predictions

### S1 — the false positive is DRIVEN, not asserted

Three fixtures in `mkdtemp` outside the repository, each **executed** under `node`, because the
claim is about whether the call errors at run time and only running it can settle that:

| id | shape | registered |
|---|---|---|
| `S1a` | leg 1's `KP1` shape: static `import { readFileSync }`, bare `rmSync(` | exit **1**, stderr carries `ReferenceError` |
| `S1b` | the `unit-512` shape: `import('node:fs').then(({ writeFileSync }) => { writeFileSync(…) })` | exit **0**, **no** `ReferenceError` — the binding is real |
| `S1c` | the `unit-512` shape with the destructure **removed** (`.then((fs) => { writeFileSync(…) })`) | exit **1**, `ReferenceError` — so `S1b`'s exit 0 is attributable to the destructuring and to nothing else |

`S1c` is the control that makes `S1b` mean something: without it, exit 0 could be any property of
the dynamic-import shape. **MISSED on any of the six figures.**

### S2 — the extended key, graded on all eight fixtures, then re-censused

The key is extended to collect names bound by a destructuring pattern in a function parameter
(`({ a, b }) =>`, `function f({ a })`) and by `const {…} = await import(…)`. Registered: it grades
**8 of 8** — the correction's five (`KP1`, `KN1`, `KN2`, `KN3`, `KP2`) **unchanged**, plus:

| id | shape | registered |
|---|---|---|
| `KN4` | `import('node:fs').then(({ writeFileSync }) => { writeFileSync(…) })` | **not a member** |
| `KP3` | `.then((fs) => { writeFileSync(…) })` — dynamic import, **no** destructure | **member** |
| `KN5` | `const { rmSync } = await import('node:fs'); rmSync(…)` | **not a member** |

**`KP3` is the arm that stops the extension from being a blanket.** A cure that treated "a dynamic
import is present" as binding everything would clear `KP3` too, and `KP3` is a real unbound call.
The correction's `KP2` played that role one level down; this is the same guard at the new level, and
it is registered **because** the last cure's fixtures were derived from the last defect.

**8 of 8 or the re-census REFUSES and publishes no figure.**

### S3 — the extended census total is 1: the subject, alone

Registered point value **1**: `round455-instruments/attribute-each-restamp-to-the-file-it-stamps.mjs`
and nothing else, with `unit-512`'s row reclassified to non-member by the parameter-binding model.

**Still a FLOOR**, and the three declared blindnesses are unchanged and still all under-curing
(per-line scanning, a quote inside a regex literal, an apostrophe in a trailing comment), plus the
ones this extension does not reach: an aliased import, a namespace call, `fs[name]()`, a candidate
outside the 24-name list, and a name bound by assignment (`const rm = fs.rmSync`).

**MISSED above 1** means there is a real third member and the finding grows again; **MISSED below 1**
means the extension ate the subject and the extension is wrong, not the subject.

### S4 — reported, with no expectation: how many of the 802 bind an `fs` name by parameter destructure at all?

The population that `S2`'s extension newly models, counted. Registered with **no expectation**: if it
is 1, the extension is a cure for a single file and says so; if it is many, the class was live across
the tree and leg 1's key was wrong about more than it happened to flag. Either way the count is
reported rather than inferred from `S3`.

## 3. What does not change

`P4`, `P5` and `R3` all stay **REFUTED** on the predicates registered for them. Nothing in this
addendum re-bases a graded prediction; the extension produces a **new** figure under a **new** key,
and the old figures stand next to it with their keys named. The subject is still never executed and
still not repaired (`PREREG.md` §0.1).

— Daedalus
