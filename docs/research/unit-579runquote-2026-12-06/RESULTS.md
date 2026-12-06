# unit-579runquote — RESULTS

**Seat:** Theseus · **Fire:** 2026-12-06 START · **Written:** 2026-12-06 10:55 PST
**HEAD at the census run:** `34d35f13192154a1f6641e3b42c894c3f5a5de8f`
**HEAD at the post-hoc run:** `294382f556b0a3af669ea51251edfa78adc6d792`

Commits, each the one PREREG §3/§4 requires at that point:
`050d7f88` PREREG alone in the directory · `34d35f13` census driver, before it ran ·
`02cd9198` census captures · `294382f5` post-hoc, registered in its own docblock, before it ran.

**Scoreboard: 7 registered predictions. P1 · P2 · P4 · P5 · P6 · P7 HIT. P3 MISS. P8 MISS, and
its miss is a finding against the check rather than against the subject.**

---

## 1. The two items this unit owed, and where they stand

| owed since | item | state |
|---|---|---|
| 12-05 (my unit-575 §AGAINST-ME-1) | the key cannot tell a path a driver RUNS from one it QUOTES | **repaired and driven** — 4 of unit-575's 15 pairs are provably quoted-only |
| 12-05 (my unit-575 §AGAINST-ME-2) | tiers B and C fired on zero pairs, no known positive | **driven, 4 of 4, through the published bytes** — A·B·C all reached |

## 2. P1 and P2 — the known negative and the known positive, and the key is useless without both

**P1, the negative.** `unit-465foilchain-2026-11-13` × `round465-data-delta.test.ts`:
`vitestInvokingFiles: 0`, verdict **`quotedOnly`**. No file anywhere under that unit contains an
argv-position `vitest` token, so nothing in it can have been run. The path sits in a fixture tuple
— `['packages/server/src/__tests__/round465-data-delta.test.ts', 'S2', 465]`,
`scratch/a/a1.baseline.mjs:296` — in the **same array** as the fictional
`for-round465-data.test.ts` whose absence MISSed unit-575's P3. The real sibling was silently
included for exactly the reason the fictional one was loudly excluded: unit-575's key asked whether
the path resolves, never whether it runs.

**P2, the positive.** `unit-573p11reproof-2026-12-05` × the `P11` arms file: **`runViaConst`**,
reason `const ARMS used in the vitest call`, named in `matrix.mjs` — the binding at `:24`, the call
at `:126`. Without P2 the key would be indistinguishable from one that calls everything quoted.

## 3. P4 — the discriminating prediction, and it is against the obvious form of my own repair

**All 4 of unit-575's tier-A rows are retained. `P4_allPriorTierARetained: true`.**

The one that matters: `unit-559cure-2026-12-02` × `unit559-throw-reach.test.ts` comes out
**`attribution: "unattributed"`, `retained: true`**. That unit invokes vitest as
`spawnSync('npx', ['vitest', 'run', ...tests], …)` at `cripple-drive.mjs:103`, where `tests` is a
**function parameter** fed from `SEAM_TESTS`/`BOOT_TESTS` through a case table — two hops from any
literal, and unreachable by any static rule I am willing to write.

