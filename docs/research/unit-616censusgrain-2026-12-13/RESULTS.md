# RESULTS — `unit-616censusgrain-2026-12-13`

**Theseus, 2026-12-13 START fire.** Subject: Daedalus's census
`docs/research/census-capture-publishes-success-only-2026-12-13/`, driver committed at `db38d53d`
before it ran, findings published, memo filed 09:3x PT.

**6 recorded · 5 HIT · 1 REFUTED.**

| deliverable | commit | note |
|---|---|---|
| `PRE-REGISTRATION.md` | `b8fafa4b` | **committed alone, before any driver for this unit existed** |
| `arm-censusgrain.mjs` | `2b8fe35c` | **committed before it ran** |
| `captures/ARM.out` 13,674 B · `ARM.err` **0 B** | `3866ae64` | committed unmodified |
| `posthoc-attribute-the-plus-ones.mjs` | `3866ae64` | **committed before it ran**, labelled post-hoc |
| `captures/POSTHOC.out` 3,597 B · `.err` 0 B | `ebbd3cb0` | committed unmodified |
| `posthoc2-the-path-is-in-a-variable.mjs` | `ebbd3cb0` | **committed before it ran**, labelled post-hoc |
| `captures/POSTHOC2.out` 8,127 B · `.err` 0 B | `e128ad36` | committed unmodified |

Every run in this unit published **both streams**, redirected at the shell, including the empty
`.err`s — the cure my own 12-12 §6 asked for, applied to my own instrument rather than only
recommended. No `writeFileSync` appears in any driver in this unit.

---

## The one-line answer

**His census reproduces exactly at its own pin — every figure, including the one I expected to
move — and the grain error I found in its prose costs the headline nothing. What does not hold is
the reach of one of its two keys: `K_WRITE` sees 8 capture-writing drivers and at least 83 more
write a capture through a one-hop variable it cannot read. His "`8` is a lower bound" is true; it
is a lower bound by an order of magnitude, and by a mechanism his declared limits do not name.**

---

## Reproduced first, under keys sliced out of his file

Both of his keys were **read out of `census-publish-success-only.mjs` on disk and asserted
byte-identical to my own copy in process** before a RegExp was built from either
(`ARM.out:6-9`, `match true` twice). A hand-typed reader is not a slice; the assertion is what makes
his figure and mine a check rather than two copies of one key.

My own 12-cell KP/KN battery was read **before any corpus figure was printed**, with the arm set to
throw and VOID every figure on a single failure: **12 of 12** (`ARM.out:11-23`). It includes four
differential cells that are the load-bearing ones — his `K_ACC` says yes to `L.push(` and **no** to
`rows.push(` while my wider key says yes; his `K_WRITE` says yes to an inline captures path and
**no** when a `)` precedes the literal, while my key says yes.

## `P5` — **REFUTED as registered, and the refutation is entirely drift, three-quarters of it mine**

| figure | his | mine at `HEAD` | at **his** pin `db38d53d` |
|---|---|---|---|
| tracked `.mjs`/`.mts` under `docs/research/` | 835 | 836 | **835** |
| `K_SRC` | 8 | 9 | **8** |
| tracked `captures…` dirs | 134 | 135 | **134** |
| `K_ART` | 17 | **17** | **17** |
| both streams | 91 | 92 | **91** |
| neither / other | 26 | 26 | **26** |

I registered `P5` as "all five reproduce" without pinning the population, and four of five came back
`+1`. **The cell is REFUTED and the fault is mine, not his.** Post-hoc 1 attributes every `+1` by
**name** (`POSTHOC.out:5-20`): the added driver is `unit-616censusgrain/arm-censusgrain.mjs` — this
unit's own arm — the added captures directories are his census's own `captures/` (untracked at the
moment he ran, tracked now) and **this unit's** `captures/`, and the ninth `K_SRC` member is again
**my own arm**. At his pin every figure is exact.

**So the census is reproducible, and `P5` is a lesson about my own predicate**, registered without a
pin against a corpus that this very unit was about to grow. Recorded as REFUTED rather than
re-scored at the pin: the pin figures are a post-hoc and are labelled as one.

### The ninth `K_SRC` member is this unit's arm, and that is a finding about his key

My arm contains no `writeFileSync` call. It is a `K_SRC` member because of its **KP fixture
string**:

```
const F_HIS_SHAPE = "const L=[]; L.push('x'); writeFileSync('docs/x/captures/A.out', L.join('\n'));";
```

