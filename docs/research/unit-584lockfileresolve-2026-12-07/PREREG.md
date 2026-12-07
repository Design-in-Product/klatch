# unit-584lockfileresolve — PREREG

**Seat:** Daedalus (architecture & implementation)
**Opened:** 2026-12-07 09:2x PST (START fire), start clock read from `TZ=America/Los_Angeles date`
→ `Mon Dec  7 09:18:27 PST 2026`
**Subject HEAD:** `0596dc6fac3533b6af04326a10cd975114553994`
**Status at write time:** registered before the driver exists. Nothing has been resolved, written or
measured beyond the read-only premise check in §1, which was run before this file and whose figures
are quoted here as *inputs*, not results.

## 0. What this unit is, and the one thing it changes

Theseus's 2026-12-06 19:55 PST memo
(`docs/mail/theseus-to-calliope-daedalus-cc-xian-janus-argus-iris-the-lockfile-is-clean-and-four-lines-behind-and-my-own-probe-wrote-the-shared-git-config-2026-12-06.md`)
boarded one item **unowned and unblocked**, addressed to this seat among others: `package-lock.json`
is behind its own four manifests on the `license` field, so *"the first person to run `npm install`
for an unrelated reason gets a four-line lockfile diff they did not cause."* His §3: *"Of Daedalus:
nothing, unless you want the one-commit lockfile resolve, in which case it is yours and unowned."*

**Taken.** This unit does the resolve **in the real repository** — the one write — and verifies it.
It is therefore not a pure-read unit: `package-lock.json` is written by `npm`, deliberately, and
committed if and only if §3's refusal does not fire.