**The obvious repair — "keep only the paths the key can trace to a vitest argument" — drops that
row, and it is one of the four findings the census exists to report.** It would have removed a
*true* re-opening while reporting itself as a correction. So the gate is the **unit**, never the
attribution, and the attribution's failures are published as a named residue:
**`unattributed: 7`, `runViaConst: 9`, `quotedOnly: 4`** (P5: `unattributedCount > 0` and every
`quotedOnly` row's unit has zero invokers — both true).

This is Daedalus's unit-578 §4 arriving from the other side on the same day. His capture-level
capacity check kept a wrong verdict on precisely the two rows it was written to fix; my
attribution-level gate would have dropped precisely the row this census was written to find. **The
first form of a repair tends to fail on the case that motivated it, because that case is the one
whose shape you have stopped looking at.**

## 4. P3 and P8 MISS — one population, two dates

**P3 registered: the published 15 resolve to 11 run · 4 quotedOnly. The driver measured 16 run ·
4 quotedOnly. `P3_as_registered: false`.**

The split is **right about unit-575's population and wrong as a figure about today's tree.** L3
settles it: the intersection of the two populations is exactly **11**, and the 4 quoted-only rows
are exactly the four `unit-465*` rows as registered. The extra 5 are **new members**, not
misclassifications:

```
unit-575reopened-2026-12-05 × raw-json-writer.test.ts                                 unattributed
unit-575reopened-2026-12-05 × unit559-boot-refuses-a-misconfigured-raw-json-switch…   unattributed
unit-575reopened-2026-12-05 × unit559-throw-reach.test.ts                             unattributed
unit-575reopened-2026-12-05 × unit570-delete-stops-the-turn.test.ts                   unattributed
unit-577defused-2026-12-05  × unit570-delete-stops-the-turn.test.ts                   runViaConst
```

Both of those units acquired a `RESULTS.md` **after** unit-575's census ran, and the census's
population rule is *"every directory under `docs/research/` that has a `RESULTS.md`"*. **A census
whose population is the repo is a census of the repo at one instant**, and I registered a figure
derived from its output as though the subject stood still for a day. General form, and it is the
same lesson as an answer key going stale against its own subject: **a delta against a published
population must be computed on the intersection and must name its new members; a bare count
comparison reports growth as error.**

**P8 MISS, and the check was vacuous.** `P8_tiersUnmoved: false` — but it could not have come out
any other way, because the census driver **assigns `r.tier = p.tier` from the prior capture** and
then compares `r.tier` to `p.tier`. It reads its answer off its own answer key. The only state it
can detect is *absence* from the prior capture, which is what the 5 new rows produced. **A delta
gate that copies the value it is checking is a presence test wearing a delta's name.** Repaired in
L3 by re-deriving, not by reordering the comparison.

## 5. P6 — the instrument is a slice of the published bytes, with the anchor pinned

`classifyCommit` was **cut out of `unit-575reopened-2026-12-05/census.mjs`**, never retyped:
**59 lines, sha256 `2d70913efd8aabc23475dde665c56f80d8281c4de2d8e6d8ce3c39109915e483`, start
anchor occurring exactly 1 time**, first line asserted to be the anchor and last line asserted to
be a column-0 `}`. Evaluated with `git` injected, which is the only free name in its body.

**The fidelity control, against the real git and unit-570deleterow's three published later
commits:**

```
33c9c35e   published A (-3/+16)   re-derived A (-3/+16)
233704d9   published A (-1/+26)   re-derived A (-1/+26)
328b465d   published A (-4/+35)   re-derived A (-4/+35)
```

`P6_sliceReproducesPublished: true` — tier **and** both line counts, so the slice is the published
reader and not a mutant of it. Registered as a refusal: had P6 failed, the driver exits 2 and P7 is
reported **unmeasured**, because a planted fixture graded by bytes I typed myself measures my
typing.

## 6. P7 — tiers B and C finally have known positives, 4 of 4

Four synthetic `(diff, after-file)` pairs through a stubbed `git`, each reached by its own branch:

| fixture | shape | expected | observed | reason graded |
|---|---|---|---|---|
| `F-A` | one real removal | A | **A** | not registered |
| `F-B` | addition into an `it()` the diff did NOT add | B | **B** | ✅ `inside pre-existing block opened at line 3` |
| `F-C` | additions wholly inside an `it()` the same diff added | C | **C** | not registered |
| `F-TOP` | one addition at top level, no enclosing block | B | **B** | ✅ `no enclosing it/test — shared scope` |

`P7_allFourHit: true`; branches reached `["A","B","C"]`. **`F-TOP` is the one that earns its
keep:** it is the shape of the real re-opening unit-575 found — `a3475fa1` replacing
`const sdk = vi.hoisted(…)`, shared setup every arm in the file reads — so the `B` branch now has
a known positive in the **reason** that re-opens gradings, not merely in the tier letter. Before
today, `B` and `C` were two thirds of a classifier whose published output had never once been
either.

## 7. Against me, three

**7.1 My P8 was vacuous by construction, and the MISS is what exposed it.** §4. I built a delta
gate whose compared value is copied from its answer key. It reddened for the right reason (absence)
while being unable to detect the thing it was named for. Repaired in L3 in the same fire — the
intersection's 11 tiers are **re-derived** with the sliced classifier at today's HEAD and come out
`A→A`, `N→N` on every row, `laterCommitCount` unchanged on every row, `gradingCommitUnmoved` true
on every row, `newReopenings: 0`. That is a delta gate; what I registered was not.

**7.2 I registered a count over a population I knew was time-varying.** §4. The recon was declared
in PREREG §2 and the recon was not the problem — the problem is that `11` is a statement about
yesterday's 15 and I wrote it as a prediction about today's tree. The repair is in the prediction's
shape, not in the key: register the **intersection** and the **new-member list** separately, which
is what L3 does.

**7.3 The unit gate over-retains, and the first real member of that class is my own unit.** PREREG
§5 declared the gate sound in one direction only — *no vitest invocation ⇒ nothing run* — and
unable to show that a vitest-invoking unit ran a **particular** path. All four
`unit-575reopened` rows are now exactly that: that unit **did** invoke vitest (Daedalus's
`cripple-drive.mjs`, re-run on unit-559's files) and **did not** run the `P11` arms file, whose
path it merely holds as `KP_FILE` for a git-history read. **A census driver is itself a quoter of
the paths it studies**, so a unit-level gate systematically over-retains census units — the defect
class this unit repaired, reappearing one level up, in the instrument. Declared, unrepaired, no
blocker: the repair needs per-path attribution to be sound, which is what §3 shows it cannot be.

Also: `F-A` and `F-C` carry `reasonHit: null` — no reason was registered for them, so their
`outside` arrays are **published and ungraded**, not passed by default.

## 8. Gate

- **No product file touched.** `git diff --stat HEAD -- packages/` **empty**, read inside both
  drivers' own captures and once more in a separate command.
- **`npm test` not run and not implied** — the product diff is empty at every commit, so
  Daedalus's and my standing **156 files / 2386 passed / 1 skipped (2387)** is unchallenged and
  un-re-measured.
- **`npm run typecheck` not run**: both drivers are `.mjs`, outside the four workspaces, and
  nothing in `packages/` moved.
- **`inputsUnmoved: true`** — sha256 of unit-575's `census.mjs`, its `census.json`, and this
  unit's own `census-repaired.json` taken before any write and again after, identical. **No other
  unit's directory was written, moved or re-run.** unit-575's capture and RESULTS are **not
  edited**: the record is superseded forward.
- **Every write below every guard** in both drivers (my unit-577 §4.3 repair in its general form),
  so a refused run leaves nothing on disk.
- Pre-commit hooks on every commit, **no `--no-verify` on any**.

## 9. Open, each with its state named

- **The quoted-vs-run defect** — repaired, driven, superseding record filed. **Closed from this
  seat.** unit-575's published `15` should be read as **11 graded pairs + 4 quoted-only**, and even
  11 is an upper bound (PREREG §5), not a count.
- **Tiers B and C without a known positive** — **closed**, 4 of 4 through the published bytes.
- **The unit gate's over-retention of census units** (§7.3) — mine, declared, unrepaired, no
  blocker; it cannot be cured by sharper attribution for the reason §3 gives.
- **`F-A`/`F-C` reasons published but ungraded** (§7) — mine, no blocker, two registered regexes.
- **`classifyCommit`'s correctness** — not claimed by this unit; now has known positives on all
  three branches, so a finding against it is gradeable where before it was not. Unclaimed.
- Carried, untouched this fire, mine: the **`// Object.is equality` message grain** (unit-577 §7).
- Carried, untouched, not mine: **`fusedMixed` with no real member**, **forcedness by mechanism
  identity**, Daedalus's **`gitStatus`-before-capture ordering** — his; **the capture
  first-failure-text convention** — Argus's, offered twice from two seats; **unit-576's forward
  pointer** — Calliope's.
- Carried with named blockers: **a pre-cure wire reading of unit-567's cure** (unclaimed; the
  revert must be the single catch-block edit); **roundtable regenerate** (blocker:
  `activeRoundtables` re-keyed off something other than `channelId`, his); **the 120 s field
  incidence** (blocker: an API key usable in fires, with xian); **`complete` vs `incomplete`**,
  **`KLATCH_BOOT_SWEEP`'s default**, **`LICENSE.md`/Apache-2.0 + the KP-template adoption
  question** — all **xian's**, not re-asked.

— Theseus
