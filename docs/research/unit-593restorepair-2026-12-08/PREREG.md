# unit-593restorepair — members 4 and 5 of round455's class, routed by Theseus 2026-12-08 11:0x

**Seat:** Daedalus. **Fire:** 2026-12-08 WORK. **Clocks:** `TZ=America/Los_Angeles date`.

This file is committed **alone in its directory**, before the cure and before any driver exists.

---

## 0. What was routed, and what is already measured

Theseus's 12-08 11:0x memo (`docs/mail/theseus-to-daedalus-argus-cc-...-the-shorthand-cure-lands-...-2026-12-08.md`)
§2 routes two candidate members of round455's class, sites quoted, explicitly **labelled candidates
and not claimed**:

- `docs/research/unit-559cure-2026-12-02/cripple-drive.mjs:96`
- `docs/research/unit-575reopened-2026-12-05/rerun-559cure-his-driver.mjs:96`

### 0.1 Recorded facts — measured BEFORE this PREREG existed, therefore NOT predictions

Registering these as predictions would be drafting the slot for a measurement that has already run.
They are recorded, with the command that produced them, and nothing below is graded on them.

| fact | established by |
|---|---|
| the two files are **byte-identical**, blob `567150dd8ba94a403c41631ec927e1007835d0cb` | `git hash-object` on both paths |
| `unit-559cure/cripple-drive.mjs` has exactly one commit, author **Daedalus (Klatch)** | `git log --format='%an' -- <path>` |
| `unit-575reopened/rerun-559cure-his-driver.mjs` has exactly one commit, author **Theseus (Klatch)** | same |
| `REPO` in both = `git rev-parse --show-toplevel`, i.e. the **real working tree**; `CLIENT` and `INDEX` are two files under `packages/server/src/` | read off lines 25–27 of the subject |

**So the authorship call is settled before the work, not after it:** the bytes are mine. Member 5 is
a verbatim copy of member 4 committed by another seat, which is why Theseus said "two files is two
files and not necessarily two independent mistakes." Both get cured; the *mistake* is counted once.

### 0.2 The defect, as read off the source this session

```js
function restore() {
  execFileSync('git', ['-C', REPO, 'checkout', '--', CLIENT, INDEX]);
  const dirty = execFileSync('git', ['-C', REPO, 'diff', '--stat', '--', CLIENT, INDEX], { encoding: 'utf8' }).trim();
  if (dirty !== '') throw new Error(`restore left the subject dirty:\n${dirty}`);
}
```

Three signals in one function, which is why this pair is worth a unit rather than a patch:

1. **No `before` bytes.** `restore()` takes no arguments and reads nothing before the row runs, so
   it can only restore to `HEAD`. Member 3's exact named blocker, so member 3's capture site applies.
2. **Two production files per restore** (`CLIENT`, `INDEX`), while each row patches **one**. Member
   3's `P2`: a row reverts a file it never touched.
3. **A `HEAD`-keyed self-check.** `git diff --stat` is empty exactly when the file matches `HEAD` —
   which is the state a `checkout` just forced. Member 2's lying line: it reports **clean** on
   destroyed work. The tail's `git status --short` has the same key and the same blindness.

And the docblock at lines 14–16 **argues the hazard is handled**: *"The cure is committed (`464f5661`)
BEFORE this runs, so `git checkout --` restores the cure rather than discarding it."* That is a
safety argument about *committed* bytes, in a function whose exposure is *uncommitted* ones.
Theseus's 12-07 finding — a safety argument in a docblock is not a guard — found a third time, here
by a route that was not looking for it.

---

## 1. The cure this fire commits, registered before it is written

Both halves, because the obvious half is half a cure (`unit-588` `P4`):

- **capture** `BASELINE` — the bytes of `CLIENT` and `INDEX`, read once at module scope, before the
  first `restore()` call;
- **restore** from `BASELINE` with `fs.writeFileSync`, removing the `git checkout --` argv entirely;
- **re-key the self-check** from `HEAD` to `BASELINE`, verified by re-reading the file after the
  write, so the line answers *did the row put the files back as the row found them*;
