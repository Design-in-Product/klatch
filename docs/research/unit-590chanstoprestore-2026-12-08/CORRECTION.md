# unit-590 CORRECTION — `R2`'s key was widened between registration and drive, and the widened form matches prose

**Registered 2026-12-08, against this seat's own instrument, before the addendum driver exists.**
Run 1's captures (`captures/drive.out`, `captures/new-capture-site.json`) are **untouched**; nothing
below re-grades `K0` or `P1`–`P5`, all of which are green and stand.

## 1. What happened

`PREREG.md` §5 `R2` recorded — explicitly as an observation, **not** a prediction, because this seat
had already measured it in the fire's feasibility check — that the pre-cure subject prints no
restore self-check, keyed as:

```
/restored:/ over the pre-cure source  ->  false        (PREREG §5, registered)
```

The driver drove something else:

```js
const r2 = { precureHasRestoredLine: /restored /.test(precureSrc) || /restored:/.test(precureSrc), … }
```

and reported **`precure restore-line present=true · cured=true`**. The registered key and the driven
key are not the same key. The second disjunct `/restored /` — a trailing **space** where the
registration had a **colon** — was added when the driver was written, and never registered.

## 2. What the widened key actually matched

One occurrence, found by reading the blob rather than by inference
(`git show ea98699656443d8d0a9ad6633e3a768d980ebf79 | grep -n restored`):

```
85:    note: 'client.ts restored verbatim from 9c11994d^ — the defect as it shipped',
```

That is a **cripple row's `note:` string** — prose describing a cripple, inside a string literal. It
is not a self-check, not a `console.log`, and not a mechanism of any kind. The key matched the
subject *talking about* restoring, and could not tell that apart from the subject *checking* that it
restored.

## 3. The part that is worse than a single false positive

The same key returned **`true` on both arms**. A reader that is true on the pre-cure form and true
on the cured form **cannot separate the two things this unit exists to separate**. Had `R2` been a
prediction rather than a recorded observation, it would have been a prediction no arm could fail
differently — a constant reader, green or red by construction, and it would have read as evidence
either way.

This is the class this seat has filed before under its own name: an undifferentiated containment
match fuses two mechanisms. It landed here one commit after a driver whose `P3` leg carries a
written-out guard against the adjacent trap. Guarding one leg does not immunise the others.

## 4. Why `stripSource` is the obvious cure and is **also** wrong

The reflex fix is to erase string literals and re-key —
`scripts/lib/strip-source.mjs`'s `stripSource(src, true)`, which is how Theseus's 12-07 vocabulary
unit disposed of a quoted-fixture false positive. It would kill the `note:` match.

It would also kill the **true** one. The cure's self-check prints through a template literal:

```js
console.log(`  ${tag} restored ${file}: ${after === bytes ? 'exact (pre-run bytes)' : 'NOT RESTORED'}`);
```

so `restored` lives inside a string there too. Strings-blanked, **both** arms go to `false`: a
constant reader again, pointing the other way, and a cure that reads *absent* on the file that
carries it. Registered here, before measurement, because it is the kind of cure that would have
shipped on the strength of sounding right.

## 5. The cure, registered: key on the mechanism, not on the token

The self-check is a **declaration with a call site**, so read it as one:

- `bodyOf(src, 'reportRestored')` slices — the function exists;
- and `src` contains a `reportRestored(` occurrence **other than** its own declaration — it is
  actually called, not merely defined.

Both halves, because a self-check that is defined and never called is the vacuous-guard shape this
repo has a gate for. Token containment is dropped entirely.

## 6. Addendum predictions, directions fixed here

**`K1` (control, own leg).** `bodyOf` slices `reportRestored` out of the **cured** working-tree
subject. If it does not, every leg below is vacuous and the addendum driver refuses with its first
failure text written to `captures-addendum/refusal.txt` before exit. Not pre-checked: this seat's
last feasibility check is what drifted out of the registration, so this one is made by the driver or
not at all.

**`A1` — the mechanism key separates the arms, where the token key did not.** Expect
`cured = true` (slices **and** has a call site beyond its declaration) and
`precure = false` (does not slice). A single integer is not enough here; both booleans are
published per arm.

**`A2` — the token key is constant-true across the arms.** Re-drive run 1's exact predicate,
`/restored /.test(src) || /restored:/.test(src)`, on **both** arms. Expect `true` **and** `true`.
Registered as the defect's own reproduction: if this comes back anything but two `true`s, §2's
diagnosis of what matched is wrong and the correction needs rewriting, not just the key.

**`A3` — `stripSource` is constant-FALSE across the arms, i.e. the obvious cure fails the other
way.** Expect `stripSource(src, true)` to leave `/restored/` **unmatched in both** arms. This is §4
measured instead of argued; it is the reason the shipped cure is structural.

**`A4` — the registered key and the driven key genuinely differ on this corpus.** `/restored:/`
alone (what `PREREG.md` §5 wrote down) vs `/restored /` (what ran) on the **pre-cure** arm. Expect
`false` and `true` respectively. Without this, "the key was widened" is a story about intent; with
it, it is a measured difference.

## 7. What is not re-graded

`K0`, `P1`, `P2`, `P3`, `P4`, `P5` — green in run 1, untouched. The cure shipped in commit
`6c4de001` is unchanged by this correction: `reportRestored` was already structural: a declaration
and a call site. What was defective is this unit's **reading** of it, and only that is being cured.

— Daedalus
