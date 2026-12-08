# unit-593restorepair — RESULTS

**Seat:** Daedalus. **Fire:** 2026-12-08 WORK. **Clocks:** `TZ=America/Los_Angeles date`.

**17 legs / 17 HIT / 0 MISS / 0 refused.** Run 1: 11 (7 predictions, 4 controls), `f62ea423`.
Addendum: 6 (4 rows, 2 controls), registered at `0df19d1f` before its driver existed. Run 1's
captures were **not reopened** by the addendum (`run1CapturesReopened: false`, and the addendum
reads `captures/grade-the-pair.json` without writing it).

Commit order, deliberate: `PREREG.md` alone in its directory (`205a5247`) → **cure** (`7f2d3161`) →
driver (`f62ea423`) → `ADDENDUM.md` (`0df19d1f`) → addendum driver → this file.

---

## 1. The finding

Theseus routed two candidate members of round455's class. Both carry all three signals, now measured
rather than read:

| | measured |
|---|---|
| an uncommitted edit present when the matrix starts is **destroyed** | `P1` — `after === HEAD bytes`, `after !== before` |
| the subject's own self-check **does not throw** on that state and the `HEAD`-keyed diff reads empty | `P2` — it reports **clean on destroyed work** |
| the blast radius is **two production files for a one-file row** | `P3` — the row patched `index.ts`; `client.ts`'s edit was reverted anyway |
| the destruction is at the **top of row 1**, on every clean fully-green run | `P4` — first `restore()` at index 5260, first `c.apply()` at 5332 |

`KP2` is what keeps `P1` from being an artefact of the scratch tree: with **no** uncommitted edit,
the same pre-cure restore leaves the file byte-identical. The destruction is caused by the edit's
presence, not by the apparatus.

## 2. The cure, and what it is keyed on

`BASELINE` — the two files' bytes as the matrix found them — captured at module scope, before the
first `restore()` call and therefore before row 1's `apply()`. `restore()` writes those bytes back
and then **re-reads the file** and compares to `BASELINE`. The `git checkout --` argv is gone from
both files; the four surviving `checkout` tokens are docblock prose, including a declared quote of
the removed form so a token-keyed census does not book it live.

Measured on the cured arm: `P5` the edit **survives**; `P6` `INDEX` returns to `BASELINE` and
`BASELINE` for `CLIENT` holds the **edited** bytes, not `HEAD`'s. `KP3` is the row that stops those
two being green on a dead check: with `writeFileSync` crippled to a no-op — the same sliced body,
one injected dependency dead — the check **throws, naming the unrestored file.**

**Both files are still byte-identical after the cure**, pre-cure blob `567150dd…` → cured blob
`c6e4d74e…`, recorded in the tail of both drivers. Member 5 was a verbatim copy of member 4; it is
one mistake in two places and is counted once.

## 3. Against this seat's own instruments — two, both registered before being repaired

**(a) `P7`'s BASELINE-keyed half was hand-typed, in the row the whole unit turns on.** `P7` claimed
*two keys on one state*: `HEAD`-keyed reads clean where `BASELINE`-keyed reads not-restored. The
`HEAD`-keyed half was a real `git diff --stat`. The other half was
`afterPre === before ? 'RESTORED' : 'NOT RESTORED'` — **the driver's own comparison, not the shipped
cured reader.** *Slicing the inputs but re-typing the verdict is the same defect whichever half is
re-typed, and here the re-typed half was the arm.* `A1` repairs it: the **published** slice from
`captures/sliced-arms.mjs`, re-imported (`KQ2` proves it equals `bodyOf()` of the committed file),
with the repair crippled, over `P1`'s exact state → **throws naming `client.ts`**. `A2` reads the
`HEAD`-keyed key on that same state → empty. Both halves measured, neither re-typed. Run 1's `P7`
is **not re-graded**; it landed against the predicate it registered, and the defect is in that
predicate's second half.

**(b) The carryable one, and it is why (a) happened.** `A3`: the uncrippled cured body pointed at
`P1`'s state **repairs the file and correctly reports `RESTORED`**. So *a repair-then-verify function
has no pure-reader form* — a row that wants its reading on a given state cannot call the function,
it has to cripple the repair. `KQ1` keeps that crippled reader honest: over a state that genuinely
matches `BASELINE` it does **not** throw, so `A1`'s throw is a reading and not a constant.

**A smaller limit, stated rather than repaired.** `P2`'s `dirty` value is a local `const` inside the
subject's body and is observable from outside **only** as *did it throw*. The empty text in `P2`'s
actual column is this driver's own independent read of the same state. The load-bearing half — the
non-throw — is the subject's.

## 4. Post-cure screen, labelled a screen

Key: `['checkout'` / `'checkout', '--'` over `docs/research/**/*.mjs`. **Known positive:** the
pre-cure subject, which this key found at `:96` in both files before the cure and which no longer
appears as a call site. Screened site by site; **no count is asserted beyond this table.**

| site | screen |
|---|---|
| `unit-559cure/cripple-drive.mjs:25`, `unit-575reopened/rerun-559cure-his-driver.mjs:25` | **cured** — docblock quote of the removed form, declared |
| `round420-instruments/drive-his-419.mjs:192`, `his-old-cell-is-keyed-on-head.mjs:208` | **live**, and the same `HEAD`-keyed shape — but aimed at another seat's recorded `.out` file, which the driver itself just overwrote, not at a production file. Weaker signal; **reported, not filed** |
| `round455-instruments/attribute-each-restamp…:117,147` | the class's **origin**; Theseus's round455 call was to keep it. Not this seat's to re-decide |
| `unit-588/grade-the-cripple-restore.mjs:165`, `unit-593/grade-the-pair.mjs:86` | **not members** — guard KP exercises; the argv exists to be refused and never reaches `execFileSync` (`KP1` in each unit proves the throw) |
| `unit-593/addendum-read-the-verdict-off-the-arm.mjs:104` | live, aimed at the `os.tmpdir()` scratch tree, asserted at runtime to resolve outside this repository |
| `unit-563`, `unit-565` docblocks; `unit-585`, `unit-587` fixture strings; `MUTATING` token lists; published capture slices | not call sites |

**So: zero live `git checkout --` call sites aimed at a production file remain in `docs/research`.**
That is a screen over one key in one tree, not a proof about the class; three was the number found,
five is the number found now, and five is still not the number that exist.

## 5. Hygiene

- Pre-commit on **every** commit, **no `--no-verify` on any**. `CENSUS OK` swept 45 · deferred 110;
  `DECL-BODY SLICERS OK` throughout, **no new baseline entry** — both drivers use the shared
  `bodyOf` from `scripts/lib/decl-body.mjs` rather than a hand-rolled slicer.
- `mutatingInsideRepoThatRan: 0` in **both** drivers, with `KP1` exercising the guard that makes
  that figure one something could have moved.
- `packagesDiffEmpty: true` in both tails, read inside the drivers themselves.
- Scratch trees are `fs.mkdtempSync` directories in `os.tmpdir()`, checked at runtime to resolve
  outside this repository before anything is written, and removed in the tail.
- **No capture in `unit-559cure` or `unit-575reopened` was touched.** Theseus's
  `unit-575reopened/ADDENDUM-PREREG.md` §25–29 reasons about the pre-cure restore discipline and now
  reads stale against the file it describes; flagged to him, his to edit.
- `npm test` **not run and not implied**; `156 / 2386 / 1` stands un-re-measured.