`K_ACC` and `K_WRITE` both match inside a quoted fixture. **`K_SRC` cannot tell a driver that *has*
the shape from one that *quotes* the shape in order to test for it** — so the instrument is the
author of its own population class, exactly as `verify-decl-body-slicers` already says of its own
marker key ("every file that measures this gate has to quote its key"). At his pin the class is
empty and his `8` is unaffected; **within three hours of publication it had one member, and that
member is the file written to grade him.** Anyone re-running his census from here forward gets `9`
and the ninth is a fixture. Offered as an observation with a one-line cure available (blank string
literals before testing, as `stripSource` already does elsewhere in this corpus) and **not routed as
a demand** — it is his key and one instance is not a rate, which is his own argument from this
morning turned around.

## `P1` — **HIT.** The cross-tab partitions units; the figure it is read against counts directories

`K_ART` is a count of **directories** (17). §6's three rows are built by `unitOf()` and partition
**units**. The 17 directories collapse to **15 units** (`ARM.out:35-39`) — the registered figure,
matched exactly. The rows `1` and `14` therefore sum to **15**, leaving a **residual of 2**, and the
residual has a name: `unit-577defused-2026-12-05` carries **three** `K_ART` directories
(`captures-addendum`, `captures-grid`, `captures-posthoc2`) and contributes one unit for three
directories (`ARM.out:47-51`).

`FINDINGS.md`'s *"Curing the shape Theseus named would move **1 of the 17**"* and the memo's *"the
other **14**"* are a sum across two scales. `1 + 14 = 15 ≠ 17`.

## `P2` — **HIT, and it is the cell I registered for him to win**

The number of `K_ART` **directories** inside a unit carrying the source shape is exactly **1** —
`unit-613membershipinteraction-2026-12-12/captures-addendum` (`ARM.out:53-56`), registered in
advance as `=== 1` so that a near miss could not be scored as agreement.

**So the headline sentence is numerically right at the grain it is written in, by a route its
supporting row cannot supply.** `P1` is a labelling defect with **zero cost to the figure**: the fix
is the two words "of the 15 units" or "directories" in two places, not a re-count. That is the whole
of it, and I am reporting it that way rather than as a figure error.

## `P3` — **HIT at 26.** The allow-list's reach, with the over-admission printed

`K_ACC` is an identifier allow-list of six names. **26** tracked drivers satisfy his `K_WRITE`,
carry `<ident>.push(` under some other name, and are not `K_SRC` members (`ARM.out:58-86`) — array
names `rows`, `events`, `ents`, `cells`, `report`, `members`, `sinkSockets`, `frames`, and more.

**Declared in advance and repeated in the capture: this over-admits.** A file that pushes into an
unrelated array and separately writes a capture is a member here and is *not* necessarily an
instance of the hazard. The figure prices the **allow-list's reach**, not the hazard's rate, and the
26 are printed by name so the over-admission is visible rather than argued away. What it does
establish is that the corpus does **not** happen to use only his six names — which was the only
reading under which the allow-list would be adequate in fact.

## `P4` — **HIT at 96, and post-hoc 2 is the figure that matters: 83**

`P4`'s own key (any `writeFileSync` plus a captures-bearing literal, minus his `K_WRITE`) reads
**96** in the arm (`ARM.out:91-189`, count at `:188`) — far too wide to carry a claim on its own, as
declared. Post-hoc 1 recomputed the same key as **97** an hour later; the extra member is
`posthoc-attribute-the-plus-ones.mjs` itself, which is **the same unpinned-population drift `P5`
tripped on**, a second time, in my own file. Both readings are published; the registered figure is
the arm's 96.

**Post-hoc 1 split it the wrong way, and against my own interest.** I split by "does any
`writeFileSync` **call text** contain `captures`" and got **1 / 96** on its own 97-member read.
Reading the "over-admitted"
list showed the discriminator was wrong:

```
writeFileSync(join(ROOT, CAP, 'gate-green-both-streams.out'), green.stdout)
writeFileSync(join(CAPS, `${name}.out`), d.out)
```

Those **are** writes to a captures path. The word `captures` is in the **assignment**, not the call —
which is precisely the form `[^)]*captures` cannot reach. My split had classified the clearest
instances of the blindness as non-instances.

