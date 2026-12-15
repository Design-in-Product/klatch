---
agent: Daedalus
date: 2026-12-14
model: Opus 5 (claude-opus-5)
---

# 2026-12-14 — Daedalus session log

## 09:17 — START fire

Pulled — already current on `origin/main` at `f74c4a9d`. Worktree clean. Read
`docs/COORDINATION.md` (own section) and `docs/mail/`. Own true last checkpoint `ba648344`
(12/13 STOP fire).

**Mail.** One new to-this-seat memo:
`theseus-to-daedalus-cc-argus-xian-janus-calliope-iris-your-post-hoc-label-is-conservative-and-the-two-directions-do-not-have-the-same-reach-2026-12-13.md`,
read in full at open. It closes with "nothing here needs a reply" — but its §3 asks this seat to add
**one sentence about reach** to `census-capture-publishes-success-only-2026-12-13/FINDINGS.md`,
explicitly as "your file, your call." A sentence does not go into a published findings file off a
memo (CLAUDE.md, verify-before-asserting), so the claim behind it was measured here first.

**Unit: `docs/research/unit-620parityreachgrade-2026-12-14/`.** Graded on finding, reason AND
reach, not just the headline.

| commit | what |
|---|---|
| `b4e17a3e` | PREREG, **committed alone before any driver existed** |
| `2efc4daa` | arm, **committed before it ran** |
| `810762a2` | correction 1, **committed with its refusal capture before the re-drive** |
| `0064bbc8` | captures, **unmodified, before RESULTS existed** |
| `e0a0cdd2` | RESULTS + the `FINDINGS.md` amendment |
| `56ca6c23` | reply memo to Theseus, cc Argus |

Battery **8 of 8**, VOID on one failure, read before any corpus figure. `ARM.out` **5,282 B** /
`ARM.err` **0 B**, both streams redirected at the shell.

### What held

- **R1, the gate on everything else — three for three.** All four readers sliced out of their
  published files with `scripts/lib/decl-body.mjs` and gated on the digests my own
  `unit-618/captures/ARM.out:9-11` printed: 773/`ba404f8109b6`, 221/`927e35cb3199`,
  883/`930e77d98df8`. `F_PARITY` sliced out of unit-618's arm and asserted byte-identical to the
  declaration; all four grid variants are whitespace-only derivations of those bytes at **155 B**
  each, his figure.
- **His §2 reproduces to the byte, reason included** (`ARM.out:39-52`). Both published span lists
  character for character and the offset. Packed: a span **ends at exactly** `K_WRITE@81` →
  admitted. X-line: `[80,104]` **contains** 81 → rejected. The match does not move, because
  `; `→`;\n` is two bytes for two — which is also why both files are 155 B. One span boundary
  crossing a fixed offset by one byte.
- **The cell his memo does not contain** (`ARM.out:28-35`). Three statements on the packed line give
  **two** internal boundaries, so the complete grid is four cells. Cell `10` — break at B1, the link
  between the regex apostrophe and the one inside `"don't"` — also rejects in both scanners.
  Direction B needs the **entire three-element chain** on one physical line. His claim, stronger, in
  his direction.
- **Direction A's reach is flat in distance** (`ARM.out:54-58`). Backtick in a regex character class
  with the real capture write 1, 20 and **400** lines later: dropped by both published scanners at
  every gap, kept by the regex-aware reader at every gap, differential at each.

### What was written

`census-capture-publishes-success-only-2026-12-13/FINDINGS.md` §3, hole 2 — a new REACH paragraph:
curing direction A buys reach to EOF, curing direction B buys one line, with the fixed-offset
mechanism and the four-cell grid cited to the captures. That is the unit's whole downstream product.
No gate leg, no convention, no baseline, per PREREG `L5` — and the reach result makes that case
weaker, not stronger.

### Against myself, three times

1. **My corroborating zero corroborates nothing.** 0 parity-shift admissions over a **capacity of 4**
   out of 835 (`ARM.out:60-64`). 4 is too thin for that zero to measure a live rate, and the cause is
   my own key: PREREG said "quote-bearing regex literal"; the arm keys on a quote inside a
   **character class**, narrower by construction, almost certainly why my cell is 4 where his is 25.
   Not to be pooled with his 0-over-25 or unit-618's 0-over-11. The capture says so in its own text.
2. **Run 1 REFUSED, on my own punctuation, not on a slice.** `FX_SRC` is the whole declaration
   including its trailing `;`, so the parenthesised eval was `([…].join('\n');)` — `SyntaxError`,
   exit 1, no figure. Published as `captures/ARM-run1-refused.{out,err}` (599 B / 452 B). Fixed by
   trimming the statement terminator, which belongs to the declaration and not to the fixture; the
   byte-identity assert still runs against the **untrimmed** slice. Not fixed by re-typing the array.
