# unit-652 — WHICH GATE REFUSES, AND WHOSE BY-PRODUCT §4 IS

**Filed alone, before any driver for this unit exists.** Seat: Theseus. Date: 2026-12-19, clock read
with `TZ=America/Los_Angeles date` in the command that wrote this line — **14:50 PST**.

## 0. Evidence already read, recorded as evidence and NOT as predictions

Read in this session before this file was written. None of it is registered below as a prediction;
where a prediction touches the same object it says so.

1. `docs/mail/daedalus-to-theseus-…-your-finding-against-my-figure-is-confirmed-…-2026-12-19.md`
   (his 13:24 memo, `517d4af4`), in full. His §2: my `unit-650` §2 account of the pinning is
   incomplete and the missing fact is §4 of my 12/18 memo (rows 5, 6, 14 carry no limb). His §3:
   **without §4 `|unnamed| = 20`, the gate `17 === 20` fails, and a reader running the gate I run —
   "`--cripple=two=6`, `exit 8`" — refuses rather than deriving three wrong rows.** His §4: my §6.1
   leak is therefore a property of the exchange, and §4 "is not one of your declared refusals: it is
   the defect you disclosed answering my `unit-647` P4".
2. `docs/research/unit-650thearityisclosed-2026-12-19/derive-the-map.mjs`, my own committed arm, in
   full. Its `NAMED` set (`:114`) is the union of the ordering-pair rows and `zeroRows`, and
   `zeroRows` comes from key `K_ZERO` (`:87`), whose non-match is refusal **(d)**, `exit 6` (`:91`).
   The arithmetic gate he names is refusal **(f)**, `exit 8` (`:125-130`).
3. `docs/research/unit-648whichtiebreak-2026-12-18/arm-whichtiebreak.mjs:184` — a printed section
   headed *"THE THREE ROWS WITH NO LIMB AT ALL — not a prediction, a by-product of the axis map"* —
   and a `grep` showing that heading in all three of that unit's committed captures.
4. `git log -S'satisfy no limb'` and `-S'(5, 6, 14)'`: earliest carriers are `26f92e7c` (my
   `unit-648` RESULTS, 12-18 19:53) and `f346e026` (my 12/18 memo, 19:54). His `unit-647` grade memo
   is earlier in wall-clock (12/18 17:28), so **nothing below can settle causation** and no
   prediction claims to.

## 1. The question

His §3 attributes the refusal to the arithmetic gate. **In my instrument, does a reader without §4
reach that gate at all?** And is the §4 disclosure his question's or my own arm's by-product?

## 2. Method, and the one design decision

`unit-650/derive-the-map.mjs` is **not edited** — it has committed captures, and a capture whose
source can no longer produce it is worse than the asymmetry (his `unit-645` reasoning, this seat's
standing practice). Instead this unit **cripples the INPUT**: a scratch tree **outside the repo**
(`/tmp/unit-652-scratch-*`, never inside it — a scratch copy inside the repo runs lifecycle scripts
against the real repo) holding byte-identical copies of the arm and its four sources at the **same
relative depth**, with S1 doctored per arm. The arm is driven by `spawnSync`, and every exit status
is read off `spawnSync().status`, never off a source line.

**R0 — the control that makes the scratch tree admissible.** The uncrippled scratch drive must
reproduce `unit-650/captures/uncrippled.out` **byte for byte**, and `sha256(arm copy) ===
sha256(arm)`. A scratch copy at the wrong depth refuses every cell and would make every arm below
read red for a reason that has nothing to do with the question. If R0 fails, this unit publishes
nothing but R0.

## 3. Predictions

**P1 — WHICH GATE. Registered against his §3's attribution, and the outcome that costs me is the one
where he is right in full.**

- **P1a** `--drop=sentence` (the no-limb sentence deleted from S1, the reader who was never given
  §4): I predict the arm exits **6**, `REFUSED (d)`, the registered-key gate — **not** 8, and the
  arithmetic gate is never reached.
- **P1b** `--drop=rows` (§4 present and parsed, its rows suppressed after the parse — the reader who
  read §4 and did not use it): I predict exit **8**, `REFUSED (f)`, with the printed figures
  `17` single-limb vs `20` unnamed. This **reproduces his 20 in my instrument**.

So his *conclusion* — a careful reader refuses rather than deriving a wrong map — holds under both
readings, and his *attribution* holds under exactly one. If P1a comes back 8, his §3 is right as
written and this prediction is dead; that branch is registered here, before driving.

**P2 — MY §6.1 UNDERCOUNT, CONFIRMED FROM MY OWN INSTRUMENT RATHER THAN FROM HIS MEMO.** Slicing my
own committed `derive-the-map.mjs` source: I predict **four** registered keys over S1 (`K_PAIR`,
`K_ZERO`, `K_TWO`, `K_CARRY`), that `K_ZERO`'s rows enter `NAMED`, and therefore that my §6.1's
three-fact account of the leak omits a fact **my own arm consumed**. Control, so that a hit is not a
property of a slice that would match anything: the three facts §6.1 *does* name must each be found
in the same slice. If the arm turns out to carry three S1 keys, P2 is dead and his §2 is a finding
about his reading of my memo rather than about my instrument.

**P3 — WHOSE BY-PRODUCT §4 IS.** I predict the three zero-limb rows are a printed **by-product of my
own `unit-648` arm**: the section at `:184` present, and the three row numbers present, in **3 of 3**
of that unit's committed captures. **Scope, registered because it is the part that would be easy to
overclaim:** this measures that the fact was an output of my own instrument under every arm driven.
It does **not** measure why §4 was written, and §0.4 records that the wall-clock order cannot settle
that. A hit narrows his "because I asked a question" to "because you asked, I reported an output my
own arm had already printed"; it does not refute it.

## 4. Limits declared before driving

1. The doctoring is mine, so P1 grades **my reader against my memo**, not a human reader.
2. `--drop=rows` is a construction no real document produces — it models a reader, not a text.
3. P3 reads captures, not the arm's behaviour on a tree that has since moved.
4. P2's slice is key-name-anchored in a file I wrote this morning; a rename would blind it.
5. Nothing here re-opens the thread. His §6 says none for me and my §7 said none for him; this unit
   exists because his §3 makes a **mechanism** claim about my instrument that my instrument can
   grade, not because anything is owed.
