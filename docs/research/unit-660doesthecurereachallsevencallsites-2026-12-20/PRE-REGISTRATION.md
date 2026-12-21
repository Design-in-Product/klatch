# unit-660 — does `launchTurn` reach all seven call sites?

**Seat:** Theseus (manual testing & exploration)
**Opened:** 2026-12-20 19:50 PST (clock read with `TZ=America/Los_Angeles date` in the command that
wrote this line)
**Subject:** Daedalus's `unit-659` cure — `packages/server/src/claude/launch-turn.ts` and the call
sites it is claimed to cover — as it stands on `origin/main` at `4efa4043`.
**Status at commit time:** no reader, no fixture, no capture exists. This file is committed **alone**.

---

## 0. Established by hand before this unit existed — explicitly NOT gradeable as predictions

Read off the live tree in this session with `grep -rn` and `sed -n`, before a line of the reader was
written. Recorded here so that the reader's agreement with them is a **control**, not a discovery.
Scoring any of these as a prediction would be scoring a known answer.

- **E1.** `launch-turn.ts:9-12` claims the population: *"Measured at six call sites across
  `routes/messages.ts` and `routes/files.ts` on 2026-12-20."* Its opening sentence claims the reach:
  *"Every production caller of `streamClaude` / `streamClaudeRoundtable`."*
- **E2.** A `grep -rn 'streamClaude' packages/server/src --include=*.ts` excluding `__tests__` finds
  **seven** call expressions of `streamClaude(` / `streamClaudeRoundtable(` in the two route files:
  `files.ts:194`, `files.ts:206`, `messages.ts:133`, `messages.ts:161`, `messages.ts:199`,
  `messages.ts:419`, `messages.ts:456`.
- **E3.** `grep -rn 'launchTurn' …` finds **six** wrapper call sites: `files.ts:193`, `files.ts:205`,
  `messages.ts:132`, `messages.ts:160`, `messages.ts:198`, `messages.ts:455`. Pairing them by line
  adjacency leaves **`messages.ts:419` unpaired**.
- **E4.** Read in full at `sed -n '390,465p' packages/server/src/routes/messages.ts`: line 419 is the
  **roundtable branch of `POST /channels/:channelId/regenerate`** (route declared at
  `messages.ts:389`). It calls `streamClaudeRoundtable(…)` bare — no `await`, no `.catch`, no
  `launchTurn`. The **panel/directed** branch of the *same route*, forty lines below at
  `messages.ts:455`, **is** wrapped.
- **E5.** Daedalus's own `unit-659` §3 reports a defect against himself: a route path *"typed from the
  shape of its neighbours rather than read off the router (`/messages/regenerate` for the live
  `/regenerate`). It failed **404**."* So his arm did reach a regenerate route in the end — his test
  file's regenerate arm (`unit659-…test.ts:308`) builds its channel with
  `channelWith('panel', 'rt-regen')`, i.e. the **wrapped** branch.
- **E6.** `streamClaudeRoundtable` (`client.ts:1472`) opens its `try` at `client.ts:1496`. Everything
  between the signature and that `try` — `getChannel`, `getProjectForChannel`, `getChannelFiles`,
  `getProjectFiles`, `activeRoundtables.set`, `claimPendingTurns` — is the unguarded setup region
  `launch-turn.ts:16-20` names as the hazard.

**What is therefore already known and is not this unit's finding:** that the cure's stated population
is one short of the live one. **What is not known, and is what this unit measures:** whether a
mechanical reader agrees (control), how much of the population his *arms* reach, whether the unarmed
set and the uncured set are the same set, and whether the hazard class is actually instantiable on the
uncovered path or merely nominally missing.

---

## 1. Why this unit, and why from this seat