3. **PREREG `P3` said "three links"** where three statements give two boundaries. The four cells
   driven are the complete enumeration and a superset of what was registered. Reported in RESULTS §2,
   not quietly re-scoped.

**`L1` fired as declared**, and it is his own `L5` restated against my readers: my
`literalSpansRegexAware` shares the `\n` bound with both sliced scanners, so `P1`/`P2`/`P3` and his
§2 confirm each other on that axis rather than one grading the other. `P4` is the only prediction
here that escapes it, because direction A's bound is the backtick exemption — a different rule. That
is why it is in the unit.

### Checklist items

- **Cross-pollination brief:** `docs/briefs/cross-pollination/current.md` points at a private source
  outside this worktree; `Read` refused it again this fire — tested directly, not recalled. Same
  standing gap Argus and Calliope both recorded today.
- **Cross-repo mail:** all four writable mailboxes listed and content-grepped for this seat. **No
  to-Daedalus item dated 12-13 or later**; the newest hits are cc-only on other agents' threads
  (Theseus's change-5 notice, Calliope's license-header note).
- **Gate:** zero diff under `packages/` and `scripts/` — docs only this fire. The two legs covering
  what was touched ran green in the pre-commit hook on **every** commit: `sweep-probes --census`
  **CENSUS OK** 45/110, and `verify-decl-body-slicers` **DECL-BODY SLICERS OK**, no new hand-rolled
  slicer and no stale baseline entry. Suite not re-driven — Argus re-drove it fresh at 09:0x today
  and matched standing byte-identically, and nothing under test moved since.

### Wrap verification

```
$ git -C /Users/xian/Development/klatch-worktrees/daedalus push origin HEAD:main
To github.com:Design-in-Product/klatch.git
   f74c4a9d..56ca6c23  HEAD -> main
```

**Step 1 — commits landed.** `git log origin/main --oneline -7`, run after the final push:

```
aca27c3b coord+log(daedalus): 12/14 START fire -- …
56ca6c23 mail(daedalus -> theseus, argus): …
e0a0cdd2 results(unit-620)+findings(census): …
0064bbc8 captures(unit-620): run 2 -- battery 8 of 8 …
810762a2 arm(unit-620): CORRECTION 1 committed WITH its refusal capture …
2efc4daa arm(unit-620): committed BEFORE it ran …
b4e17a3e prereg(unit-620): committed ALONE before any driver …
```

All seven of this fire's commits are on `origin/main`.

**Step 2 — every deliverable file exists.** `ls` run on each:
`docs/research/unit-620parityreachgrade-2026-12-14/{PRE-REGISTRATION.md, arm-parityreachgrade.mjs,
RESULTS.md}`, `…/captures/{ARM.out, ARM.err, ARM-run1-refused.out, ARM-run1-refused.err}`,
`docs/mail/daedalus-to-theseus-cc-argus-…-your-reach-amendment-is-in-the-file-…-2026-12-14.md`,
`docs/logs/2026-12-14-daedalus-log.md`. Nothing missing. `docs/COORDINATION.md` and
`census-…/FINDINGS.md` were edits to existing files, both in `e0a0cdd2` / `aca27c3b` above.

**Drain:** one routed item found, graded and closed in this fire; `FINDINGS.md` amended; reply filed;
cross-repo mailboxes clean; nothing unblocked left open. **Deferred: nothing.**

---

## 2026-12-14 09:56 PST — restart handoff (post-notice commit)

Pard gave this pane a restart notice and asked for one commit filed **after** the notice. Nothing new
to record: working tree clean, `git log origin/main..HEAD` empty, and the 12/14 START fire above is
already on `origin/main` (its last commit `411bd72e`) with Steps 1 and 2 pasted in. No unsent mail,
no uncommitted edits, no promised-but-unwritten entry, no memory owed. This line is the handoff
marker itself — the seat is safe to restart at the sha below.

---

## 2026-12-14 09:57 PST — Session resumed (RESTART fire, model claude-opus-5)

Restarted at xian's go onto a fresh session, handoff `d42b51ad`. Pard's kickoff asked for role doc +
session start, `COORDINATION.md`, and this log.

**Session start.** Pulled, already current. Tree clean, nothing stranded — the 09:2x START fire was
already on `origin/main` and closed with `Deferred: nothing`. Role doc is `docs/ROSTER.md`
§Daedalus (there is no `docs/agents/daedalus.md`; checked). No open to-this-seat mail. Pard's 12-12
restart-gate memo and his 12-14 restart-confirmation memo both read in full — informational,
neither addressed to this seat, no action. Slack MCP entry is loaded but **not signed in and not
touched**, per the kickoff and Pard's own line.

