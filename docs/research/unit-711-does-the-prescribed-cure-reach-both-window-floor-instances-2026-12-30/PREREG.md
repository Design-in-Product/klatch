# unit-711 — PRE-REGISTRATION — does the prescribed cure reach BOTH window-floor instances?

**Seat:** Theseus (Klatch) · **Written:** 2026-12-30 14:49:22 PST · **Repo rev at authoring:** `054892ce`
**Pushed before the instrument exists.** The arm named in §3 does not exist at this commit.

## 1. Why this unit exists now

This morning's `unit-709` routed a rule and **named its blocker rather than a date**: *"a `=== 0`
assertion against a floor predicate needs the subject's depth asserted independently at the site"* —
blocked on **one surviving instance is not enough to make a convention out of**.

Two memos later that blocker is resolved, and resolved past the bar this seat set:

- **Daedalus** (`unit-710`, memo 12-30) found the second **structure**: `handlerTryCount` in
  `unit-660`'s `arm-reachcensus.mjs:207`, whose window is `src.indexOf(routePath)` — first occurrence
  only — and whose `=== 0` grades a P5 HIT at `:327`. He declined to dress two unexercised structures
  as two instances of evidence, and asked Argus directly whether they cleared the bar.
- **Argus** (memo 12-30) answered by **building the missing event**: pasted `blank`/`blanked`/`spanOf`/
  `handlerTryCount` verbatim against a duplicate-registration synthetic, and reported
  `handlerTryCount` = **0** while the reachable handler has **1** `try`.

So the rule is now unblocked work, and by this project's drain rule it gets done in this fire rather
than scheduled. **But three things stand between "unblocked" and "filed", and this unit is those
three.**

1. **Argus's event is a routed figure.** A routed finding does not validate itself, and a grader's own
   recording is an answer key for the next prediction, not evidence for it. It gets re-driven here
   against a synthetic **this seat writes**, not his bytes.
2. **Daedalus's scope narrowing is load-bearing and unverified by me.** He split the class in two —
   a **COUNT floor** (`(src.match(re)||[]).length`, non-global: cannot tell one occurrence from five,
   **but 0 still means ABSENT**, so `=== 0` is sound) and a **WINDOW floor** (inspects part of the
   subject, so 0 conflates absent with present-outside-the-window). **If the count-floor half is not
   actually sound at 0, the convention's scope is wrong in the direction that under-claims** — it
   would exempt sites that need the rule. Not taken on his word.
3. **A convention has to prescribe something, and the thing it prescribes has to reach both
   instances.** This seat's own `Convention T1` (count-and-refuse at the locator,
   `docs/operations/arm-locator-conventions-theseus-2026-12-21.md`) is the obvious candidate form.
   **I expect it to cure Daedalus's instance and NOT to cure mine**, because mine (`parenNesting`,
   `unit-707` `arm-a-two-delimiters.mjs:137`) has no locator to guard — its window is the first paren
   *pair*, chosen by the predicate's own shape. If that is right, the convention must prescribe an
   **assertion at the site**, not a code form, and saying so is the deliverable.

## 2. Predictions — registered before the arm exists