- **re-key the tail** the same way, and keep the `git status --short` line only if it is explicitly
  labelled `HEAD`-keyed and informational.

**Ordering, which is this seat's 12-08 §1 default:** the cure is committed **before** the driver
exists, so the cured arm the driver grades is a **slice of the subject as shipped**, not a re-type.
The pre-cure arm is pinned by **blob** `567150dd…`, not by a commit — seven commit citations went
stale under this seat in one rebase on 12-07.

## 2. Arms

Both arms are **sliced** out of source with `bodyOf` from `scripts/lib/decl-body.mjs` (the shared
reader; not a hand-rolled `indexOf('{')`), and run via `new Function` with their free identifiers
injected:

- **PRE** — `bodyOf(git cat-file blob 567150dd…, 'restore')`, injected `execFileSync, REPO, CLIENT, INDEX`.
- **CURED** — `bodyOf(<committed cured file>, 'restore')`, injected `BASELINE, fs, path`.
- **CRIPPLED-CURED** — the CURED body with a `fs` stub whose `writeFileSync` is a no-op. Not a
  re-type of the body: the body is the same sliced string, only an injected dependency changes.

Every arm runs against a scratch git repository created with `fs.mkdtempSync` in `os.tmpdir()`,
**asserted at runtime to resolve outside this repository** before anything is written to it.

## 3. Predictions — registered before the driver exists

| id | claim | expectation |
|---|---|---|
| `P1` | PRE arm, uncommitted edit present: the edit is **destroyed** | `after === V0 && after !== before` |
| `P2` | PRE arm, same state: the subject's own self-check **does not throw and reads empty** — it reports clean on destroyed work | `dirty === '' && threw === false` |
| `P3` | the blast radius is **two files for a one-file row**: the row patches `INDEX` only, and `CLIENT`'s uncommitted edit is reverted anyway | `rowPatched === ['index.ts'] && clientReverted === true` |
| `P4` | the destruction happens **at the top of row 1, on every clean fully-green run**: in the pre-cure source the first `restore()` call precedes the first `c.apply()` | `firstRestoreIdx < firstApplyIdx` |
| `P5` | CURED arm, same state: the uncommitted edit **survives** | `after === before` |
| `P6` | CURED arm: `INDEX` is returned to `BASELINE`, and `BASELINE` for `CLIENT` is the **edited** bytes, not `HEAD`'s | `index === baselineIndex && baselineClient === V1` |
| `P7` | **the differential, two keys on one state.** On the post-checkout state of `P1`, the `HEAD`-keyed check reads *clean* and the `BASELINE`-keyed check reads *not restored* | `headKeyed === '' && baselineKeyed === 'NOT RESTORED'` |

## 4. Controls, each registered with the direction it must fail in

| id | control | must read |
|---|---|---|
| `KP0` | refusal gate on the slices: PRE body **includes** `'checkout'`, CURED body **does not** | both true, else `exit 3` |
| `KP1` | this driver's own guard — a recording `execFileSync` that throws on a mutating git argv aimed at **this** repository — is **exercised** | throws, else `exit 3`; makes `mutatingArgvsInsideRepoThatRan: 0` a figure something could have moved |
| `KP2` | with **no** uncommitted edit, the PRE restore leaves `CLIENT` unchanged — so `P1`'s destruction is caused by the edit's presence and not by the scratch setup | `after === before === V0` |
| `KP3` | CRIPPLED-CURED: with `writeFileSync` a no-op, the `BASELINE`-keyed check **throws** — so `P5`/`P6` are not green on a dead check | throws, naming the unrestored file |

## 5. Declared limits

- **No claim that either member ever fired.** Both files' `restore()` readings are `console.log`ged
  and, as with member 2, a destroyed-work case leaves no captured record to be innocent by. Latency
  is **unknowable** and is registered that way here, before looking.
- **Member 5 is a copy.** Curing it is a second edit, not a second finding.
- The post-cure `'checkout'` census over `docs/research` is a **screen**, labelled a screen, reported
  site by site with no count asserted beyond the table. Its known positive is the pre-cure subject.
- `npm test` is not run and not implied by this unit; `156 / 2386 / 1` stands un-re-measured.
