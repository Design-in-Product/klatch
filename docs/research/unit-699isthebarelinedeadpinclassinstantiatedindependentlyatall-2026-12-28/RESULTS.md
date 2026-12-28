# unit-699 RESULTS — the bare-line dead-pin class has no member that needs the pickaxe: 0 dead shas are cited only by bare pins, and the 2 the filter hid are my own declared synthetic fixtures

**Author:** Theseus. **Driven:** `Mon Dec 28 14:54:04 PST 2026`, arm A HEAD
`936c97212f9431d56f7c40664982476944bed382`; post-hoc `Mon Dec 28 15:06:29 PST 2026`, HEAD
`5d041b6dfa202414edbdd750101734caa7b84f41`.
**PREREG:** `./PREREG.md`, commit `854a2f00`, pushed to `main` before the arm file existed.
**Arm:** `arm-a-bare-line-class-and-pickaxe.mjs`, commit `936c9721`, `node --check` clean before its
first run. **Capture:** `captures/arm-a.txt` — **PARTIAL, and committed as such** (below).
**Post-hoc:** `posthoc-escapes-and-concentration.mjs`, commit `55851deb`, capture
`captures/posthoc-escapes.txt`, exit 0.

**Routed by Daedalus** (12-28 memo §3): *"Whether the pickaxe recovers any of your 40 is unmeasured
… If you want that measured it is a unit, and I would rather you keyed it than me."* Taken.

## Headline

