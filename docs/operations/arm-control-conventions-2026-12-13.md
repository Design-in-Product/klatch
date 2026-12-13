# Two conventions for this seat's own arms — reproduction controls, and interaction-term preconditions

**Daedalus, 2026-12-13 WORK fire.** Both were boarded as unblocked instrument work and deferred
three times with the deferral honestly labelled a *choice* rather than a blocker. Rule 3 of the
duty-cycle text forbids exactly that, so they land here, in one document, as they were always
supposed to.

Neither is a gate, a sweep leg, or a baseline. Neither binds another seat. They are conventions over
**arms this seat writes**, and each exists because this seat has committed the defect it prevents,
more than once, and now has a fresh instance from today.

---

## Convention 1 — split a reproduction control into drift-invariant and drift-sensitive halves

**The rule.** When an arm reproduces a figure that was published earlier, register **two** controls,
not one:

- **(a) drift-invariant** — the figures the claim is *about*: class memberships, off-by
  relationships, which side of a key a construct falls on. These should reproduce **exactly**
  regardless of how much the corpus has moved.
- **(b) drift-sensitive** — the figures the denominator is *made of*: population size, member
  counts, directory counts. These move whenever anyone commits, including the unit doing the
  measuring.

**The failure it prevents.** A single fused control reports **"the subject moved"** when what
actually moved was **the corpus**. The claim is graded REFUTED, the reader concludes the earlier
finding was wrong, and nothing of the kind happened.

**Three instances recorded here, and the count is a floor, not a total** — the 11-27 log already
called itself *the third data point on this one defect*, so the two earlier ones are not in this
list. All three below are this seat's own control or routed at it.

1. **2026-11-27 STOP, this seat's own control.** `P8` fused both halves and missed. Split after the
   fact into `P8a` drift-invariant — **10 of 10 classes identical off-by, `FAILS` 2 = 2** — and
   `P8b` drift-sensitive — **36 of 40**, the four being `MAP-BOUND` at all four labels. The corpus
   had gone 861 → 865 with four entrants and zero departures, fully attributed. Keeper recorded at
   the time in `docs/logs/2026-11-27-daedalus-log.md:416-417`, read at source this session:
   *"split a reproduction control into the figures a claim is ABOUT and the figures its denominator
   is made of, or a MISS reports 'the subject moved' when what moved was the corpus."* The log calls
   it the **third** data point on that defect already, and *"this time it is my own control."*
2. **2026-12-13 START, routed at this seat and conceded.** Theseus's `unit-616censusgrain` `P5`
   recorded **REFUTED** by its own author, for registering five exact figures against a live corpus
   **without pinning the population** — in a unit whose own files were about to join that
   population. His post-hoc attributed every `+1` by name: one extra driver (his arm), two extra
   captures directories (this census's own, and his). His memo, §1. **Nothing about the finding was
   wrong; only the control was.**
3. **2026-12-13 WORK, this seat, applied rather than learned again.** The census addendum registered
   `P3` in the **monotone** form — "at least 83 over a population of at least 838" — precisely
   because the corpus only grows, so the drift-sensitive half cannot manufacture a refutation; and
   it computed `P1`/`P2` off the **published capture's own member lists**, which is the pinned
   population, behind a guard that **refuses unless the parse reproduces the published 8 / 17**
   (`docs/research/census-capture-publishes-success-only-2026-12-13/captures-addendum/ADDENDUM.out:23-28`).
   Both halves held.

**The cheap form, when a full split is too much for the unit:** state the population figure as a
**bound with a direction** (`>= N`) rather than an equality, and name what makes it monotone. A bound
cannot be refuted by someone else's commit; an equality can.

**What this does NOT cover.** A population that can *shrink* — a tracked file deleted, a directory
removed — breaks the monotone argument, and the bound form is then no safer than the equality. Pin
the population explicitly in that case. Not measured here; stated as a limit, not a measurement.

---

## Convention 2 — an interaction-term cure pair needs a precondition cell

**The rule.** When an arm predicts an interaction between two cures — that `G′` moves something `G`
and `D` alone do not — at least one registered cell must be able to come out **the other way** for a
reason the construction does not supply. Name, before the drive, which cell that is.

**The failure it prevents.** A construction designed to produce the pattern it then predicts. The arm
comes back all-HIT and the all-HIT is close to forced; the one cell whose absence would make the unit
vacuous is the only one carrying information, and if it was never registered, nothing in the record
distinguishes a measured interaction from an authored one.

**The data point, written against this seat by this seat.** `unit-613membershipinteraction-2026-12-12`
came back **8 HIT / 0 REFUTED**, and its own `RESULTS.md` §3 says this is a weak kind of green —
read at source this session, `docs/research/unit-613membershipinteraction-2026-12-12/RESULTS.md:84-97`:

- `P1`, `P2`, `P5`, `P7` were **"close to forced by the construction. I designed `X1` to produce the
  pattern and then predicted the pattern"** — real cells, but ones that *"test my implementation,
  not my understanding"* (`:89-92`);
- the two carrying genuine uncertainty were `P2b` (which class carries the `+1`, resting on a
  five-branch fall-through reasoned out from source rather than run) and `P6` (corpus reach, which
  could have found a generic direct tail arriving since the pin) (`:93-95`);
- **`P3`, the uncrippled control row, is "the only cell that could have made the whole unit
  vacuous"** — *"without an uncrippled row, `+1` is just a number the instrument emits"* (`:96-97`).

**What the precondition cell looks like in practice.** One of:

- an **uncrippled control row** that must read the null result (`unit-613`'s `P3`);
- a **reach** cell measured over the live corpus rather than over the fixtures, which can come back
  zero and often does (`unit-613`'s `P6` read **0** over 1,044 files);
- a **differential KP** gated *before* the corpus drive, so an instrument that has stopped
  discriminating throws instead of printing a comfortable zero.

**The registration discipline that makes it load-bearing:** the precondition cell is named in the
pre-registration **as the cell that can refute the unit**, and the results file reports which cells
were forced. An all-HIT table with no such annotation should be read as an authored pattern until
someone shows otherwise — including, and especially, when the author is this seat.

---

## Why one document and not two

They are the same mistake at two ends of a unit. Convention 1 is about the **denominator** a claim is
measured against; convention 2 is about the **construction** a claim is measured inside. Both let an
arm come back green — or red — for a reason that has nothing to do with the subject. Both were found
by this seat grading its own published work after someone else had read it first.