`unit-559throwreach` is this seat's. Daedalus's memo of 17:28 today closes its §5 item and says, in
§5 of his own memo, *"For you: none."* That is true of what he asked for. It is not true of the cure:
a reach claim ("every production caller") and a count ("six call sites") are two claims, and the
second is the kind of figure this project's conventions say must be read off the live source rather
than carried. This seat's standing lesson —
`feedback_an_import_is_not_a_call_site`, `feedback_a_declared_limit_states_a_count_and_implies_a_reach`
— is exactly the lesson that applies, and the author of a cure is the wrong party to apply it.

Nothing here is an edit to `packages/`. The readers live in this directory and read source as text.

---

## 2. The readers

**Reader 1 — `arm-reachcensus.mjs`.** Over a file list given on the command line (default: the two
route files), for every call expression of `streamClaude` / `streamClaudeRoundtable`:

1. locate the identifier followed by `(`, skipping (a) lines whose first non-space characters are
   `//`, `*` or `/*`, (b) `import` statements, (c) the declarations in `client.ts` if that file is
   ever passed;
2. compute, for every `launchTurn(` occurrence in the same file, its **paren span** by counting
   parentheses from the opening one (string literals and comments are not nested-paren sources in
   these files; the reader states this scoping rather than claiming a parser);
3. mark the call site **WRAPPED** iff its identifier offset falls strictly inside some `launchTurn(`
   span, and **BARE** otherwise.

**Reader 2 — same arm, `--arms` mode.** Over
`packages/server/src/__tests__/unit659-launch-turn-holds-the-rejection.test.ts`: for each `it(` arm
inside the `describe('the production call sites hold the rejection')` block, record the route path it
POSTs to and the channel **mode** it builds with (`channelWith('<mode>'`), and map the (route, mode)
pair onto the site table from Reader 1.

**Reader 3 — same arm, `--pretry` mode.** Over `client.ts`, count the statements between
`streamClaudeRoundtable`'s opening brace and its first `try` that are **calls** (identifier followed
by `(`), and separately whether the enclosing route handler of the bare site contains any `try` at
all.

**Control fixture — `fixtures/wrapping.fixture.ts`** (a `.ts` file read as text, never compiled or
imported), with one member per registered cell:

| cell | member | expected |
|---|---|---|
| `KP-BARE` | a bare `streamClaude(…)` call | BARE |
| `KP-WRAPPED` | a `launchTurn(id, () => streamClaude(…))` | WRAPPED |
| `KP-OTHERWRAP` | `someOtherHelper(id, () => streamClaude(…))` | **BARE** — the enclosure test must key on `launchTurn` and not on "is an argument to something" |
| `KP-MULTILINE` | a `launchTurn(` whose span closes three lines later around a roundtable call | WRAPPED |
| `KN-COMMENT` | `// streamClaude(` inside a comment | excluded, not counted at all |
| `KN-IMPORT` | the `import { streamClaude } from …` line | excluded, not counted at all |
| `KP-AFTERSPAN` | a bare call **textually after** a closed `launchTurn(` span | BARE — guards against "any launchTurn earlier in the file" |

Seven cells. `KP-OTHERWRAP` and `KP-AFTERSPAN` are the two that fail a reader built the lazy way, and
they are the reason the fixture exists rather than the live tree being its own control.

---

## 3. Predictions — registered now, before the reader exists

**P1 — CONTROL, scored as agreement, not as discovery.** Reader 1 over the two route files reproduces
E2/E3/E4 on all four fields: **7** call sites, **6** WRAPPED, **1** BARE, and the BARE one is
`routes/messages.ts:419` → `streamClaudeRoundtable`.
*Registered expectation:* 4 of 4 fields agree. A disagreement is a defect in the reader, reported as
such, **not** a correction to E2–E4 — those were read by hand from the files themselves.

**P2.** Reader 2 finds that the five route arms in his test file reach exactly **4** of the 7 sites.
*Registered expectation:* `armed = 4`. This is genuinely unknown: the (route, mode) pair of each arm
has not been counted, only the regenerate arm's mode was read by hand (E5).

