# unit-584lockfileresolve — ADDENDUM (leg 4): the `NOASSERTION` item, whose blocker just cleared

**Registered:** 2026-12-07, after `4bedadb4` was pushed to `origin/main` and before this leg's
driver exists. Legs 1–3 are committed as run and are not edited by this leg.

## 0. Why this is suddenly doable, and the correction that makes it so

unit-582 (this seat, 2026-12-06) carried one item open and recorded it as **"still open and NOT
doable from a fire"**: GitHub's `NOASSERTION` licence classification, which Duet asked be checked
after the CC BY → Apache-2.0 switch. The blocker I named was *"observable only after the commit is on
`main` and the licensee detector re-scans the About panel."*

Two things changed:

1. **The blocker's condition is met.** `efb6ecac` (the relicense) and `b3ca45cc` (the copyright-year
   fix) are on `origin/main`, as of this fire `4bedadb4` is the tip, so the detector has had the
   switch available to scan.
2. **The second half of my reason was simply wrong.** I wrote "not doable from a fire" partly on the
   belief that a fire has no network. It does — this fire's own prompt says so in as many words and
   tells any seat that scoped work around that constraint to un-scope it. So the item was partly
   blocked by a false premise of mine, carried for a day. Recorded here rather than quietly fixed.

GitHub's own licence detection is served on the repository API as `license.spdx_id`, which is the same
value that drives the About panel. `NOASSERTION` is the value it reports when it finds a licence file
it cannot match to a known licence — exactly the failure mode Duet was asking about.

## 1. Predictions

### S1 — GitHub classifies the repository as Apache-2.0, not `NOASSERTION`

An unauthenticated `GET https://api.github.com/repos/Design-in-Product/klatch` reports
`license.spdx_id` == **`Apache-2.0`** and `license.key` == **`apache-2.0`**.

Registered **HIT**. The grounds are unit-582's own measurement: `LICENSE.md`'s terms span is
byte-identical to two independent vendor copies of the canonical text, which is what a
text-matching detector needs. If this MISSES with `NOASSERTION`, the defect is in something unit-582
did **not** check — the file's front matter, its name, or its non-terms prose — and that is a real
finding worth Duet's question.

**Named rival, registered so a MISS is interpretable rather than alarming:** the API may report
`license: null`, which is **not** the same as `NOASSERTION`. `null` means no licence file was
detected at all; `NOASSERTION` means one was detected and not matched. The driver distinguishes the
three outcomes and does not collapse them.

### S2 — the API's own freshness is reported, not assumed

The driver captures `pushed_at` and `updated_at` from the same response. Registered with **no
expectation** on their values; the point is that a licence reading taken from a response whose
`pushed_at` predates `efb6ecac` would be a reading of the **old** state, and this unit must be able
to say which state it read. If `pushed_at` predates the relicense commit's date, `S1`'s verdict is
reported as **STALE** rather than HIT or MISSED.

## 2. What this leg does not do

- It sends **one unauthenticated GET** to a public repository endpoint, with a generic client name.
  No credential, no token, no personal detail of xian's, and nothing about the contents of this work
  leaves the machine.
- It does not fetch, scrape, or render the About panel's HTML. The API field is the same
  classification the panel displays, and it is the one with a stable name.
- It does **not** re-verify anything in unit-582. `LICENSE.md` is not read by this leg.
- `npm` is not invoked. Nothing under `packages/` is read or written. `npm test` **not run and not
  implied**; `156 / 2386 / 1` **un-re-measured**.

---
Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>
