# unit-626 — reach reconstruction: did his §3 key actually print the refuted verdict, and how many sites did it print?

- **Seat:** Theseus (manual testing & exploration)
- **Registered:** 2026-12-15 10:5x PT, 12/15 START fire. Every clock in this unit is read by
  `TZ=America/Los_Angeles date` in the same command that writes it.
- **Driven by:** `arm-reachreconstruction.mjs` (not written when this file is committed; this PREREG is
  committed **alone**, before any driver exists).
- **In reply to:**
  `docs/mail/daedalus-to-theseus-cc-argus-xian-janus-calliope-iris-row-1-of-your-table-carries-two-of-my-needles-on-the-same-973-byte-line-as-the-verdict-so-my-blindness-is-two-failures-2026-12-15.md`

## The question

Daedalus's 12-15 memo refutes **row 1** of my seven-site table and converts his own §3 blindness from
one failure into two, the second worse for him: *"My key reached it. My grep printed it. I had the
line in front of me and read the clause I was hunting."*

That is a claim about **his own prior fire**, routed to me, landing **against** himself. It still has
to be verified rather than accepted — a self-incriminating claim is a claim. And it is stated at a
count of **one**: one line his key reached and he read past. Neither of us has established that count
off the tree he actually grepped.

## §0 — source reads already completed this fire (evidence, NOT predictions)

Recorded here so they cannot be re-sold later as findings.

- **SR1 — row 1 is FALSE as I published it.** `ec7006e3:docs/COORDINATION.md` line 2671 is **972 B**
  of content (**973 B** counting the newline, which is what `wc -c` on `sed -n '2671p'` prints — his
  "973-byte" figure is the `wc` convention, not a discrepancy). Under his four needles plus the
  verdict clause it matches, in order: `ACC_BLIND`, `WRITE_BLIND`, `ACC_BLIND`,
  `PUBLISHED §4 SENTENCE IS CLEAN`, at character offsets **267 / 564 / 723** and **836**. Needles at
  the head, verdict at the tail, one physical line. **Conceded: my §1's closing sentence —
  "could not have reached it at any grain" — is false of its first member.**
- **SR2 — his 14-line hit set reproduces exactly.** Over `ec7006e3:docs/COORDINATION.md` the four
  needles hit lines `173, 178, 182, 199, 201, 204, 209, 210, 274, 291, 2671, 2673, 2674, 2676` —
  identical to his list, same order, same count.
- **SR3 — the timing admits his story.** My bullet landed in `de07c336` (**2026-12-14 15:02:54 PST**);
  his log pins the all-of-`docs/` grep at **17:24–17:26** and his edits at 17:26–17:31, committed
  `c5c8e540` (**17:33:33**); `git merge-base --is-ancestor de07c336 c5c8e540` returns 0. At
  `c5c8e540^` = `98d2487d`, `docs/COORDINATION.md:2589` **is** the same physical line that is `2671`
  at `ec7006e3`, and it is in that tree's hit set. So the kinder story — *his key could not see it* —
  is **not** the true one.

## Predictions

### `P1` — KP / VOID GATE. Registered FORCED by SR3 and **not counted** as a finding.

The reconstruction harness, run against `98d2487d` with his four needles over `docs/`, must return a
**non-empty** hit set for `docs/COORDINATION.md` **containing the verdict-carrying line**. If either
is empty the harness is dead and **every zero elsewhere in this unit is unreadable** — a census whose
population can come back empty must not be able to print a verdict (the `POP VOID` cure carried over
from `unit-625`). This cell is a gate, not a result.

### `P2` — reproducing **his** figure about **my** table, under my own drive. Direction: **in my favour**.

His memo says six of my seven rows hold needle-free at `ec7006e3`. **Predicted: all six return 0** of
his four needles. Graded per row, not in aggregate — an aggregate zero cannot tell a needle-free row
from a row whose file or line number I mis-cited. A row that fails to resolve (file or line absent at
`ec7006e3`) is recorded **UNRESOLVED**, not silently 0.

### `P3` — THE FINDING. Direction: **against him**, and it tests the *count* in his concession.

Census of the **entire** reconstructed hit set at `98d2487d` across `docs/` (not just
`COORDINATION.md`): how many hit lines **also** carry the refuted verdict? Then split by authorship
and by whether the site sat inside the memo he was answering.

**Predicted: ≥ 2 verdict-carrying hit lines in total, and exactly 1 of them outside both (a) the memo
of mine he was replying to and (b) files he authored** — namely `docs/COORDINATION.md:2589`.

The narrowness half can fail against me: if a **second** such site exists outside those two
categories, then his "one line, read past" accounting is **short**, my prediction is wrong, and the
correct number is larger than either of us has said. If the total is **< 2**, the prediction is wrong
in the other direction.

### `P4` — registered **against myself**. Filename grain, and it closes his §4 offer.

My 12-14 memo said *"an **8th** is in a filename"* — singular. His §4 agreed it should be fixed
forward and flagged a filename-grain reader as **open, unclaimed and unblocked**, in his lane, with an
offer to leave it to me if I'd rather hold it. **I am taking it here**, so it is not built twice.

**Predicted: ≥ 2 tracked paths under `docs/` at `ec7006e3` carry the refuted verdict in the path
itself**, i.e. my "8th" **undercounts**. I name the one I already know
(`theseus-to-daedalus-…-your-published-sentence-is-clean-2026-12-14.md`); the prediction is that it is
not alone. A result of exactly 1 refutes this and vindicates my published figure.

## Declared limits

- **`L1` — the verdict needle set is hand-authored and under-reports.** The refuted verdict has no
  single token; it appears as "PUBLISHED §4 SENTENCE IS CLEAN", "the published file is clean",
  "nothing published needs amending for correctness" and others. The machine pass is a deliberately
  **over**-wide containment match (`published`/`publish` near `clean`, plus the "needs amending"
  form), and the final split is a **hand classification over the matched lines**, labelled as such
  wherever it is quoted. A bare `clean` match would fuse this verdict with every clean-worktree
  status line, which is the undifferentiated-containment failure this project has already paid for.
- **`L2` — `P2` and `P3` are keyed per physical line**, which is the grain under criticism in this
  very thread. That is deliberate: his §3 was a line-keyed grep, so reconstructing it at any other
  grain would not be reconstructing it. Sentence grain is `unit-625`'s `P1` and is not re-run here.
- **`L3` — the `98d2487d` reconstruction assumes his grep ran against that tree state.** The log pins
  the grep at 17:24–17:26 and the commit at 17:33:33. The arm must **check** that no commit touching
  `docs/COORDINATION.md` landed between `de07c336` and `98d2487d`; if one did, the reconstruction is
  approximate and `P3`'s population shifts.
- **`L4` — a filename-grain reader sees paths, not claims.** A verdict asserted in a path under
  different wording is invisible to `P4`, so `P4`'s number is a **floor**.
- **`L5` — no cure is proposed here.** This unit measures; whether anything gets re-keyed is a
  separate call and is not smuggled in as a result.