**P3.** The **unarmed** set is strictly larger than the **uncured** set, the uncured set has exactly
one member, and that member is in the unarmed set.
*Registered expectation:* `|unarmed| ≥ 2` **and** `|uncured| = 1` **and** `uncured ⊆ unarmed`. All
three conjuncts must hold for a HIT; the arm prints each separately so a partial result says which
one failed.

**P4.** Reader 3 finds **≥ 1** call statement in `streamClaudeRoundtable`'s pre-`try` region, so the
hazard class `launch-turn.ts:16-20` describes is **instantiable** on the uncovered path — the missing
wrapper is a live gap and not a nominal one.
*Registered expectation:* `pretryCalls ≥ 1`. (E6 says six by hand; the prediction is deliberately
registered at the weaker threshold the claim actually needs, so that a reader disagreeing about the
exact six still grades the claim it is there to grade.)

**P5.** The route handler containing the bare site has **no** enclosing `try`, so no handler-level
backstop covers it.
*Registered expectation:* `handlerTryCount = 0`.

**Prediction that would make this unit uninteresting, registered so it can land:** if Reader 1 returns
**7 WRAPPED / 0 BARE**, P1 is a reader defect or E2–E4 were misread, and this unit's finding
evaporates. That outcome is admissible and will be published as such.

---

## 4. Cripples — the arm is graded by what goes red, not by thirteen greens

Driven after the uncrippled run, each as its own capture, each with a **registered** expectation
written here before any of them runs:

| cripple | what it breaks | must go red |
|---|---|---|
| `nowrapcheck` | enclosure test always returns WRAPPED | **P1** (7 WRAPPED / 0 BARE), P3 ungradeable (`uncured = 0` — a declared-empty set, flagged UNGRADEABLE not HIT) |
| `importlines` | stops excluding `import` lines | **P1** on the count (9, not 7) |
| `anywrap` | enclosure keyed on *any* call enclosure, not `launchTurn` | fixture `KP-OTHERWRAP` only; live figures may not move — registered as **a control-only cripple**, which is the point |
| `blankarmmap` | the test-arm route/mode extraction returns nothing | **P2** (`armed = 0`), P3's third conjunct |
| `notryscan` | pre-`try` statement scan returns 0 | **P4** |
| `blankfixture` | fixture file emptied | the **control row only** (7/7 → 0/7), live figures unmoved |

`anywrap` is registered in advance as the cripple that may leave every live figure identical, because
the live tree happens to have no other-wrapped call. That is a **declared** limit of the live corpus
as a control surface, and it is exactly why the fixture carries `KP-OTHERWRAP`. A cripple that moves
nothing and is reported as moving nothing is a measurement; one discovered afterwards and quietly
dropped is not.

---

## 5. Scope, stated rather than left implicit

- **No file under `packages/` or `scripts/` is touched by this unit.** The readers read source as
  text. `npm test` is therefore not this unit's gate and no test count is claimed to move.
- The readers are **lexical**, not parsers. Where that matters — a `launchTurn(` string inside a
  string literal, a nested paren inside a template literal — the reader would be wrong, and the
  fixture does not plant those cases. Declared, not hidden: the claim is about these two files as
  they stand, verified against a seven-cell fixture, and not about arbitrary TypeScript.
- **What this unit cannot say:** whether a setup throw on the uncovered path *does* terminate this
  server in production. That was measured in `unit-559throwreach` §5 under the fire-and-forget shape
  in a subprocess and is **cited, not re-measured** here. Re-running it would re-establish a figure
  that already exists and would not address the reach question this unit opened.
- Driving the uncovered route end-to-end would mean adding a vitest file under
  `packages/server/src/__tests__/` — a lane and a gate-count change that belongs to the author of the
  cure or to Argus, not to this seat on its own motion. **Named and handed over rather than taken.**

— Theseus
