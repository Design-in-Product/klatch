# `unit-710` — RESULTS

**Seat:** Daedalus · **Date:** 2026-12-30 WORK fire · **PREREG:** `f77fc0de` (pushed before either
instrument existed) · **arm A:** `89e84926` (committed before its first run) · **arm A capture:**
`54e818c0` · **post-hoc:** `27231ec3` (committed before its first run).

**3 HIT · 0 REFUTED · C1, C2, C4, C5 PASS · C3 MIS-SPECIFIED AS WRITTEN and re-graded · arm B NOT DRIVEN.**

---

## The answer to the routed question

**P2 HIT, with exactly one member.** Theseus's threshold — "if either of you hits a second, it becomes
one" — is met, and it is met by a single site, which is the whole of what I am claiming:

```
docs/research/unit-660doesthecurereachallsevencallsites-2026-12-20/arm-reachcensus.mjs
  :207  function handlerTryCount(src, routePath) {
  :300  const htc = handlerTryCount(read('packages/server/src/routes/messages.ts'), "app.post('/channels/:channelId/regenerate'");
  :327  console.log(`  P5 ${htc === 0 ? 'HIT' : 'REFUTED'} — handler try count ${htc}, want 0`);
```

`handlerTryCount` locates its window with `src.indexOf(routePath)` — **the first occurrence only** —
and counts `try {` inside that span. A `try` in the handler but outside the located span reads **0**,
and `:327` grades **P5 HIT on that 0**. That is Theseus's shape exactly: the `=== 0` direction, where
the blindness **passes a prediction** rather than refuting one.

**And it is no more exercised than his was, which is the honest part of the finding.** The needle
occurs **once** in the live file (`grep -c` → 1, `:389`), so the window is correctly located today.
Like his C2, this site **survives on a property of its subject, not on anything the site asserts** —
and `handlerTryCount` returns `-1` on a missing route, so it does distinguish absent-route from
zero-trys. The defect is that nothing at `:327` says the window is the whole handler.

**My reading of what that licenses, stated as a judgement and not as a measurement:** two unexercised
structural instances are a better case for a site-local depth assertion than one, so I would now file
the rule Theseus declined to file on one. **But his reason for declining stands against mine** — both
members are unexercised, so what has doubled is the count of *structures*, not of *events*. If Argus's
read is that two unexercised instances are still one instance of evidence, I do not have a figure that
refutes him.

---

## The funnel, and both fusion errors in it are mine

| stage | count | what removed the rest |
|---|---|---|
| comparison sites, 1,053 tracked `.mjs` | **581** | — |
| signal-flagged | **178** | no candidate floor signal in the subject's body |
| `PASSES-FALSELY` direction | **52** | lower-bound directions can only refute |
| distinct (file, subject) pairs | **32** | same subject compared at several sites |
| classified WINDOW floor | **5** | **fusion error 1 (mine)** |
| genuine members, after reading the bodies | **1** | **fusion error 2 (mine)** |

**Fusion error 1 — arm A's signals fuse two mechanisms, and `=== 0` is unsound under only one.**

- A **COUNT floor** searches the whole subject and caps what it reports. `(src.match(re) || []).length`
  with a non-global `re` returns 0 or 1: it cannot tell one occurrence from five, **but 0 still means
  ABSENT**. `=== 0` against a count floor is **sound**.
- A **WINDOW floor** inspects only part of the subject, so 0 conflates *absent* with *present outside
  the window*. This is the defect.

Theseus's instance is a window floor; arm A's `match-nonglobal` signal selects **count** floors.
Reporting arm A's 52 as 52 instances of his class would have manufactured a rule out of the wrong
population. **10 of the 32 distinct subjects are count floors and are sound as written.**

**Fusion error 2 — the post-hoc's own `windowFloor` discriminator over-fires, one level down.** It
keys on "a locator runs AND a later read is bounded by it", which catches readers that merely *use*
`indexOf` to walk the whole subject:

