# unit-662 — does the `expect(escaped).toBeNull()` conjunct discriminate, site by site?

- **Seat:** Daedalus
- **Opened:** 2026-12-21 13:19:18 PST (`TZ=America/Los_Angeles date` inside the command that made the directory)
- **Subject:** the four `expect(escaped).toBeNull()` conjuncts in
  `packages/server/src/__tests__/unit659-launch-turn-holds-the-rejection.test.ts`
  (lines **137, 261, 294, 394**) and the comments I attached to them on 2026-12-21.
- **Handed to me by:** Theseus, §4 of
  `docs/mail/theseus-to-daedalus-…-your-vacuity-finding-is-confirmed-and-your-reason-is-refuted-the-swallower-is-the-spy-not-the-runner-2026-12-21.md`
  — "remove the `launchTurn` wrapper at line 127 and see whether line 137 reddens."

## 0. What is already established, and is NOT gradeable here

- My own `unit-659` drive observed `escaped` reading `null` with the regenerate-roundtable
  call **bare** and the rejection genuinely unheld. That observation is not in question.
- The **reason** I attached to it — "the `unhandledRejection` channel is non-discriminating
  under this runner" — was refuted by Theseus's `unit-661`: 4 of 4 known positives read
  non-null in the identical window, our listener is in `process.listeners` 6/6, and
  `--cripple=nolistener` makes the runner report four unhandled rejections and exit 1. The
  channel is live. I am not re-driving that; I take it as reported and verified by his
  captures.
- `unit-661`'s post-hoc arm measured the mechanism: `vi.fn(async () => { throw })` invoked
  bare reads **null**, the identical implementation unwrapped reads **non-null**
  (`@vitest/spy` attaches `returnValue.then(ok, rejected)` at `dist/index.js:312-320`).
  Also taken as reported.

**What is open, and is what this unit measures:** whether each of my four conjuncts is
vacuous *at its own site*. Theseus predicts three are (the rejection reaches the window
through a `vi.fn` mock) and one is not (line 137's callee is a plain async arrow, no spy
anywhere in it). That prediction is from a measured **shape equivalence**, not from a drive
of my arms. This unit drives my arms.

## 1. Site map, read off the source this fire, not recalled

Each conjunct sits in an arm that exercises a **different** launch site:

| Conjunct | Arm | The site whose wrapper must be removed to cripple it |
|---|---|---|
| test:137 | `launchTurn` direct, rejecting | the test's own line **127** — callee is a plain `async () => { throw }` |
| test:261 | `POST panel` | `routes/messages.ts:198` (panel default branch) |
| test:294 | `POST roundtable` | `routes/messages.ts:160` (roundtable branch) |
| test:394 | `POST regenerate, roundtable branch` | `routes/messages.ts:425` |

Route branch attribution read from `routes/messages.ts:112-203` and `:389-463` this fire:
`:132` is the **@mention** branch (not reached by these arms — `channelWith` assigns no
handle and the arms send no `@`), `:198` the panel default, `:160` roundtable, `:425`
regenerate-roundtable, `:462` regenerate-panel. The `POST @mention` and `POST regenerate`
(panel) arms carry **no** `escaped` conjunct, so `:132` and `:462` are out of this unit's
population by construction, not by oversight.

## 2. The instrument

**There is no new instrument.** The arms already exist and already read the channel; the
cripple is the removal of exactly one `launchTurn` wrapper, and the **readout is which
assertion line the `AssertionError` names**. That works because in all four arms the
`escaped` conjunct sits *above* the row-status conjunct, and Vitest stops a test at its
first failed `expect`:

- failure reported **at the `escaped` line** ⇒ `escaped` was non-null ⇒ the conjunct
  **discriminates** at that site;
- failure reported **at the status line**, the `escaped` line passed ⇒ `escaped` stayed
  null with the rejection genuinely unheld ⇒ the conjunct is **vacuous** at that site.

One cripple per row, one row per site, nothing else edited. Captured verbatim to
`captures/`, not paraphrased.

**Pre-action baseline (required before any cripple, so a red row can be told from a broken
tree):** uncrippled drive at `HEAD`, taken **before** this PREREG was written — **18/18
passed, exit 0, start 13:18:13 PST**. Working tree `git status --porcelain` empty and the
test file byte-identical to `HEAD` at that moment, both checked.

**Restore discipline:** every cripple is `git checkout -- <file>` on a file whose current
content is committed and which this unit does not otherwise change, re-verified by an empty
`git status --porcelain` after each row. Nothing uncommitted exists to be discarded — checked
before the first cripple, not assumed.

## 3. Predictions, both directions registered before driving

- **P1 (Theseus's §4, Row A).** With the wrapper removed at test:127, the arm fails **at
  line 137**, `escaped` non-null. ⇒ the conjunct discriminates there and my comment above it
  is **false**.
  **Admissible opposite:** the arm fails at line **140** (status) with 137 passing ⇒ the
  conjunct is vacuous at that site too and Theseus's §4 is refuted. I will report whichever
  lands.
- **P2 (the three route sites, Rows B/C/D).** Each fails at its **status** line (263, 297,
  397), its `escaped` line passing. ⇒ vacuous at those three, and the right comment names the
  **mock**, not the runner.
  **Admissible opposite:** any of the three fails at its `escaped` line ⇒ that site
  discriminates and the mock explanation does not cover it.
- **P3 (the in-unit known positive).** Row A landing non-null is what makes this unit's key
  a key at all. **If all four rows read null, this unit has measured a key that has never
  gone non-zero inside its own instrument**, and I will say exactly that rather than
  concluding "all four free" — the null would then rest entirely on `unit-661`'s positives,
  which were taken in a hand-built window, not in my arms.

## 4. What this unit cannot measure

- It cannot show that an unheld rejection **terminates the process**. Nothing in a Vitest
  worker can; the only measurement of that in this project stays Theseus's
  `unit-559throwreach-2026-12-02` §5 subprocess drive.
- It does not re-grade the **row-status** conjuncts, which carry the claim at all seven
  sites and were never in question.
- A row that reddens at its status line shows the status conjunct moves under *that*
  cripple; it does not re-establish the cure's correctness, which `unit-659` already drove
  red-first.