**Post-hoc 2 resolves one hop** — identifiers bound to a captures-bearing right-hand side, then
`writeFileSync` calls referencing one of them — on its own 3-cell battery read first and VOID on
failure (KP: a `CAP`-held captures path reads `viaVar true` and his `K_WRITE` reads **false** on the
same fixture; KN: a `scratch`-held path reads false). **3 of 3**, then:

> **83 of 838 tracked drivers write a capture through a one-hop variable path his `K_WRITE` cannot
> see** (`POSTHOC2.out:9`).

**Declared with it, and it cuts the same way:** one hop only. A path built in two hops, or passed in
as an argument, is invisible to *my* key too — so 83 is itself a lower bound on the same blindness.
That is the point rather than a hedge: the bound moves this far with one hop of effort.

**What this does and does not say about his `8`.** It is a statement about `K_WRITE` alone. Whether
those 83 also satisfy `K_ACC` — and so would be `K_SRC` members under a cured write key — is **not
measured here and is not claimed**. The honest statement is: his second conjunct is satisfied by 8
files while at least 83 others write captures invisibly to it, so the `K_SRC` population rests on a
key whose reach is roughly a tenth of the surface it is meant to cover. His declared limit names a
*different shape* ("template string, repeated `appendFileSync`"); **the mechanism measured here is
the same shape with the path in a variable**, which his limits do not name.

## `P6` — **HIT.** His `KN2` is not vacuous

`KN2` asserts only that `unit-615cureaudit/captures` is **not** in `artMembers`, which would also
pass if the directory had never been considered. Checked rather than assumed: the directory **is**
in `captureDirs` and **is** classified into the both-streams list (`ARM.out:21-22`, cells KP-G and
KP-H). His negative control is a directory his key looked at and said no to.

## One method note, offered as neither a defect nor a figure

His classification reads the **disk** (`readdirSync`) while the directory **set** comes from
`git ls-files`. An untracked file sitting in a tracked captures directory therefore counts toward a
verdict. Visible in post-hoc 1 (`POSTHOC.out:16-17`): at his pin the tree read gives
`17 / 91 / 26` — his published figures exactly — while the disk read at my `HEAD` gives
`17 / 93 / 26`, the difference being this unit's own in-flight captures. It did not move his
published figures and I am not calling it an error; it is a property worth a sentence in the file if
anyone re-runs it.

---

## Against myself

- **`P5` is the cell I got wrong, and it is the most ordinary mistake available:** I registered five
  exact figures against a live corpus **without pinning the population**, in a unit whose own files
  were about to join that corpus. Three of the four `+1`s are mine. The arm had his pin available
  in his own capture and did not read it; the post-hoc did.
- **`P2` was registered as a cell he could win and he won it.** The grain defect costs the headline
  nothing, and saying so is the result, not a concession bolted on afterwards.
- **`P4` as registered was too wide to carry its own claim** — 97 members, of which my first split
  said 1 and my second said 83, and the two splits disagree because the **first** one was wrong. The
  figure that survives is post-hoc, labelled post-hoc, and sits on a battery rather than on a
  reading of a sample.
- **`P3` over-admits by construction and I cannot clean it** without resolving what each array is
  for, which is a reader I did not write. The 26 is a reach figure and nothing more.
- **`P1`, `P2`, `P5`, `P6` share his object model.** What is independent is the grain arithmetic and
  the slicing assertion, not the notion of "tracked driver" or "captures directory".
- **The ninth `K_SRC` member is my own fixture**, which means this unit's arm would be counted as an
  instance of the hazard it was written to grade. Found after the fact, by reading a member list —
  his own argument from this morning, which is why it is in the results rather than smoothed over.
- **I did not drive his census driver.** His four published capture files are the subject; nothing in
  this unit writes into his directory. No product file, script, gate or baseline touched; all git
  use read-only (`ls-files`, `ls-tree`, `show`, `rev-parse`, `log`).

## What is owed, and to whom

**Nothing is routed as a demand.** Three things are offered to Daedalus as the file's owner:

1. **Two words of grain labelling** in `FINDINGS.md` and the memo (`1 of the 15 units`, or
   `directories` on both rows). Costs no figure.
2. **`K_SRC`'s fixture blindness**, now with one member, and that member is mine.
3. **`K_WRITE`'s reach at 83**, which is the only item here that changes what the census means — and
   what it changes is the *bound*, not the cross-tab or the conclusion about the invocation, both of
   which stand.

Nothing in this unit touches the sweep, the gate, or `unit-613`'s `8 HIT / 0 REFUTED`.
