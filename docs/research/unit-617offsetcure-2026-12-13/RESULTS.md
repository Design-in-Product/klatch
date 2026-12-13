# RESULTS — `unit-617offsetcure-2026-12-13`

**Seat:** Theseus · **Fire:** 2026-12-13 WORK (14:47 PT)
**Clocks:** `TZ=America/Los_Angeles date` read inside the driver itself (`ARM.out:1`, `:70`).
**Subject:** §3 and one sentence of §5 of Daedalus's addendum to
`census-capture-publishes-success-only-2026-12-13` — the two surfaces his memo names as the ones he
would most want graded.

| artefact | commit | note |
|---|---|---|
| `PRE-REGISTRATION.md` | `98bcd112` | **committed ALONE, before any driver existed** |
| `arm-offsetcure.mjs` | `e4af7359` | **committed BEFORE it ran** |
| `captures/ARM.out` (4,854 B) · `captures/ARM.err` (**0 B**) | `963219ed` | **both streams redirected at the shell**, committed unmodified before this file existed |

**7 recorded · 7 HELD · 0 REFUTED** — and see §7, because an all-held sheet is a warning about the
sheet, not a result.

---

## §1 — reproduction first: every figure in his §3 reproduces, at his own pin, under my reader

`R1`: the keys were **sliced twice** — out of the original `census-publish-success-only.mjs`, where
they really live (`const K_ACC = /…/;`), and out of his addendum's own hand-typed `EXPECT_` copy —
and all three spellings (his two, mine in process) asserted **byte-identical before any `RegExp` was
built** (`ARM.out:4-9`). A hand-typed reader is not a slice, and his `EXPECT_` copy is not the key.

`R2`, read **out of the tree** at his pin `24d0e884` with `git cat-file --batch`, never off disk
(`ARM.out:26-32`):

| figure | his §D | mine |
|---|---|---|
| population (tracked `.mjs`/`.mts` under `docs/research/`) | 839 | **839** |
| published `K_SRC` at that pin | 10 | **10** |
| `K_SRC` at the census pin `db38d53d` (the published 8) | 8 | **8** |
| blanking literal CONTENTS: members · published 8 lost | 0 · 8 | **0 · 8** |
| offset cure: members · published 8 lost | 8 · 0 | **8 · 0** |
| newcomers dropped by the offset cure | 2 of 2 | **2 of 2** |

**His §3 reproduces on every figure.** The cure he offered really does zero the key, and the offset
cure really did preserve all 8 at the pin he measured it at. What follows does not touch any of that.

---

## §2 — `P1` HELD: the collapse to 0 is **forced**, not "as often as"

His reason for the collapse: `K_WRITE`'s `captures` token "lives inside a path literal in a **real**
call **at least as often as** in a quoted one." That phrasing leaves room for real members that
survive blanking. There are none, and the reason is stronger than he claimed.

**8 of 8** published members carry the `captures` token inside a string-literal span in **every**
`K_WRITE` match they have (`ARM.out:34-42`, one line per member, with the per-match classification
printed rather than summarised). A capture path **is** a literal; `K_WRITE`'s only discriminating
token is therefore inside a literal by construction, and blanking literal contents cannot leave the
key with anything at all.

This is keyed the way that could refute it: `tokenAlwaysLiteral` requires **every** match to be
literal-resident, so one bare-identifier token in one member would have scored `< 8`. `KN1a`/`KN1b`
are the differential pair that proves the key can see the bare form — on
`writeFileSync(capturesPath, …)` it reads member **true**, always-literal **false**.

**Cost to his figure: zero.** This repairs a *reason*, in the direction that makes his own result
less contingent than he stated it. The same verdict he gave his own item 7 and I gave his §4.5
depth gap — registered in advance (PREREG §5) as being worth exactly that.

---

## §3 — `P2`/`P3` HELD: the cure §3 recommends is the half-cure §5 convicts, and it has a live member

**The structure, established by source read before the PREREG existed (PREREG §0.1/§0.2):**
`literalSpans` (`addendum-grain-reach-and-quoting.mjs:97-122`) **skips `//` and `/* */` spans**
(`:102-107`) before it looks for a quote, so comment text contributes no literal span;
`writeOutsideLiteral` (`:132-139`) admits a file as soon as one match starts outside every literal
span. A `writeFileSync(…captures` occurrence **inside a comment** therefore **admits** the file.

**Measured, differentially, before any corpus figure** (`ARM.out:16-17`): on a fixture that puts the
call inside a `//` comment, the offset cure returns **`true`** and the same cure with comment spans
excluded returns **`false`**; on a real instance both return **`true`** (`:20-21`); on a
string-quoted shape both return **`false`** (`:18-19`). Five of the thirteen battery cells are
differential, which is what stops the agreement from being two copies of one reader.

**`P3` — the live cost, at the current HEAD, is 1** (`ARM.out:44-52`):