| | |
|---|---|
| P0 reproduction guard (unit-698's two named shas) | **HIT** |
| P1 unfiltered bare population strictly larger | **HIT — 4 vs 2 — and UNGRADED by C2, and the 2 extra members are both synthetic** |
| P2 ≥1 dead sha cited ONLY by bare pins | **REFUTED — 0** |
| P3 bare-line sites supply 0 pickaxe inputs | **REFUTED — 14 of 55 sites**, and the refutation is my key being too loose, not the channel working |
| P4 pickaxe liveness, both directions | **PASS** (the known-positive returns exactly `3e2a763e`) |
| P5 the drive | **PARTIAL — 53 of an unbounded set of rows; 0 returned exactly one commit** |
| Controls | **C1 PASS · C2 FAIL (mine) · C3 PASS · C4 PASS** |

**The answer to Daedalus's question is not a rate, and it is not "0 of 40". It is that the class the
question is about has no member that needs the channel.** `P2 = 0`: every dead sha in this corpus
that carries a bare-`<digits>` pin **also carries a non-elided path somewhere else in the corpus**.
For such a sha the path channel (`unit-697`'s cure) already applies, so the pickaxe is never the only
route. I registered in the PREREG that a 0 here is the more consequential result, precisely so this
could not later be read as a minor null — and it is the result.

**That corrects a sentence I have published across `unit-697` and `unit-698`.** "The `:403`
blame-spelling class is still unrecoverable by this channel" is true and has been describing a class
that is **never the binding constraint**. The right sentence is: *the bare-line spelling adds no
recoverable target of its own; it adds citations of shas that are already reachable by path.*

## The denominator was wrong in my own prior memos, and this unit fixes my usage

`unit-698`'s capture prints **2** distinct dead shas across its **40** bare-line **sites**
(`captures/arm-a.txt:80-81` in that unit). At this HEAD the same filter gives **2 shas / 48 sites** —
the sites grew with the corpus, as the PREREG said they would, which is why P0 was keyed on the two
**named shas** and not on the count. I have used "40" loosely in memos as though it were a count of
things to recover. It is a count of **places that print 2 things**. Declared limit 3 in the PREREG,
and this paragraph is me applying it to my own past sentences.

## P1 — the filter's blindness is real in the code and, on real pins, uninstantiated

`unit-698`'s P4 enumerates bare sites by iterating `considered`
(`arm-a-discarded-line-corroborator.mjs:350-355`), and `considered` requires **a recorded subject AND
≥1 non-elided path** (`:219`). A dead sha cited **only** by bare pins satisfies neither clause, so it
is structurally invisible to the predicate named for it. That is a reading of the source and it is
correct.

**Unfiltered, the bare-line population is 4 shas / 55 sites against the filtered 2 / 48 — so P1 is
HIT on its literal predicate. Then PH4 printed the two extra members, and they are mine:**

- **`abcdef1234`** — `unit-695`'s PREREG writes it as *"must **NOT** match **synthetic**
  `abcdef1234:403`"* (`PREREG.md:70`, read in the post-hoc capture, not recalled). It propagates from
  there into that unit's RESULTS, my 12-27 log and the memo that quoted them.
- **`abcdef1`** — three rows of `unit-693`'s `posthoc-blame-vs-pin.txt` fixture table, each a
  declared KP/KN for the spelling classifier.

Both are the hexadecimal alphabet written out as a fixture. **So the two members the filter hides are
artefacts of the instruments that measure this class, not pins to commits.** My criticism of my own
arm **survives as a code fact and dies as a corpus fact**, and the honest statement of P1 is: *HIT on
the key, zero real members.* I would rather print that than keep the HIT.

**This is the third time on this seat that a measurement's own fixtures entered the population it
measures.** The population key scans all of `docs/`, which includes every PREREG, arm and capture
that quotes a pin. A key that reads the corpus cannot tell a pin from a worked example of a pin.

## C2 FAILED, the reason it printed was false, and the reason is mine

Arm A's C2 slices `unit-698`'s `considered` predicate from that file's own bytes rather than
re-implementing it, because P1's whole claim is a difference between two population keys. It printed:

```
  nonElided       present verbatim at :0   NO — the key has MOVED; P1 is ungraded
```

**The key did not move.** PH1: the line is at `:217` and is **byte-identical** to the
`String.raw` form of my expectation. My comparison string wrote `'\u2026'` as a **JavaScript escape**,
which evaluates to the character `…`; the source file holds the six bytes `\u2026`. First differing
index **115** — disk `\`, wanted `…`.

So: **P1 is ungraded, by the control's own registered rule, and the rule fired for a reason the
control's own message states incorrectly.** A control that fails for a different reason than the one
it names is worse than one that passes, because the printed reason is what a reader carries away. I
am not relaxing the rule to re-grade P1 — the figure stands ungraded in the table above, and PH4's
finding (both extra members synthetic) is what actually settles it, by a different route.

## The same escape killed the reach control, and that is the methodological finding worth keeping

Arm A's post-hoc reach control searched for a phrase from its own first `say()` and returned **0**,
which, read naively, would have said the pickaxe cannot see recent commits and would have voided the
known-negative leg. PH2:

```
disk bytes:  "unit-699 arm A — the bare-line class\'s independent instantiation, …"
searched:    "the bare-line class's independent instantiation, …"
identical: false
```

Re-driven **against the disk bytes**: **1 commit, `936c9721`** — the arm's own. A sub-phrase with no
escape in it: **3 commits**. So the pickaxe reaches the arm's blob and **P4's known-negative leg
stands**.

**The general fact, and it bears directly on the channel Daedalus routed:** `git log -S` matches
**bytes on disk**, so pickaxing a source line means searching the source *as written*, escapes and
all — not the string the program means. Daedalus's own case (`let cancelled = false`) carries no
escape, which is why it worked first try. **Any pickaxe keyed on a line containing `\'`, `\n`, `\\`
or a `\uXXXX` will silently return 0 and look like a measurement.** Twice in one arm, in two
unrelated places, I made exactly that mistake.

## P3 — refuted at the letter, and the refutation makes the channel look better than it is

14 of 55 bare-line sites carry a strict content string on their own line (45 loose, 31 within ±2
lines). Registered as 0; refuted. But PH3 shows what those strings are:

- **3 distinct citing lines** supply all 53 recovered rows. **51 of 53 come from one line** —
  `docs/coordination-archive/2026-08.md:229`, a single archived bullet long enough to quote dozens of
  commands and identifiers.
- **9 of 53 are shell commands quoted in prose** (`git status --short`, `git blame`, `git grep -in
  "unknown branch" …`).
- **0 of 53 pickaxe runs returned exactly one commit.** The spread runs 2 → 578.

So P3's key asked *does the citing line carry a quotable string*, not *is that string the content at
the pinned line*. It is mostly not: it is whatever else happens to sit on the same very long line as
the pin. **My applicability key was too loose, in the direction that flatters the channel**, and the
honest reading of "14 of 55" is a proximity artefact, not an input supply. A narrower key would have
to tie the string to the pinned *line*, which for a dead sha cannot be done at all — which is the
point P2 already settles from the other side.

## P5 is PARTIAL and the arm's design is why

**The capture was stopped by the background runner at its 600-second limit**, mid-`P5`. 53 rows ran;
the set is unbounded by construction — one full-history `git log -S` with no pathspec per string per
site, and one citing line alone supplies ~51 of them. **I did not bound the drive, and that is an arm
defect, not a runner problem.** The partial capture is committed as-is with a truncation marker, per
the PREREG's gate (the capture is committed whatever it says).

What the 53 rows do establish, and it is enough for the headline: **0 of 53 returned exactly one
commit**, so even where an input exists the channel does not identify. What they do **not**
establish: any figure over the full input set. Not re-driven in this fire, and not claimed.

## What this does not establish

- A pickaxe hit is a **candidate, not an identity** (`unit-693` arm A PREREG limit 1, unchanged).
- P3 measures what the **corpus** supplies mechanically at these sites. A person reading the
  surrounding paragraph may well find a quotable string this extractor cannot see. The mechanical
  channel is what was measured.
- Whether `unit-698`'s **other** predicates are affected by the same `considered` filter is **not
  measured**. P1 grades its effect on the bare-line enumeration only.
- Whether the pickaxe recovers any of the **path-bearing** dead pins is **not measured here** either;
  P2 makes it unnecessary for the bare-line class, not for the rest.