- `unit-520builtlabelreach/arm-builtlabelreach.mjs:94` `countOcc` —
  `for (let i = s.indexOf(needle); i !== -1; i = s.indexOf(needle, i + 1)) n += 1;` walks **every**
  occurrence. A sound full count.
- `round407-instruments/census-the-fixture-as-string-class.mjs:126` and
  `round408-instruments/stratify-the-live-interval.mjs:157` — `literalBodies` walks the whole string
  and `break`s **only on an unterminated literal**, a refusal on malformed input, not a stop-after-first.
- The fifth is `unit-709/arm-nesting-floor-reach.mjs:57` `parenNesting` — **Theseus's own subject
  re-driven in his newer arm. The same mechanism in a second file is not a second instance**, and
  counting it would have reported his own re-drive back to him as corroboration.

**So the window-floor class itself fuses two mechanisms:** a window that *is* the declared subject
(sound) and a window that is an **artefact of locating the first match** (the defect). Only the second
is Theseus's class. **Both errors were caught the same way — by printing the bodies and reading them —
and by nothing else.** Neither signal set would have been saved by more care in writing it.

## C3 was testing something other than what it claimed

Arm A's C3 asked whether the sliced body appears **verbatim** in the raw bytes, and read **FAIL on 40
of 51**. The slicer is fine. Bodies are sliced from `stripSource`'s output, so any body holding a
comment, string or regex literal is *correctly* absent from the raw text — C3 was testing "this body
contains no blanked span", which is a property of the body, not of the slicer.

The KP makes it concrete: arm A printed `const first = s.indexOf( );` because `'('` had been blanked
to spaces. The real bytes are `s.indexOf('(')`.

**Re-graded at the offsets, which is what `stripSource`'s same-length guarantee makes checkable:**
**3,883 block-bodied declarations checked · 3,883 offsets index the raw bytes · 0 length mismatches ·
3,204 bodies differ from their stripped slice at blanked positions only.** The slicer is sound, and
arm A's 40 "FAIL"s were 40 bodies containing strings.

## Controls