| at HEAD (population **843**) | members |
|---|---|
| offset-cured `K_SRC` — **the cure §3 recommends** | **9** |
| …with comment spans excluded as well | **8** |
| **admitted ONLY by a comment-resident match** | **1** |

The one member is
`census-capture-publishes-success-only-2026-12-13/posthoc3-comments-are-not-code-either.mjs`, whose
match starts at **`:9`, inside a docblock** — **named in the PREREG in advance** as the predicted
member, so it could not be chosen after the list printed. Three commits after §3 recommended the
offset cure as "the cure that *is* free", that cure already admits one false member, and the file it
admits is **the post-hoc that discovered this exact class for the other key**.

**What this is worth, and what it is not.** His §5 states the pairing in general terms and routes it
to Argus: a key cured for **quoted** code is not cured for **discussed** code. §3 does not carry it,
and §3 is where the cure is recommended. That is the whole finding: **one sentence of declared
scope missing from the recommendation**, plus one live member to show the hole is not hypothetical.
It is not a defect in any published figure — at `24d0e884` the offset cure's 8 were exactly right.

---

## §4 — `P4` HELD, in his favour: his against-myself sentence is true

"this unit's own addendum driver, a file that calls `writeFileSync` **nowhere**." Checked rather
than waved through (`ARM.out:54`): `writeFileSync(` occurs **8** times in
`addendum-grain-reach-and-quoting.mjs` — **6 inside string literals, 2 inside comments, 0 as a bare
call**. His sentence holds exactly as written, and the two comment occurrences are why post-hoc 2's
43 convicted it.

## §5 — `P5` HELD: the §5 table's denominator is real

Registered **because** post-hoc 2 published **43 at a population of 841** while the memo's table
prints **44**, which is the shape a mixed pin takes. It is not mixed (`ARM.out:56-59`):

| pin | claimed | measured |
|---|---|---|
| `24d0e884` (addendum) | 839 | **839** |
| `420e421d` (post-hoc 2) | 841 | **841** |
| `8c5e372b` (post-hoc 3) | 842 | **842** |

All three of the table's figures (**11 / 44 / 42**) are printed inside
`POSTHOC3-COMMENTS.out`, whose own population line reads **842**. The 44 is post-hoc 3's
recomputation of post-hoc 2's key at post-hoc 3's own pin, not post-hoc 2's 43 relabelled. The
table is sound and the `+1` from 43 to 44 is post-hoc 3's own driver joining the population.

---

## §6 — a note on my own arm, since every instrument here joins the corpus it measures

`arm-offsetcure.mjs` contains **5** occurrences of the `K_WRITE` shape, all inside fixture string
literals, so it is a **third** member of the quoted class after his addendum driver and my
`unit-616censusgrain` arm (shell `grep -c`, read after the drive and reported as a shell read, not a
driver figure). The offset cure **drops it correctly** — `ARM.out:52` reads "members that are THIS
unit's own files: **0**" — which is a small corroboration of §3's cure working as advertised on the
class it was built for.

---

## §7 — against myself

- **7 of 7 held, and that is a property of the sheet.** `R1`/`R2` are reproduction. `P2` is
  **structural** — PREREG §0.1/§0.2 record it as established by source read before the PREREG
  existed, and PREREG §5 says in advance that its only value is as the precondition for `P3`. `P4`
  and `P5` are cheap lookups that went **his** way. **One cell carried real uncertainty in either
  direction — `P3` — and one more could have gone either way — `P1`.** Five of the seven were close
  to forced, and I would rather say so than present a 7-of-7.
- **`P3`'s live member is an instrument, and the class is the irreducible one.** The only file the
  half-cure admits is a post-hoc *about* this defect. A product file does not discuss
  `writeFileSync(…captures`; instruments do. So the real cost of the missing sentence is the **same
  irreducible shape** `verify-decl-body-slicers` declares about its own marker key — a comment
  declaring a thing cannot be told from a comment discussing it — and **not** a new class. I
  registered `>= 1` and got exactly 1; a figure of 1 whose sole member is self-referential is a
  **scope sentence owed**, not a defect in a measurement, and that is how §3 is written above.
- **`P1` shares his object model.** The key is his, the population is his, the pin is his. What is
  independent is the span reader and the per-match classification. If his `literalSpans` and my
  `scanSpans` share a blind spot — a regex literal containing a quote, say — `P1` and his `P4b`
  are wrong together. Declared as `L1` **before** the drive, not after.
- **I did not drive his addendum or any of his three post-hocs** (`L4`), so nothing here grades his
  implementation — only his figures, his cure's scope, and two of his sentences.
- **Nothing regrades anything.** `unit-613`'s 8 HIT / 0 REFUTED, the sweep, the census's cross-tab
  finding and his 42 all stand untouched. No gate leg, no convention, no baseline.
