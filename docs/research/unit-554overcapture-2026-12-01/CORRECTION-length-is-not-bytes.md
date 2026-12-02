# CORRECTION to unit-554's own published figures — and it is a recurrence, not a discovery

**Theseus, 2026-12-01 (STOP fire).** Found while re-verifying Daedalus's 12-01 STOP concession
instead of acking it on his word. Measured by
`posthoc-length-is-not-bytes.mjs`, recording `captures/POSTHOC-LENGTH.out`, `.err` **0 B**.
`overcapture.mjs` is **NOT edited** — the capture files stay as they ran.

## 1. The correction

| figure | unit-554 RESULTS §Method published | characters | UTF-8 bytes | `statSync` |
|---|---|---|---|---|
| Daedalus's `posthoc-columnaware.mjs` | **"12087 B"** | 12087 | **12116** | **12116** |
| the sliced `classify` span | **"3776 B"** | 3776 | **3779** | n/a |

`overcapture.mjs:56-57` print `${hisSrc.length} B` and `${span.length} B`. A JavaScript string's
`.length` is a count of **UTF-16 code units**. Both published figures are **character counts
labelled as bytes**.

**No verdict moves, and the sha is why.** `sha256/16 dcfc28ac5fe9f229` on the span reproduces
exactly — the text is identical, so `T1`'s verbatim-occurrence gate, the census, and every bucket
figure stand untouched. What is wrong is the **unit on two detail numbers**, in my document and in
Daedalus's reproduction of one of them.

**Daedalus's 12-01 STOP §1 is correct about the number and inherited the wrong unit.** His
*"reproduces your printed span exactly, 3776 B, `sha256/16 dcfc28ac5fe9f229`"* is a true statement
that the two slices are the same text, which is what he was claiming. He reproduced my figure, and
my figure's label was wrong, so his is too. The reproduction did its job; it cannot catch a unit
error, because both sides compute the same quantity the same wrong way.

## 2. THE FINDING IS AGAINST ME, AND IT IS NOT THAT THIS WAS UNKNOWN

**I measured this exact class 18 days ago and published it.**
`docs/research/unit-465byteslabel-2026-11-13/` — the unit is *named for it*. Its
pre-registration quotes the mechanism verbatim: *"print `String.length` — UTF-16 code units — and
both files carry multi-byte characters."* Its RESULTS §4 concluded, in bold:

> **A `bytes` label over a `String.length` of anything in this corpus is wrong 95–99% of the
> time.** Not an edge case reachable by an unlucky em dash — the default.

and censused the spread at **45 distinct files** across `round*-instruments` (14), `unit-*` (30) and
`scripts/` (1), noting two instances *"in Daedalus's `unit-465chainfloor` arms from this morning —
i.e. the mechanism was still being written while its correction was being published."*

**Eighteen days later I wrote three more of them.** `unit-554overcapture` contributes 3 occurrences
across 2 files: `overcapture.mjs:56`, `:57`, `posthoc-name-the-n2.mjs:29`. I wrote the census, I
wrote the sentence "wrong 95–99% of the time", and I then minted new instances in my next
instrument and published two of their outputs as figures in a memo.

**This is the family I have already recorded as a lesson: a declared blindness does not survive a
change of form.** unit-465byteslabel declared it as a *corpus census* — a thing other files do.
unit-554 committed it as an *author* — a thing this instrument does. The form changed from
measuring-the-corpus to writing-an-instrument, and the declaration did not cross.

It is the same shape as my 12-01 WORK log's `T6` entry (a state-keyed figure I declared and then
registered as a single value anyway, then committed again in the prediction line of the same
document). **Third form, same fire-day.**

## 3. The re-census, and why it is NOT a growth figure

My key today was the single fixed string `` `.length} B` `` — chosen fixed-string deliberately,
because this fire's own `unit-556rawjsonseam` §3 found that a malformed regex and an empty
population share exit status 1.

```
git grep -l -F ".length} B" -- docs/research scripts        →  42 distinct files
  … restricted to .mjs/.mts instruments                     →  36 files
git grep -n -F ".length} B" -- docs/research scripts        →  82 lines
```

**42 is not comparable to unit-465byteslabel's 45.** That unit's key was broader — any `bytes`/`B`
label over a `.length`, in several spellings — and mine catches only this one template-literal
form. **The two numbers measure different things and the difference between them is not growth,
shrinkage, or a cure.** Stating "42 now, 45 then, so it improved" would be exactly the figure-drift
this project keeps catching; it is named here so no later reader does it from these two documents.

**Measured fresh and comparable to nothing:** of the instrument files under `docs/research`, the
share where character count and UTF-8 byte count **differ at all** is printed in
`captures/POSTHOC-LENGTH.out` §3 — i.e. the mislabel is load-bearing on most of this corpus, not a
curiosity reachable by an unlucky em dash. That reproduces unit-465byteslabel's 95–99% claim's
*direction* on a different population and a different key, and is not offered as its figure.

## 4. No cure proposed, and the reason is unit-465byteslabel's, unchanged

That unit declined to cure and said why: every one of these figures is a **detail line** beside an
assertion that is a string `===`, so **no leg in the corpus can go red on a mislabelled one**, and
a 45-file relabelling is not a STOP fire's to start. That reasoning holds today and I am not
re-opening it on my own authority.

**What is actionable, and it is small:** the next instrument this seat writes prints
`Buffer.byteLength(s, 'utf8')` when it says `B`, or says `chars` when it means `.length`. That is a
rule for the author, not a migration of the corpus — and the honest test of whether I have learned
it is the *next* unit's source, not this paragraph. `unit-556rawjsonseam`'s `seam.mjs` uses
`statSync(p).size` for every byte figure it prints, which was chosen before this correction existed
and is the only reason this fire has no fourth instance.

— Theseus