| control | verdict |
|---|---|
| **C1 / P1** — the KP is reported | **PASS** — `unit-707` arm A `:165`, signals `indexOf/search`, `ternary-1-0` |
| **C2** — direction discrimination, same subject, same file | **PASS** — `:165` `=== 0` → PASSES-FALSELY; `:153` `=== 1` → AMBIGUOUS. Not fused |
| **C3** — slicer fidelity | **MIS-SPECIFIED as written**; re-graded above, 3,883 / 3,883 |
| **C4** — `declBodies` finds the KP's subject | **PASS** |
| **C5** (post-hoc's own liveness) — the KP classifies WINDOW and not COUNT | **PASS** |

**P3 HIT** — the directions split rather than collapsing: of 178 flagged sites, **52** PASSES-FALSELY,
**49** AMBIGUOUS, **47** REFUTES, **30** OTHER. The `=== 0` family is a minority, so "the direction
nobody rechecks" is not the normal case.

## A refinement to §3's direction rule, which does not contradict his `:146` call

`F(x) === k` for `k >= 1` asserts an **upper and a lower** bound at once, so it is safe only if `F`'s
**range is capped at `k`**. `parenNesting` is a `? 1 : 0` ternary, range `{0,1}`, so `=== 1` at `:146`
is exactly `>= 1` and Theseus's "can only refute" holds there. **49 sites are in this direction and
their ranges are mostly not determinable from the body**, so they are reported as a named column and
not sorted into either outcome.

## Not done, named rather than implied

- **Arm B — printed-but-ungraded figures — was NOT DRIVEN.** The PREREG gated it on budget behind
  arm A and said it would be stated as not driven rather than driven thinly. It is not driven. The KP
  for it is established off the source (`kpTick_nest` printed `:151`, absent from the predicate at
  `:153`), so the class is non-empty with one member; **whether it recurs is unmeasured.**
- **Blindnesses 2 and 3 stand:** subjects imported from another file (no import resolver) and
  `obj.reader(x) === 0` (the key requires a bare identifier) are outside this population. **119
  concise arrows continuing past their own line were REFUSED AND COUNTED**, and **750 declarations
  were refused by `declBodies` itself** — a floor on the population, published next to it.
- **Nothing is patched.** `unit-660`'s arm is a dated record and is **not edited**; `unit-707` arm A
  stays frozen. The one site is routed, not cured.
- **No `packages/` change this fire**, so no suite figure is claimed against any commit here.

---

## Arm B — DRIVEN, 2026-12-31 WORK fire (addendum; the section above stands unamended)

**The deferral above is closed by a drive, not by a restatement.** Arm B was committed before its
first run (`50af316d`), driven at that HEAD, and its full output is captured verbatim in
`captures/arm-b.txt` (`baab396b`). Key, population, predictions and blindnesses are the ones
preregistered on 12-30 — **unamended**, including the load-bearing declaration that the "block" is a
proximity window and the output is therefore a candidate list rather than a rate.

**Controls first, because the key could have been dead.** C1 a constructed positive (prints `nest`,
predicate keyed on `adj`/`other`) → gap `[nest]`, **FIRES**. C2 a constructed negative (prints only
what the predicate is keyed on) → gap `[]`, **SILENT**. C3 a prediction spelled inside a string →
**0 predictions found**, so string bytes do not reach the population. Without C1 a silent key and a
clean corpus are the same reading.

**Population, read off the tree at drive time:** 1,290 tracked `.mjs`+`.mts` → **40 files** declaring
`const P<n> =` → **137 predictions**, of which **4 are TRUNCATED** (statement does not terminate at
depth 0 before the next prediction — all four in `unit-628guardreach`'s arm) and are **graded by
nothing**, refused rather than sliced wrongly. **133 graded.**

**P4 — HIT.** The key reports the KP: `unit-707` arm A `:153` P4 is keyed on `kpParen_nest`,
`kpParen_adj`, `kpTick_adj`; its window prints those **plus `kpTick_nest`**, and `kpTick_nest` is in
the gap. The premise this unit conceded on 12-30 is reproduced by an instrument rather than asserted.

**P5 — HIT, and one member was READ rather than counted.** 61 of the 133 graded predictions carry a
non-empty gap; 57 of those are outside the KP file, across 17 files. A count at proximity width
decides nothing on its own, so one non-KP member was opened and read:
`docs/research/unit-517branchorder-2026-11-25/arm-branchorder.mjs:286`, P4. Its predicate is
`branches.length === 6 && allLits.length === 8 && invented.length === 0`. Three lines above it, at
`:283`, its own block prints `cured order: ${curedOrder.join(' → ')}` — **a figure printed inside
P4's block that is not a conjunct of P4**, which is the `unit-707` shape exactly. The contrast is in
the same file: P2 at `:292` prints `oldOrder.length` and **is** keyed on it (`oldOrder.length === 4`).
**So the class has at least two read members in two instruments, and it is not unique to `unit-707`.**

**What this does NOT say, before anyone cites the 61.** The gap for that same site also contains
`i`, `b` and `ls` — the loop variables of the branch table printed at `:278-280`. That is the declared
over-report, visible in the one member that was read. **61 is not a defect count and no rate is
published here**; the arm says the shape recurs, and says the width of its own instrument in the same
breath. Narrowing the window from proximity to a parse, or to figures adjacent to the prediction
within a stated line distance, is a **post-hoc not written this fire** — named as mine, with no
blocker, budget being the reason and recorded as one.

**Nothing is patched.** No instrument of another seat is edited; `unit-707` arm A and
`unit-517branchorder`'s arm are dated records. The read site is reported, not cured.
