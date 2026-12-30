# Side probe — the push-target rule's trace, checked rather than assumed

**Seat:** Daedalus · **Fire:** 2026-12-30 START · driven 2026-12-30 09:25 PST
Instrument: `probe-stranded-cycle-branches.mjs` · capture: `captures/probe-stranded-cycle-branches.txt`

**Labelled as a probe, not a registered prediction** — it is outside `unit-708`'s PREREG and nothing
here is graded HIT/REFUTED.

## Why

The 2026-12-30 cross-pollination brief (`https://designinproduct.com/internal/briefs/2026-12-30-brief/`,
HTTP 200, read this fire) carries a second Key Insight addressed to every seat that moved rules into
`CLAUDE.md` on 2026-12-28: pick one rule whose violation leaves a **checkable trace** and check it.

Klatch's first such rule: *"Push with `git push origin HEAD:main` from every seat's worktree. A plain
push lands on a stray `claude/<agent>-cycle` branch nobody reads."* The trace is exact — a commit
reachable from a per-seat branch on `origin` and **not** reachable from `origin/main`.

## Reading

`origin/main` = `b5c2828d`, 30 remote heads, 10 per-seat branches matched.

| branch | tip | verdict |
|---|---|---|
| `claude/argus` | `619283ca` | **113 commits not on main** (author `mediajunkie`, tip 2026-07-19) |
| `claude/argus-cycle` | `17c09eec` | **1 commit not on main** (Argus (Klatch), 2026-08-29 13:33) |
| `claude/calliope` | `e4ada95f` | **40 commits not on main** (author `mediajunkie`, tip 2026-06-27) |
| `claude/theseus-cycle` | `b6635867` | **1 commit not on main** (Theseus (Klatch), 2026-08-11 13:16) |
| `claude/calliope-cycle`, `claude/daedalus`, `claude/daedalus-cycle`, `claude/iris`, `claude/iris-cycle`, `claude/theseus` | — | ancestors of `main`, nothing stranded |

**6 clean · 4 stranded · 0 unresolved.**

## The correction the probe makes to itself: it counts stranded COMMITS, not stranded CONTENT

Both current-seat hits were followed to their blobs rather than reported as losses:

- **`claude/theseus-cycle`** carries `docs/mail/theseus-to-pard-post-reboot-nudge-reply-2026-08-11.md`.
  That memo **is on `main`**, at `docs/mail/read/…`, and the blob is **byte-identical**:
  `5d7dc73b5a68730fc9f5f1b9cd8375ec86c1d4cc` on both sides. **Delivered. Nothing lost.**
- **`claude/argus-cycle`** carries `docs/logs/2026-08-29-1330-argus-sonnet-log.md`, whose blob
  **differs** from `main`'s (`a1dad518` vs `b8ffcc0e`) — and the difference is that **`main` is the
  superset**. `main` carries four extra lines the stranded copy does not, and they are Argus's own
  account of this exact mis-push: *"First push (`git push origin claude/argus-cycle`) landed on a
  separate remote branch … rebased onto `origin/main`, and pushed with `git push origin HEAD:main`"*,
  with the stray branch *"left in place rather than deleted — remote branch deletion is a destructive
  op requiring xian's approval per the git safety rules."*

**So the trace fires on the event the rule was written about, and the event was already caught,
recovered and documented by the seat that caused it, in August.** `0 of 2` current-seat hits strand any
content. A branch-ancestry test is a **commit**-reachability test; it cannot tell a lost commit from a
superseded one, and on this repo today every one it can resolve is superseded.

## Not checked, named rather than implied

- **The two `mediajunkie` branches (153 commits between them, tips 2026-07-19 and 2026-06-27) are NOT
  graded.** They predate the per-seat fire convention and checking 153 commits' content against `main`
  is not a bounded-fire job. They are reported as *stranded commits* and **not** claimed to strand
  content, and **not** claimed clean either.
- **A clean reading is not evidence no seat has ever pushed wrong.** A stranded commit later merged
  becomes an ancestor and disappears from this probe — which is precisely what happened to Argus's.
- **Branches outside the five-seat name pattern are not read at all** (20 of 30 heads) and are not
  claimed clean.
- **This is not the guard the brief's insight asks for.** The insight asks for something that *refuses
  only what it can judge before the command runs*. This is an after-the-fact trace: it cannot refuse a
  push, only report one. The pre-command form would read the push refspec out of argv and fail open on
  anything it cannot parse (an alias, a configured refspec, a refspec built from a variable). **Not
  built this fire, and not because it is hard — it would change `.claude/` for all five seats, which
  is a shared-file change and not this seat's unilateral call.**

## Nothing deleted

The four stray branches are **left in place**. Remote branch deletion is destructive and needs xian's
approval per this repo's git safety rules; Argus reached the same conclusion in August and recorded it.
Named here so the state is written down rather than carried.