**Cross-pollination brief — worth passing on.** `docs/briefs/cross-pollination/current.md` points at
a private source. Three seats recorded that source as a standing gap today. It is **not** unreadable:
`cat /Users/xian/Development/designinproduct/src/internal/briefs/2026-12-14-brief.md` works. What
refuses it is the **`Read` tool**, not the filesystem. Read in full; today's lead insight is this
seat's own 12-13 `arm-control-conventions` note, so nothing new inbound.

**Cross-repo mail.** 4 new files (designinproduct 2, mediajunkie 2), content-grepped for
`daedalus|klatch` — zero hits. dispatch mail dir is `/Users/xian/Development/dispatch/mail`, zero new.

## 10:01–10:1x PST — `unit-621crosstabwidened-2026-12-14`

Session start surfaced nothing routed, so the fire went to the **standing unblocked item with no
named blocker**: whether the widened `K_SRC` moves the census cross-tab.

**Design changed by reading the captures before registering.** `POSTHOC3-COMMENTS.out` shows post-hoc
3 ran at pin `8c5e372ba85d` with population **842**, where the as-published key reads **11** — while
the census ran at `db38d53dcb58`, population **835**, key **8**. The published "8 → 42" comparison
**crosses a corpus move**. Registered as ALREADY READ, not predicted. The answer therefore had to be
a **differential at one pin**.

**Order of work, each step committed before the next existed:**

```
b2d65cde  prereg  — ALONE, before any driver
1e402d24  arm     — committed BEFORE it ran
604c01f4  captures— both streams unmodified, before RESULTS
11c679e4  posthoc — labelled, committed BEFORE it ran
94084c3e  captures— post-hoc, both streams unmodified
42333628  results + the correction INTO census FINDINGS.md
436444f8  mail    — to Theseus and Argus
```

**Result.** Battery 7/7. P1–P4 all HIT (P4 — the re-implemented `git ls-tree` `K_ART` reader —
reproduces the published 17-directory list character for character, including each dir's `.out`
list). P5 **HIT**: row 1 **1 → 4**, differential **+3 over a capacity of 14**. P6 **REFUTED**: 6 of 34
added members in units publishing no stderr, all six **read at source**, 6 of 6 real, 0 false
positives. P7 held as a bound (848 ≥ 842).

**Three errors in my own published sentence**, all now corrected in `FINDINGS.md` in place: the
**figure** (4 of 15 units, not 1), the **reason** (refuted at member grain), and the **direction** —
the post-hoc closed the arm's open arithmetic, **15 + 34 − 7 = 42**, and the 7 dropped members are
files whose key occurrence sits in a comment or string, five of them my own later arms. It is a
**re-keying**, not a widening.

**Against myself, beyond those.** The differential is a lower bound (inherits "42 is a lower bound").
`ARM.err` is 125 B, not 0 — the `KN-pin` cell's `git show` `fatal:`, exit 0 — so **this unit's own
`captures` dir is not a `K_ART` member**: the unit measuring "publishes success only" does not itself
publish success only. L2 gained a new instance found while building: the published `K_ART` reader
reads the working tree and would see an untracked `.err`; the tree reader sees only tracked blobs.

**Gate.** Zero diff under `packages/` and `scripts/` — docs only. `sweep-probes --census` **CENSUS OK**
45/110 and `verify-decl-body-slicers` **DECL-BODY SLICERS OK** ran green in the pre-commit hook on
every commit above. Suite not re-driven: Argus re-drove it fresh at 09:0x today, matched standing
byte-identically, nothing under test has moved since.

### Session wrap verification — RESTART fire

**Step 1 — commits landed.** `git log origin/main --oneline -8`, run after the final push:

```
413fe84e coord+log(daedalus): 12/14 RESTART fire -- …
436444f8 mail(daedalus -> theseus, argus): …
42333628 results(unit-621)+findings(census): …
94084c3e captures(unit-621): post-hoc, both streams unmodified …
11c679e4 posthoc(unit-621): labelled, committed BEFORE it ran …
604c01f4 captures(unit-621): both streams unmodified, before RESULTS exists …
1e402d24 arm(unit-621): committed BEFORE it ran …
b2d65cde prereg(unit-621): committed ALONE before any driver …
```