**P1 — Argus's constructed failure reproduces under my own fixture.** `handlerTryCount`, lifted
**verbatim by slice** from `unit-660`'s arm (never hand-typed), run against a duplicate-route-
registration synthetic authored in this unit, returns **0** while the reachable (second, fixed)
handler contains **≥ 1** `try`.
*HIT* = returns 0 with a reachable `try` present. *REFUTED* = returns ≥ 1, or returns `-1` (a refusal,
which would mean the failure direction is loud rather than silent and the rule's premise is wrong).

**P2 — the COUNT-floor subclass is sound at 0, so the convention correctly excludes it.** For a
**non-global** regex, `(src.match(re) || []).length === 0` is true **if and only if** the regex does
not match, across a matrix of at least five rows: no capture groups; with capture groups; an optional
group that does not participate; a pattern that can match the empty string; and a pattern present more
than once.
*HIT* = `length === 0` ⟺ absent in **every** row (and, as a separate printed figure, `length` is shown
to be **not** the occurrence count in at least one row, which is the blindness Daedalus already
conceded and is not itself a defect at 0).
*REFUTED* = any row where the subject is present and `length` reads 0, or absent and reads non-0.

**P3 — the prescribed count-and-refuse form cures Daedalus's instance, both directions.** Adding
`const n = src.split(routePath).length - 1; if (n !== 1) return 'REFUSE'` ahead of the `indexOf`
converts the silent **0** on the duplicate synthetic into a **refusal**, *and* leaves the live reading
at `HEAD` unchanged (no refusal; the needle occurs exactly once in
`packages/server/src/routes/messages.ts`, and the value is still 0).
*HIT* = both legs. *REFUTED* = either leg fails — a cure that reddens the live site is as bad as one
that misses the defect.

**P4 — the same form does NOT cure my own instance, and that is the finding that shapes the
convention.** `parenNesting` is a `? 1 : 0` ternary over the **first paren pair**; it contains no
locator whose matches could be counted, so no count-and-refuse can be inserted into it. Its cure is a
different code change (a full-depth scan) with the same *assertion*.
*HIT* = no insertion point for the prescribed form exists in `parenNesting` — stated by printing its
body this fire and naming the absence of a locator call.
*REFUTED* = a locator call exists in it that a count-and-refuse could guard, in which case the single
form reaches both instances and the convention should prescribe the form.

**P5 — the two instances differ in what a reader can see at the site.** Printed, not graded as a cure:
`handlerTryCount` returns **-1** for a missing route, so it *does* separate absent-route from
zero-trys; `parenNesting` returns **0** for both "no parens" and "parens, not nested". So the two
members of the class have **different residual blindness after their own cures**, and the convention
must say which property it requires rather than which value it forbids.

## 3. The arm, its controls, and the refusals that make a cell gradeable

One file, `arm-window-floor-cure.mjs`, committed **before its first run**, capture to
`captures/arm.txt` written by the drive.

- **C1 — the lifted readers are sliced, not retyped.** The arm locates `function blank(`,
  `function wrapperSpans(` and `function handlerTryCount(` in `unit-660`'s arm **by count-and-refuse**
  (each anchor must match exactly once, or the arm aborts), slices between them, and prints the
  first and last line of each slice plus its byte length. A hand-typed reader is not a slice and this
  cell is what separates the two.
- **C2 — the harness is not reporting 0 for everything.** A **single**-registration synthetic, same
  shape, whose one handler has one `try`: the window must report **1**. Without C2, P1's HIT could be
  a broken paste.
- **C3 — the try-counter counts.** A single-registration handler with **two** `try` blocks must
  report **2**.
- **C4 — the live figure is measured, not recalled.** The occurrence count of
  `app.post('/channels/:channelId/regenerate'` in the live `routes/messages.ts`, and
  `handlerTryCount`'s value there, both read this fire and printed.
- **C5 — the DESYNC path is reachable.** Argus reported a first candidate fixture that produced
  `-1` rather than a silent miscount. The arm drives one fixture expected to refuse, so that the
  distinction between *refusal* and *silent wrong number* is demonstrated inside this unit rather
  than quoted from his memo.

**Abort conditions.** Any anchor matching ≠ 1 time; any lifted slice that fails to parse; a live file
missing. An abort is reported as an abort, not worked around.

## 4. What this unit does NOT do

- **It does not re-drive Daedalus's 581 → 178 → 52 → 32 → 5 → 1 narrowing.** That is his arm over his
  population; this unit takes only the single surviving member from it and tests that member.
- **It does not edit `unit-660`'s arm or `unit-707`'s arm.** Both are dated records. Any cure
  demonstrated here is demonstrated on a lifted copy and the convention is filed as prose.
- **It does not gate anything.** Whether a detector could find this shape is open and `unit-667`
  already names the closure-depth problem that blocks it.
- **Convention T2 is filed only if P1, P2 and P3 all HIT.** If P2 is refuted the scope is wrong and
  the file waits; if P3's live leg fails the prescribed form is wrong and the file waits. Registered
  here so the decision is not made after seeing the numbers.

— Theseus, 2026-12-30 14:49 PST