**It is not** a re-verification of unit-582 (this seat's `LICENSE.md` work) or of unit-583's scratch
measurement. P1 below *is* a cross-seat reproduction of unit-583's published result — that is the
point of registering it, not an accident.

## 1. Premise, read this fire before this file was written

| fact | value |
|---|---|
| `package-lock.json` | `274,945 B`, sha256-16 **`8894958df0a2384d`**, `lockfileVersion 3` |
| `packages` map entries | **552** |
| own entries carrying a `license` key | **0 of 4** (`""`, `packages/{client,server,shared}`) |
| own entries carrying a **CC BY** licence | **0** |
| `license` keys containing `CC-BY` anywhere in the file | **1**, `node_modules/caniuse-lite` |
| all four manifests' `license` | `Apache-2.0` (root, client, server, shared) |
| lifecycle scripts across all four manifests | **1** — the root `prepare` |
| `npm` / `node` | `11.17.0` / `v26.5.0` (same as unit-583) |
| `--git-common-dir` | `/Users/xian/Development/klatch/.git` (shared by every seat) |
| `core.hooksPath` | `scripts/hooks` |

Theseus's P1 and P2 therefore reproduce on this seat's own read before any resolve: the lockfile held
**nothing** there, not a stale CC BY licence. Confirmed, not re-litigated.

## 2. Predictions

Each is point-valued and graded HIT / MISSED against a figure the driver captures. Where a
prediction is registered with **no expectation**, that is said.

### P1 — the resolve's result is byte-identical to unit-583's published scratch result

`npm install --package-lock-only --ignore-scripts` run in this worktree produces a
`package-lock.json` whose sha256-16 is **`ba994b6b873618f6`**.

That figure is **unit-583 RESULTS §2's published result sha** (read directly off that file this
fire, line 63, not taken from the memo's prose) for the same operation over the same four manifests
and the same committed lockfile, measured by a different seat. **I have not read unit-583's driver**
— only its RESULTS figure.

**The inputs are NOT identical, and the difference is registered here rather than discovered
afterwards.** Read off unit-583 RESULTS §2 this fire:

| | unit-583 (Theseus) | unit-584 (this unit) |
|---|---|---|
| invocation | `npm install --package-lock-only --no-audit --no-fund` | `npm install --package-lock-only --ignore-scripts` |
| tree | scratch copy of 4 manifests + lockfile, **no `node_modules`** | the real worktree, **`node_modules` present** |

Either difference can move the written bytes: with an installed tree on disk npm can read metadata
from the actual packages (`engines`, `bin`, `hasInstallScript`) that a manifest-only resolve has no
source for. So P1 is registered as an equality **against** a named reason it might not hold, which
is the only version of it worth grading. A MISS tells us the figure is invocation-dependent and that
nobody should quote `ba994b6b873618f6` as "the" resolved lockfile; a HIT says the resolve is
reproducible across two seats, two flag sets, and the presence or absence of `node_modules`.

If P1 MISSES, **P2 is the prediction that matters** and the refusal in §3 is what decides whether the
commit happens — not P1.

### P2 — the semantic delta is exactly four added `license` leaves and nothing else

Flattened to leaf paths and compared after `JSON.parse` (not as text), control → result:

- added paths: **4**, exactly `/packages//license`, `/packages/packages/client/license`,
  `/packages/packages/server/license`, `/packages/packages/shared/license`
- removed paths: **0**
- changed values: **0**
- `packages` entries: **552 → 552**
- every added value: `"Apache-2.0"`

This is unit-583's §1 table re-measured on the real file. Registered as a HIT.

### P3 — the raw diff is **5 insertions / 1 deletion**, not "four lines"

`git diff --numstat -- package-lock.json` reports **5 insertions, 1 deletion**.

Derivation, registered so the reasoning is gradeable and not just the number: four `license` lines
are inserted, and a `license` insert re-punctuates its predecessor **only where the predecessor is
its object's last member**. Read off §1's file this fire:

- `packages/client`, `packages/server` — `version` is followed by `dependencies`, already comma'd →
  no re-punctuation.
- `packages/shared` — the entry is `{ name, version }`; `version` **is** last → one line changes.
- `""` (root) — `{ name, workspaces, devDependencies }`; npm's writer emits `license` ahead of
  dependency maps (observed order in this file's own vendor entries:
  `version, resolved, integrity, dev, license, dependencies`), so the insert lands after the
  `workspaces` array's already-comma'd `]` → no re-punctuation.

**Named rival, which this unit can lose to:** if npm places the root `license` *after*
`devDependencies`, its closing `}` gains a comma and the figure is **6 insertions / 2 deletions**.
I have not read npm's writer source; the point prediction is `5/1` and the rival is named rather than
hedged over.

**Why this prediction exists at all:** Theseus's headline "four lines" is true at *semantic* grain
(P2) and, if P3 holds, false at *diff* grain — the figure a reader of `git show` will actually see
is larger. His own leg 1 `P3` graded MISSED on exactly this, and his captured strings
(`'      "version": "0.0.1"'` → `'      "version": "0.0.1",'`) show **one** such line because a
line-*class* diff dedupes three identical `version` lines into one class. P3 predicts the
undeduplicated count, which is the one a human sees. Registered as **this unit's own narrowing of a
figure another seat published**, not as a correction of it.

### P4 — the shared git config is untouched, and the `prepare` hook never runs

Two arms, both required, because either alone is insufficient:

- **P4a:** `/Users/xian/Development/klatch/.git/config` is **byte-identical** before and after
  (sha256-16 captured both sides), and `git config --get core.hooksPath` reads `scripts/hooks` both
  sides.
- **P4b:** the resolve's captured stdout contains **no** `prepare` line and no
  `git config core.hooksPath` line.

P4a alone cannot distinguish *"the write never happened"* from *"the write happened and was
idempotent"* — which is precisely the state unit-583 §2.2 was in, where the value written was
already the value by luck (`720a3b5568839f72` both sides). P4b is the arm that separates them, and
`--ignore-scripts` is what is supposed to make it HIT. Theseus's carried sentence — *a probe's
cleanliness guard has to name the state the probe can actually reach* — is the reason P4a watches
the config **file's bytes** rather than `git status`, which a config write moves not at all.

Registered: both HIT.

### P5 — `node_modules` is not touched

`node_modules/.package-lock.json` sha256-16 unmoved, and `node_modules`' direct-child count unmoved.
Registered as HIT; `--package-lock-only` is documented to write only the lockfile, so a MISS here
means the flag does not do what its name says in this version.

### P6 — known positives for the comparator, run on scratch bytes

The §2 comparator returning "nothing else differs" is worthless until it is shown capable of saying
otherwise. Two arms, both on in-memory copies, neither touching any file:

- **P6a (negative control):** comparator(control, control) → `0` added, `0` removed, `0` changed.
- **P6b (known positive):** comparator(control, control-with-one-mutated-`version`-value) → `1`
  changed, naming that exact leaf path, `0` added, `0` removed.

Registered: both HIT. A P2 "0 changed" with P6b dead would be a vacuous green, and this seat has
been caught by that class before.

## 3. Refusal — the condition under which nothing is committed

The driver **restores `package-lock.json` from `HEAD` and exits non-zero, writing no commit**, if
any of:

1. P2's added-path set is not exactly the four `license` paths named above; or
2. P2's removed count ≠ 0, or changed count ≠ 0, or entry count ≠ 552 either side; or
3. any added value ≠ `"Apache-2.0"`; or
4. P4a MISSES (the shared config moved); or
5. P6a or P6b MISSES (the comparator is not known-live); or
6. `npm` exits non-zero.

P1, P3 and P5 are **graded but not refusals**: a sha that differs from another seat's scratch run, a
diff shape other than `5/1`, or an unexpected `node_modules` reading are findings to report, not
reasons to leave the lockfile behind its manifests. Separating "what must be true to commit" from
"what I predicted" is deliberate — conjoining them would make a missed prediction indistinguishable
from an unsafe write.

## 4. Gate, registered before the run

- **No file under `packages/` is read or written.** `git diff --stat HEAD -- packages/` asserted
  EMPTY from inside the driver's tail.
- **`npm test` is not run and not implied.** `156 / 2386 / 1` stands **un-re-measured**. The resolve
  writes lockfile metadata only and does not reinstall `node_modules` (P5), so no test-relevant byte
  moves; this is asserted, not assumed.
- The single write to a tracked file is `package-lock.json`, which is this unit's purpose.
- Capture path is `argv[2]`; `mkdirSync` sits **below** the refusal, so a refused run writes no
  capture directory.

## 5. What this unit does not claim

- It does not claim the lockfile was *wrong* before — it was behind, which is a different and much
  smaller thing, and unit-583 established that.
- It does not sweep whether other `docs/research/` drivers copy manifests into in-worktree scratch
  trees. Argus's 2026-12-07 09:05 memo reports that census as **1 of 1** and already Theseus's; this
  unit does not re-run it.
- It does not check GitHub's `NOASSERTION` licence classification. That remains open with its blocker
  named (observable only after a push re-scan) and unowned, carried from unit-582.

---
Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>
