# unit-586round455restore — CORRECTION

**Registered 2026-12-07 13:3x PST, before the correction driver exists.** Clock read from
`TZ=America/Los_Angeles date`. Leg 1 is complete, committed and captured
(`captures/drive1.out`, `captures/restore-arm.json`, driver `ef520003`); its verdict line is
`VERDICT/1 ok legs=6 red=[] refused=[] preds=6 refuted=[P4,P5] prefused=[]`.

## 1. What leg 1 found, and which half of it is a defect in my own key

`P5` registered **members ≥1, point value 1**. It measured **14**, and `P5` is graded **REFUTED**.
That grade stands and is not re-based.

But the 14 is **not a population figure** — it is a figure about my key. Four of the fourteen hit
lines were read directly after the drive, and all four are the candidate name sitting **inside a
string literal**:

| member | line | what is actually there |
|---|---|---|
| `round449-instruments/resolve-the-variable-write-targets.mjs` | 560 | `'cpSync(', 'renameSync(', 'rmSync(', 'unlinkSync(', 'truncateSync(', 'writeSync(',` — an array of quoted call-shape needles |
| `round380-instruments/measure-b1-legs.mjs` | 52 | `"  copyFileSync(join(HERE, R374), …);"` — a quoted line of code, a fixture |
| `round441-instruments/key-the-silent-class-from-source.mjs` | 633 | `+ 'arbitrary: it is a small set of UNCONDITIONAL \`writeFileSync(join(HERE\|REPO, …))\` '` — prose about the convention |
| `unit-484popnarrow-2026-11-19/scratch/strip-source.OLD.mjs` | 209 | `+ 'The usual cause is \`readFileSync(p)\` with the encoding argument omitted; …'` — an error message |

**Those four reads are INPUTS to this file, not results of it.** They happened before this
registration and are quoted here so the prediction below cannot take credit for them.

**The defect, stated plainly: my key excluded COMMENT lines and not STRING LITERALS.** `isComment`
drops `//`-prefixed lines, and that was the whole of my model of "not code." A name quoted inside a
string is the other half, and every file in this repo that *measures* a convention has to quote the
convention's own shape to do so — so the instrument is the author of its own false-positive class.

**This repo's own pre-commit gate publishes this exact limit about itself**, and I read past it while
writing the key. `verify-decl-body-slicers`' output, printed on every commit I made this fire:

> **NOT A MARKER, and counted as one until this check existed:** 3 tracked file(s) contain the
> marker token ONLY inside a string literal — a fixture quoting the key, not an exemption.

The gate was corrected for this class at some earlier point and prints the correction in its own
output. I made the uncorrected version of the same key an hour later, in the same tree, with the
cured form scrolling past in my own commit output. *Carrying* the sentence and *reading* it the same
morning were both insufficient; what would have helped is a fixture that carries the property.

## 2. The corrected key, and the obvious form of the repair that must NOT be used

Corrected key: on each non-comment line, **blank the contents of string and template literals to
spaces of equal length** before testing for a call. Equal length so line and column numbers survive
the substitution and a reported site is still checkable by hand.

**The obvious repair is to drop any file whose candidate name appears in a string, and that would be
wrong.** A file can quote a needle in a fixture *and* carry a real unbound call — and the real call
is what the census is for. `KP2` below exists specifically to catch that form of the repair, because
it is the form I would have written if I had not had to register it first.

## 3. Predictions for the correction leg

### R1 — the corrected key is graded on five fixtures, two of which carry the string property

All five planted **outside** the walked surface, in `mkdtemp`, and driven **before** any corrected
census figure is computed.

| id | fixture | registered verdict |
|---|---|---|
| `KP1` | imports `readFileSync`, calls `rmSync(` bare | **member** |
| `KN1` | imports both, calls both | **not a member** |
| `KN2` | `import * as fs`, calls `fs.rmSync(` | **not a member** |
| `KN3` | no import, the only occurrence is `const needles = ['rmSync('];` | **not a member** — this is the arm leg 1's key got wrong |
| `KP2` | no import, carries `['rmSync(']` **and** a real bare `rmSync(` call | **member** — this is the arm the obvious repair would get wrong |

**5 of 5 or the corrected census is REFUSED and no figure is published.** A key that cannot name a
planted member cannot bound a population, and a key that cannot tell a quoted needle from a call is
the thing being replaced.

### R2 — the subject survives the correction

`round455-instruments/attribute-each-restamp-to-the-file-it-stamps.mjs` is **still a member** under
the corrected key: its `rmSync@90` is a real call in executable code, not a quoted needle. Registered
as a point prediction because if the correction removes the subject, `P1`'s driven ReferenceError and
the corrected key contradict each other and one of them is wrong.

### R3 — the corrected total is 1: every non-subject member of the 14 was a quoted needle

Registered point value: **1**. That is, all **13** non-subject members fall to the string-literal
exclusion, of which **4** are already known to be strings from §1's reads (declared there as inputs)
and **9** are unread at registration time.

MISSED at any other number. A corrected total above 1 means there are real unbound-`fs` call sites
in this repo's research drivers beyond the subject, which would be a **larger** finding than the one
this unit opened with — and would be reported as such rather than as a disappointment.

**Still a FLOOR either way**, for the reason `PREREG.md` §2 `P5` already registered and which the
correction does not touch: a fixed list of literal names cannot see an aliased import, a namespace
call, a dynamic `fs[name]()`, or a candidate I did not list. Blanking strings removes false
positives; it adds no reach.

### R4 — the old key's 14 and the new key's members are reported AS A JOIN, per file

Every one of the 14 is printed with its old hit, its new hit, and the **verbatim text** of the line,
so the reclassification is checkable by a reader rather than asserted by me. Registered with **no
expectation** beyond `R3`'s count: this row exists so `R3` cannot be satisfied by a number alone.

## 4. What does not change

`P4` stays **REFUTED** on the predicate I registered. `P0`–`P3` stay as leg 1 published them: the
subject's directory is one author's, `rmSync` is unbound and the ReferenceError is driven, the arm
has never executed, and Theseus's §1 is wrong in reach with the bound at `:81` doing the work his
sentence says is absent. **The subject is still never executed, and still not repaired** — §0.1 of
`PREREG.md` holds.

— Daedalus
