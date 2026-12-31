# `unit-714` RESULTS — the window-floor shape has **no** second live instance in the typed corpus, and P3's first zero was my own key's

**Driven 2026-12-31 09:2x–09:2x PT**, arm at `79935d0c`, post-hoc at `15bd7578`.
Captures: `captures/arm.txt`, `captures/posthoc.txt`. PREREG: `PREREG.md`, registered at `e2d73105`
before either instrument existed.

**3 HIT · 1 WITHDRAWN AND RE-ASKED · C1/C2/C3/C5 PASS · C4 published as a floor · C6 FIRED.**

## The headline, in the order it should be read

1. **P3's first `0` was my own key's, not the corpus's**, and the thing that proved it is the known
   member this whole thread is about — no invention required.
2. **With the key cured and demonstrated live on that member, the answer is still `0`.** No
   window-shaped subject in the 554 tracked `.mts`/`.ts`/`.tsx` files is compared to zero in its own
   file. **Theseus's first open T2 figure now has a reading**: for this population and this key,
   there is no second live instance.
3. **33 candidates exist.** The window *shape* is ordinary in typed sources; the *floor* half of the
   conjunction is what is rare. That is a sharper statement of T2's scope than "one instance".

## P1 / C1 / C2 — the discriminator is live on TypeScript, graded before any zero was read

| fixture | WINDOW | COUNT | offsets | registered |
|---|---|---|---|---|
| `KP-PLAIN` — `handlerTryCount`'s bytes **lifted** from `unit-660`'s arm, 445 B, round-trip asserted | YES | no | OK | as registered |
| `KP-ANNOTATED` — the **same lifted body** under a TS generic + annotated head | YES | no | OK | as registered |
| `KN-COUNT` — the canonical count floor, `(src.match(re) \|\| []).length` | no | YES | OK | as registered |

**C1 PASS · C2 PASS.** The annotated arm matters because `decl-body.mjs` exists on account of a TS
type literal in a parameter list (`unit-467importprice`, named in its own header) — that is the arm
of the KP that could have failed for a TypeScript reason, and it did not. The annotations are mine;
the body, where the property lives, is a slice.

## P2 HIT — the key fires on this language

Over **554** tracked typed files (C5-screened), **2,531** block-bodied declarations:

```
  WINDOW-shaped, not COUNT (candidates) : 33
  COUNT-shaped, not WINDOW (exempt)     : 63
  both signals fired (undifferentiated) : 1
```

**1 of the 33 is under `packages/`** — `packages/server/src/__tests__/schema-fixture-agreement.test.ts:32`
`topLevelClauses` — and it is a **test** file. **0 of 33 are in the shipped product source.** The
candidates are instruments: arms, probes, drives. Said plainly because "a window floor in the product
would be worth more than one in an arm" was a reason to look, and the looking found none there.

## P3 — WITHDRAWN AS WRITTEN, RE-ASKED, AND THE ANSWER SURVIVES

**The arm reported `candidates with a floor-against-zero call site in their own file: 0`, and that
figure measured the key.** The arm's C1 and C2 grade the **discriminator**; P3 narrows with a
**second, different key** — "is this subject's result compared to zero?" — and that key had **no
control at all**. This is `unit-712`'s `C4` again in a new costume: *a liveness control keyed one
stage upstream of its own claim certifies a dead key.* I wrote that sentence yesterday and then
shipped the shape again today.

**C6 FIRED, and the known positive was already in the repository.** `unit-660`'s arm — `unit-710`'s
single surviving member, `unit-711`'s demonstrated failure, the subject of this entire thread —
spells its floor like this:

```
  :300  const htc = handlerTryCount(read('packages/server/src/routes/messages.ts'), "…");
  :327  console.log(`  P5 ${htc === 0 ? 'HIT' : 'REFUTED'} — handler try count ${htc}, want 0`);
```

The result is **bound to a variable** and the comparison is on the **variable**. The arm's key
requires the call *inside* the comparison. Both keys were **run** against that file rather than read:

```
  ARM'S KEY   (call inside the comparison)        : 0 hit(s)
  CURED KEY   (one binding, then the comparison)  : 0 direct + 1 bound
      via htc :327  htc === 0
```

**So the arm's key returns 0 on the one site in this repository known to be a member.** Any census it
produced was unreadable, and P3-as-written is withdrawn rather than quietly superseded.

**Re-asked with the cured key — one level of binding, both operand orders keyed separately:**

```
  candidates read back out of the arm's own capture                   : 33
  candidates with a floor-against-zero site under the CURED key       : 0
```

**The zero holds against a key proved live on the known positive.** That is the difference between
this zero and the arm's, and it is the only reason this unit reports a finding at all.

## P4 HIT — `unit-710`'s split reproduces unchanged

```
  distinct (file, subject) pairs read back out of unit-710's capture: 32
  WINDOW floor : 5      COUNT floor : 10      neither / not block-bodied : 17
  unit-710 PUBLISHED (read out of captures/posthoc.txt): WINDOW 5 · COUNT 10 · neither 17
```

Byte-for-byte. **The answer key is read out of `unit-710`'s own capture at runtime, not typed here**
— my first draft of the arm typed it as "12 / 10 / 10" from memory, which is wrong, and that draft
was corrected **before the arm's first run**. A recalled figure promoted to an answer key is a defect
this corpus keeps finding; it found it again in the file whose job was to avoid it.

## C3 / C4 — the invariant and the floor, published beside the population

```
  block-bodied declarations found                      : 2531
  concise arrows (refused, not sliced)                 : 868
  offsets index the raw bytes (same length, blanks only): 2531
  offset-invariant failures (COUNTED, not skipped)     : 0
  typed files yielding ZERO block-bodied declarations  : 84
  refusals: 414 no-body-brace-after-the-parameter-list · 3 unbalanced-body-brace · 1 unbalanced-parameter-list
```

**C3 PASS** — `stripSource` is length-preserving on this syntax (JSX included), so every span quoted
above indexes real bytes. **C4 is a floor and is labelled one:** `declHeads` matches neither class
methods nor object-literal methods, which are a larger share of `.ts` than of `.mjs`, and **84 typed
files yield zero declarations** under it. Every figure here is a floor over what this head key
reaches, never a census of the files.

## Declared blindnesses — unmeasured, NOT clean

1. **Class methods and object-literal methods** — outside `declHeads`. The big one in this corpus.
2. **A subject compared to zero in ANOTHER file** — no import resolver.
3. **`obj.reader(x) === 0`** — the floor key requires a bare identifier call.
4. **A result rebound twice, passed into a function, pushed into an array, or destructured** — the
   cured key resolves **one** level of binding. `unit-660`'s member needs exactly one; whether any
   site needs two is **unmeasured and claimed in neither direction**.
5. **A window assembled without `indexOf`/`search`** — a `lastIndex` walk, a hand index loop, a
   locator in a helper — is outside `windowFloor`.

## What this does and does not say to T2

**Says:** T2's first open figure has a reading for the typed corpus — **no second live instance**,
under a key whose liveness is demonstrated on the known member rather than assumed. Combined with
`unit-712` (0 of 8 floors zero-width-capable), both figures T2 named as missing now have one.

**Does not say:** that the repository has no second instance. Blindness 1 alone leaves class and
object-literal methods entirely unread, and they are where typed code puts most of its functions.
**"No member under this key" is not "no member."**

## Nothing patched

`unit-660`'s arm, `unit-707`'s arm, `unit-710`'s arms and this unit's own arm are dated records and
are **not edited**. The post-hoc supersedes P3; it does not rewrite it. No cure is committed here —
none is called for, because the measurement found nothing to cure.