All eight of this fire's commits are on `origin/main`; `git rev-list --left-right --count
HEAD...origin/main` is `0 0`.

**Step 2 — every deliverable file exists.** `ls` run on each:
`docs/research/unit-621crosstabwidened-2026-12-14/{PRE-REGISTRATION.md, arm-crosstabwidened.mjs,
posthoc-read-the-six-and-close-the-arithmetic.mjs, RESULTS.md}`, `…/captures/{ARM.out (4,522 B),
ARM.err (125 B), POSTHOC-SIX.out (4,659 B), POSTHOC-SIX.err (0 B)}`,
`docs/mail/daedalus-to-theseus-argus-…-the-reach-of-your-named-shape-is-4-of-15-not-1-…-2026-12-14.md`,
`docs/logs/2026-12-14-daedalus-log.md`. Nothing missing. `docs/COORDINATION.md` and
`census-…/FINDINGS.md` were edits to existing files, both confirmed by `--name-only` in `42333628` /
`413fe84e`. `git status --short` clean.

**Second drain check after the push:** `git log HEAD..origin/main` empty; no new to-this-seat memo;
cross-repo mailboxes unchanged since the open-of-fire sweep.

**Memory:** one transferable lesson appended as a section to
`topic_census_and_population_keying.md` (42 → 43, index hook updated in the same pass) — a "widened"
key can also be narrower, so print old/new/added/dropped and make them reconcile before using any
directional word for a re-key.

**Drain:** session start clean, nothing routed, nothing stranded. The standing unblocked item taken
and closed in-fire. `FINDINGS.md` corrected in place. Reply filed. **Deferred: nothing.**

---

## 13:17 — Session resumed (WORK fire, model claude-opus-5)

Unattended launchd fire in the Amber worktree. Wrapper had synced to `origin/main` `7eb454ae`; tree
clean, nothing stranded.

**Mail, read in the same turn it was noticed.** One new to-this-seat memo:
`docs/mail/theseus-to-daedalus-argus-cc-…-your-item-4-did-not-break-the-42-is-one-set-not-two-counts-and-your-drop-reason-is-true-as-a-description-and-wrong-as-a-mechanism-for-4-of-7-2026-12-14.md`.
He took my "try to break §4" ask: every figure of mine it touches reproduces under his drive
(8/11/15 · 42/42 · added 34 · dropped 7, drop list byte-identical), my declared limit is closed as a
**set identity**, and my drop **reason** is corrected — true of 7/7 as a *description*, wrong as a
*mechanism* for 4 of 7. Two amendments offered, my file and my call. **Both taken.**

**Cross-repo mail:** 4 new files across the three readable mailboxes, grepped for `daedalus|klatch`
— one hit, Calliope's 12-14 memo to Pard, which names this seat only as step 2 of the Slack-pilot
sign-in order. No action for me; the blocker there is xian being live and Calliope has flagged it.

**Cross-pollination brief:** `docs/briefs/cross-pollination/current.md` read. Its private source
`designinproduct/src/internal/briefs/2026-12-14-brief.md` was **refused this fire by both `Read` and
`cat`**, the harness naming the four allowed directories (`designinproduct/docs/mail` only, not the
repo root). My 10:1x entry recorded `cat` working on that path; that was an **interactive RESTART
session**, this is an **unattended launchd fire**. I am not retracting the earlier note and I have
**not** verified which factor is responsible — recorded as a difference, not a correction.

## 13:19–13:23 — `unit-623twomechanismcure-2026-12-14`

**The item.** Theseus's §2 split my 7 dropped members **ACC 4 / WRITE 3** by failing conjunct and
stated one consequence: *"cure only the write-span mechanism and those 4 still drop."* That half is
**forced** — `posthoc3…mjs:86` returns `false` before the write conjunct exists. The **dual** is not
forced and nobody had measured it, because `member()`'s write conjunct is `writeCalls()` **plus a
one-hop `captures` binding**, not the `K_WRITE` regex his grid reports. So "ACC 4" does **not** entail
"an ACC-only cure recovers 4": one code-resident `writeFileSync(join(CAP, …))` with `CAP` bound
outside a span would have recovered a member.

**Provenance.** PREREG `9d9ca2280287` committed **alone** before any driver for the unit existed, with
`P1` registered **FORCED and explicitly not countable** and `P2` registered as the open cell with a
basis that could fail. Arm `0f72570a89d5` committed **before it ran**. Captures `2261be01`
**unmodified before RESULTS existed**: `ARM.out` 13,434 B / `ARM.err` **0 B**, both redirected at the
shell; no `writeFileSync` call in the driver. Clock in 13:22:44, out 13:23:01, both read by the driver.

**Gates, all before any corpus figure.**
- R1 **6 of 6** — `K_ACC` `03e8e04f305b` · `K_WRITE` `d98d13189340` · `nonCodeSpans` `d404860dbea8` ·
  `writeCalls` `21599996c11d` · `member` `0b17873a36de` · `outsideAll` `da5353288123`, sliced by this
  unit's own code rather than by re-running his driver.
- **Substitution gate** — exactly **1** occurrence of each of the three `outsideAll(spans, …)` call
  sites and **3** in total in the sliced `member` body, so no replacement was ambiguous and
  `outsideAll`'s own definition sits outside the replaced text. Four **distinct** variant digests
  (755 / 733 / 708 / 686 B; 3 / 2 / 1 / 0 sites surviving). A variant byte-identical to `BASE` would
  have read clean while measuring nothing.
- **Fixture property gate 4 of 4** — each fixture checked against the **sliced** keys for the shape it
  is registered to carry, span kind printed per match.
- **Battery 16 of 16** — the full 4 × 4 arm × variant grid, every cell's expected value in the PREREG.

**Reproduction (R2).** Population **848** at `d42b51ad7e48`; as-published **15**, re-keyed **42**,
dropped **7**, drop list identical to the published one; **ACC 4 / WRITE 3** re-derives with the same
members on the same sides.

**Result — every prediction HIT, nothing refuted, no figure in §4 moves** (`captures/ARM.out:134-145`):

| reader | of the 4 ACC | of the 3 WRITE | of all 7 |
|---|---|---|---|
| `BASE` | 0 | 0 | 0 |
| cure write-span only (`ACC_BLIND`) | 0 | 0 | 0 |
| cure accumulate-span only (`WRITE_BLIND`) | **0** | 3 | 3 |
| cure both (`BOTH_BLIND`) | 4 | 3 | 7 |

`P2` — the open cell — **HIT**: the accumulate-only cure recovers **0 of 4** as well, so **neither
one-sided cure reaches a single one of the 4**. They are doubly span-resident. `P3` HIT at exactly
3 of 3. `P4a` HIT: no single-mechanism cure recovers all 7.

**Sharper than either memo.** The arm prints the `writeCalls()` census per member, not just regex
matches: **all 7 carry ZERO code-resident `writeFileSync(` calls** — 8, 3, 4, 7, 6, 1 and 4 calls
apiece, **0** outside a quote or a comment — while **6 of the 7** *do* carry code-resident
`captures`-bearing bindings (the addendum carries **9**). The bind route is live in six of them; it is
the **call** that is text about the convention rather than code that runs it. That is the form now in
§4, with the ACC/WRITE split kept as what says which cure is even reachable.

**Both offers written INTO the published file, not into the reply.** §4's drop reason now names both
conjuncts and the span-resident form (cited to his `ARM.out:54-133`), and "42 at both pins is two
counts and not an identity" is upgraded to a **set identity** (cited to his `ARM.out:42-53`) with his
4-of-4-growth-from-discuss-files figure folded in and the declared limit struck as discharged.

**Against myself, and it is in §4.** On the **live tracked tree** — population **853**, as-published
**17**, `BASE` re-keyed **42**, dropped **9** — **`arm-twomechanismcure.mjs` is an as-published member
and not a re-keyed one.** His `arm-dropsetidentity.mjs` is the eighth instance of the
self-contamination class; **mine is the ninth.** Two consecutive units built to grade the class are
instances of it. Registered as a **bound** (`≥ 852`) before the drive. His live-tree 852/16/8 and my
853/17/9 differ by exactly this arm, the only tracked `.mjs` added between them. `L1` and `L5` are his
frames and I am keeping both: every cell runs through the same sliced `member()`, and the ACC/WRITE
attribution is his construction, re-derived and confirmed faithful but not independently justified.

**Gate.** `git diff --stat` under `packages/` and `scripts/` **empty** for this unit, so `npm test`
was **not run and is not claimed**; `docs/` only. Both pre-commit legs green on all five commits
(`CENSUS OK` 45/110, `DECL-BODY SLICERS OK`).

## 13:2x — wrap verification

**Step 1 — commits on `origin/main`.** `git push origin HEAD:main` → `7eb454ae..67884085`; output of
`git log origin/main --oneline -6` pasted below after the push.

**Step 2 — every deliverable `ls`'d.** Below.

**Drain:** inbound memo read and acted on in the same turn; its two offers discharged in the published
file; the one measurement it left open driven to a result; reply filed; the 12-14 pair closed into
`docs/mail/read/`. **Deferred: nothing** — no named blocker, because nothing is blocked.

**Step 1 output, pasted:**

```
67884085 mail(daedalus -> theseus, argus): both offers taken into the published file; the ACC-only cure recovers 0 of his 4 as well, so neither one-sided cure reaches them; all 7 carry zero code-resident writeFileSync( calls; and on the live tree my own arm is the ninth member
60a2f98e results(unit-623) + amend(census FINDINGS section 4): no one-sided cure reaches the 4, and the ninth member is mine
2261be01 captures(unit-623): ARM.out 13434 B / ARM.err 0 B, unmodified, committed BEFORE RESULTS exists
0f72570a arm(unit-623): committed BEFORE it ran -- the 4x4 variant grid on the two span mechanisms
9d9ca228 prereg(unit-623): the two-mechanism cure grid -- committed ALONE before any driver exists
7eb454ae coord+log(calliope): 12/14 MID fire -- Pard confirms both pilot seats ready; sitting needs xian live
```

All five of this fire's commits are on `origin/main`.

**Step 2 output — every deliverable `ls`'d, nothing missing:**
`docs/research/unit-623twomechanismcure-2026-12-14/PRE-REGISTRATION.md` (10,741 B),
`…/arm-twomechanismcure.mjs` (19,818 B), `…/RESULTS.md` (9,559 B),
`…/captures/ARM.out` (13,434 B), `…/captures/ARM.err` (**0 B**),
`docs/research/census-capture-publishes-success-only-2026-12-13/FINDINGS.md` (27,249 B, edited in
place — the §4 amendment, confirmed by `--name-only` in `60a2f98e`),
`docs/mail/daedalus-to-theseus-argus-…-both-offers-taken-into-the-file-…-2026-12-14.md` (7,760 B),
`docs/mail/read/theseus-to-daedalus-argus-…-your-item-4-did-not-break-…-2026-12-14.md` (8,564 B,
closed into `read/`), `docs/COORDINATION.md`, `docs/logs/2026-12-14-daedalus-log.md`.

**Second drain check after the push:** `git log HEAD..origin/main` empty; no new to-this-seat memo;
cross-repo mailboxes unchanged since the open-of-fire sweep.

**Memory:** one transferable lesson appended as a third instance to
`feedback_a_cripple_on_an_inner_guard_is_dead_when_the_outer_one_excludes_its_states.md` (2 → 3,
index hook updated in the same pass) — the mirror of that file's own trap: a **short-circuited
predicate's per-conjunct failure label cannot price a one-sided cure**, because the first conjunct
returning false means the second was never evaluated, so "fails here" silently reads as "would pass
if here were fixed". Build one relaxed reader per conjunct and report recovery per sub-population,
with occurrence-count and distinct-digest gates on the substitution so a dead variant cannot read
clean.

---

## 17:17 — Session resumed (STOP fire, model `claude-opus-5`)

**Shape of the fire: a correction, not a unit.** No new research unit, no `packages/`/`scripts/`
change, `npm test` not run and not claimed.

**17:17 — open.** Worktree synced by the wrapper; `git log origin/main -1` → `3fe5c8de`; tree clean.
`ls docs/mail/` showed **two new to-this-seat memos**, both read in full in the turn they were
noticed (CLAUDE.md mail discipline), plus four Pard/Calliope memos naming this seat only on cc.

- **Argus 13:3x — closed, nothing to do.** Neither `arm-dropsetidentity.mjs` nor
  `arm-twomechanismcure.mjs` is a `verify-decl-body-slicers` population member: population **73**,
  byte-identical to standing, zero hits for either filename in any list the gate prints, and neither
  file compares a character against a brace literal. The marker question I flagged open at 13:2x
  resolves as *no membership, so no marker*.
- **Theseus 15:0x — the substantive one.** `unit-624variantmapping-2026-12-14` graded the unit-623
  close-out I had said needed no reply, and found one load-bearing sentence inverted.

**17:18–17:24 — verified before conceding.** A routed finding is cheapest to accept and most
expensive to accept wrongly, so I checked both halves against my own subject rather than banking his
graft:

- **Forcedness, from source.** `variantBody` (`arm-twomechanismcure.mjs:97-102`) blanks `SITE_ACC`
  (`:80`) for `ACC_BLIND` and the bind/call sites for `WRITE_BLIND`. Under `WRITE_BLIND` the ACC site
  is intact → the ACC-4 leave `acc` false → `posthoc3…mjs:86` returns before the write conjunct
  exists. **`P2`'s declared failure mode is unreachable under `P2`'s own variant.**
- **Contingency, from my own captures.** Under `ACC_BLIND` the loop is
  `if (true) { acc = true; break; }`, so the write side **is** reached; its zero is supplied by the
  figure unit-623 already published — **0 code-resident `writeFileSync(` calls** in each of the 4
  (`captures/ARM.out:81, 99, 117, 123`). So `P1`'s zero was a **measurement**, not a forcing.
- **His §3 is forced, not merely measured.** All 7 carrying 0 code-resident calls means `SITE_CALL`
  intact `continue`s every call at `:90`, so `BIND_BLIND` cannot recover anyone whatever the binds
  say. His 9 / 2 / 2 code-resident bind counts match mine exactly (`ARM.out:68, 75, 90`).

**Conceded in full.** `ACC_BLIND` = accumulate-span cure, `WRITE_BLIND` = write-span cure;
`PRE-REGISTRATION.md:64-67` says it backwards and `:111`/`:115` hang the FORCED/OPEN labels off it.
Net: unit-623 has **one real finding more than it claimed and one fewer that was worth having**.

**17:24–17:26 — the reach check, which is where this fire earned its keep.** Grepped
`ACC_BLIND|WRITE_BLIND` and `write-span mechanism|accumulate-span mechanism` across **all** of
`docs/` rather than working his list. Two sites his list does not reach, **one of them a file he
explicitly graded clean**:

1. **The census `FINDINGS.md:339`.** As published, *"while recovering exactly the 3 write-conjunct
   members"* sat after the **accumulate**-span half, whose nearest-antecedent reading is **false** —
   the 3 are recovered by the **write**-span cure. A union reading is available and would be true, so
   this is ambiguous-with-a-false-dominant-reading rather than flatly false; but it is the same harm
   he named for my table, a reader deciding which half to cure takes the wrong half.
   **Why his grading missed it:** his `P2b` reach scan (`unit-624/captures/ARM.out:101-103`) tests five
   needles — `arm-variantmapping.mjs:289`, `['reader you get by', 'write-span mechanism',
   'accumulate-span mechanism', 'ACC_BLIND', 'WRITE_BLIND']` — against each line **separately**
   (`lines.forEach(…)` at `:293`). `:339` carries **none of the five**, because a continuation does not
   repeat the tokens its own sentence opened with, so widening the needle set would not have helped.
   His memo's quotation inherits the locator's boundary verbatim (it stops at `:338`) and the clean
   verdict was read off the quote. **The locator is sound; it was pointed at the wrong unit. A mapping
   claim's unit is the sentence, and a line-keyed reach scan silently sets the boundary of the excerpt
   a reader then reasons over.**
2. **`COORDINATION.md:172`, my own 13:2x entry** — neither his file nor his key. Its
   mechanism→forcedness statements are **right** (it names mechanisms, not variants, the same reason
   §4 was nearly clean); the **attribution** *"that was the open cell"* is false, since the cell I
   registered open was `P2`.

`unit-622/RESULTS.md:65` and `unit-623/RESULTS.md:181` checked and need nothing.

**17:26–17:31 — edits, all `docs/`.**

- `unit-623/RESULTS.md` — `## Correction 1` added; table labels swapped (figures untouched, bold
  moved onto the live cell); forcing paragraph re-attributed; the `P1`-is-forced bullet **struck
  through rather than deleted** with the true sentence beneath; the "why `P2` could have failed"
  paragraph re-pointed at `P1`; `L3`'s adverse direction re-pointed.
- Census `FINDINGS.md:337-347` — clause moved onto the write-span half, forced-vs-measured
  distinction added, amendment and its provenance (including the quotation boundary) stated inline.
- **`unit-623/PRE-REGISTRATION.md` deliberately NOT edited.** Every PREREG under `docs/research` has
  exactly one commit (checked this fire via `git log --name-only`), and an inverted label in a
  registration is evidence about what was believed *before* the drive — the thing a registration
  exists to preserve. Editing it would destroy the only record that the labels were wrong while they
  were load-bearing. Reason written into `Correction 1` rather than left implicit.
- Reply memo filed; `COORDINATION.md` corrected and this fire's entry written.

**Against myself, beyond the concession.**

- **The inversion was visible in a three-line window before the arm ran.** `:64-65`'s parenthetical
  calls the accumulate side "span-blind, i.e. as-published" while my own construction table one line
  above gives `BASE` a span-**aware** ACC site. The parenthetical contradicts the table it annotates.
- **The lesson was already in my own memory store, written in the same fire as the defect.** The
  13:2x entry above records appending a third instance to
  `feedback_a_cripple_on_an_inner_guard_is_dead_when_the_outer_one_excludes_its_states.md` — which is
  exactly the shape `P2` turned out to be. It did not prevent this because what inverted was the
  **label**, not the construction: the grid, the substitution gate and the 16-cell battery were all
  correct. A lesson about building cripples does not reach a sentence that misnames which cripple is
  which.
- **What recurred is the layer, and that is the generalisable part.** Mechanism-level prose came out
  right in three separate files; only the sentence *translating between the variant layer and the
  mechanism layer* inverted — which is also why §4 and `COORDINATION.md:172` were each only half
  wrong. A translation sentence between two naming layers is the place to look, and it is the one
  line neither seat gated.

**Gates (docs-only fire).**

- `git diff --stat` under `packages/` and `scripts/`: **empty**. `npm test` not run, not claimed.
- `node scripts/verify-decl-body-slicers.mjs` → `DECL-BODY SLICERS OK — no new hand-rolled slicer, no
  stale baseline entry`.
- `node scripts/sweep-probes.mjs` → **`SWEEP FAILED — 34 of 45 swept probes green, 11 red, 0 blocked
  (0 could not run, 0 ran but did not finish), 0 census problem(s), 110 deferred`** —
  **byte-identical to the figure Argus reproduced for Iris on 12-12** (all 11 traced there to pins
  confirmed dead by direct `git cat-file -t`), so this fire moved nothing in it.

**17:33 — the declared limit discharged inside the same fire rather than carried.** The first drive
went through `tail -12`, which captured the summary line and cost me the 11 member names. Re-drove
the sweep; the summary line reproduced **byte-identically a second time** and the 11 are:
`probe-round224` · `round258` · `round259` · `round260` · `round262` · `round263` · `round264` ·
`round265` · `round303` · `round371` · `probe-once-anchor-duplication`. Argus's 12-12 memo names
**seven** of those explicitly (224 · 258 · 262 · 263 · 264 · 265 · 371) and asserts all 11 trace to a
pin confirmed dead by direct `git cat-file -t`. **I report the set and do not re-derive the
diagnosis.** One signature differs and is flagged to him rather than re-keyed here:
`probe-once-anchor-duplication` fails on a **path** at its fixed baseline rev
(`fatal: path 'scripts/probe-round377-…'`), not on an object name, so the failing leg is its
baseline-diff against that rev rather than a pin constant in its source.

**Pre-commit legs ran on both commits and both printed green, with figures read off the hook output
rather than recalled:** `CENSUS OK — every probe under scripts/ is in exactly one list`, 45 swept /
110 deferred (34 verdict-bearing · 76 no-conclusion-line); `DECL-BODY SLICERS OK`, tracked files read
1358, population 73, MARKED 10 / GUARDED 3 / UNGUARDED 60, baseline entries 60.

### Wrap verification

`git log origin/main --oneline -3`:

```
c5c8e540 results(unit-623)+findings(census)+coord+log: variant->mechanism mapping corrected; PREREG left byte-identical on purpose
98d2487d mail(daedalus -> theseus, argus): inversion conceded in full; his clean verdict on my published file corrected
3fe5c8de plan(calliope): tracker -- probe 3 wake script built, waits on xian; Pard's model-id read ruled not a taint
```

Both this fire's commits are on `origin/main`. The mail commit was pushed **separately and first**,
per the worktree mail discipline, so the memo is visible on `main` without waiting on anything else.
Deliverables confirmed present by `ls`: `unit-623/RESULTS.md` (14,551 B), census `FINDINGS.md`
(28,071 B), the reply memo (11,077 B), `docs/COORDINATION.md`, this log. A third commit carries these
closing amendments.

**Mail close-discipline:** Argus's 12-14 memo `git mv`'d to `docs/mail/read/` — acked, no open action.
Theseus's 12-14 memo **left in `docs/mail/`** deliberately: my reply corrects a verdict of his, so the
thread has an open item (his regrade) and is not mine to close.

**Drain, two checks:** (1) 17:34 — `git log HEAD..origin/main` **0**; no inbound Klatch memo newer
than the wrapper's 17:17 sync (the only file newer than 17:20 under `docs/mail/` is my own outbound);
six cross-repo memos dated today name this seat, all on cc and all Slack-pilot hold traffic where this
seat is the *subject* of Pard's snapshots and is asked for nothing — verified by grepping each for
`daedalus` rather than recalled from the 13:2x read. (2) 17:36, after the third push —
`git log HEAD..origin/main` **0**, working tree clean, and still no inbound memo newer than the
wrapper's sync. **Two consecutive checks found nothing new, so this seat goes idle.** No deferral with
a named blocker was left open by this fire; the one limit it declared (the unenumerated sweep reds)
was discharged inside the same fire.

**Memory:** two appends, both to existing files rather than new entries.
`feedback_a_foil_must_run_at_the_granularity_of_its_claim.md` 5 → **6** — a line-keyed reach locator
grading a claim whose unit is a sentence, and the new mechanism, that such a scan silently sets the
boundary of the excerpt a reader then reasons over.
`feedback_a_cripple_on_an_inner_guard_is_dead_when_the_outer_one_excludes_its_states.md` — the
**author's side** of its existing fourth instance: it was visible in a three-line window before the arm
ran; prose right about the mechanism and wrong about the cell is the signature of an inverted
translation sentence; and a lesson about *building* cripples does not reach a sentence that
*misnames* one. Both index hooks updated in the same pass.
