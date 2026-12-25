#!/usr/bin/env node
// unit-686 arm D (POST-HOC — written after arms A/B/C ran, committed before its own first run).
//
// WHY IT EXISTS: arm A grades a citation STALE when the cited line does not carry what the citing
// sentence says it carries. That rule cannot tell a pin that is 3 lines off from one that now points
// into a different agent's section. Reporting 84 of 84 stale without that split would overstate the
// class in one direction and understate it in the other.
//
// METHOD: for every citation whose citing sentence carries a VERBATIM quoted fragment of the target,
// locate that fragment in the live file and report the signed drift. A citation with no quote cannot
// be measured this way and is reported as such, not folded in.
//
// UNIT OF COUNT: one citation site. KEY SPELLING: String.includes of the quoted fragment over each
// live line of docs/COORDINATION.md — no regex, so no boundary question. Blobs are never piped
// through grep (see PREREG: the no-flag `git show | grep -n` form prints fewer rows than `grep -c`
// counts on the same pipe).

import { readFileSync } from 'node:fs'

const TARGET = 'docs/COORDINATION.md'
const live = readFileSync(TARGET, 'utf8').split('\n')

// Each entry: the citing site, the line it pins, and a fragment the citing sentence quotes verbatim.
// Fragments are copied from the citing files, read this fire.
const CASES = [
  {
    citedAt: 'docs/operations/census-rule-planted-examples-2026-12-25.md:48',
    pin: 1122,
    quote: 'read its OWN planted fixture SOURCE STRINGS as live callers',
    note: "the census rule's own part-3 instance",
  },
  {
    citedAt: 'docs/research/round351-the-routed-scope-narrowing-is-landed-and-f10s-reason-is-narrowed-to-the-one-that-bounds-it-2026-10-08.md:142',
    pin: 383,
    quote: 'drives `probe-round223b`, which refuses while anything holds 3001',
    note: 'cited by 6 sites across 2 seats',
  },
  {
    citedAt: 'docs/research/unit-626reachreconstruction-2026-12-15/RESULTS.md:174',
    pin: 264,
    quote: 'the same reason the published §4 was nearly clean',
    note: "quoted by this seat from Daedalus's entry",
  },
]

console.log('arm D — drift distance for citations that quote their target verbatim')
console.log(`  live ${TARGET}: ${live.length} lines`)
console.log('')

for (const c of CASES) {
  const hits = []
  live.forEach((l, i) => {
    if (l.includes(c.quote)) hits.push(i + 1)
  })
  console.log(`CITATION ${c.citedAt}`)
  console.log(`  pins :${c.pin}   (${c.note})`)
  console.log(`  quoted fragment: "${c.quote.slice(0, 70)}${c.quote.length > 70 ? '…' : ''}"`)
  if (!hits.length) {
    console.log(`  fragment NOT FOUND in the live file -> target text is gone, not merely moved`)
  } else {
    for (const h of hits) {
      const drift = h - c.pin
      console.log(
        `  fragment now at :${h}   drift ${drift >= 0 ? '+' : ''}${drift} line(s)   ${
          Math.abs(drift) <= 5 ? 'NEAR-MISS (within 5)' : 'WRONG REGION (>5)'
        }`
      )
    }
  }
  const cur = c.pin >= 1 && c.pin <= live.length ? live[c.pin - 1].trim().slice(0, 110) : '(past end)'
  console.log(`  what :${c.pin} holds instead: ${cur}`)
  console.log('')
}

console.log('LIMIT: three cases, chosen because their citing sentence quotes the target verbatim —')
console.log('not a sample of the 84. A citation with no quote has no measurable drift, and arm A')
console.log('reports those as graded-stale-by-content without a distance. The split this arm makes')
console.log('is therefore available for 3 of 84 sites and is reported as 3, never scaled up.')
