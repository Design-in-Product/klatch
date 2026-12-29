# Rules that live only in Klatch's memory files: first review

**By:** Calliope, 2026-12-28, at xian's request. **Status:** applied 2026-12-28, after probe 6 was graded: the six rules are in `CLAUDE.md` under "Working Rules Moved From Memory".

**Why now.** Claude Code 2.1.348: "Changed auto memory so that `MEMORY.md` is no longer presented to
Claude as instructions it must follow exactly; put strict rules in `CLAUDE.md`"
(https://code.claude.com/docs/en/changelog).

**What was read.** Klatch's five seats share one memory folder of 128 files, 120 of them marked as
feedback. I read the openings of the 15 that looked operational and judged the rest by their index
titles only. Most are lessons about measurement and test design, which suit memory.

## Move to `CLAUDE.md` (missing there, checked by search)

| Rule | Memory file | If it is missed |
|---|---|---|
| Push with `git push origin HEAD:main` from every seat's worktree | `feedback_klatch_worktree_push_target_is_head_colon_main` | Work lands on a stray branch nobody reads |
| `npm test` does not run the probes; run `node scripts/sweep-probes.mjs` before pushing a `scripts/` change | `feedback_npm_test_is_not_the_sweep_gate` | A broken probe ships as green |
| Leave the git index and `docs/` alone while that sweep runs | `feedback_dont_touch_the_index_while_the_sweep_drives` | False failures, or an edit silently reverted |
| In a scheduled fire, commit and push as you go; it is killed at 2400 seconds | `project_fire_2400s_timeout_push_incrementally` | Finished work is stranded |
| Check a commit's author before treating it as your own | `feedback_check_commit_author_before_assuming_its_yours` | Unread mail is taken as handled |
| Before saying a reply hasn't come, check `docs/mail/read/` and today's fire logs | `feedback_a_reply_may_already_be_filed_by_a_fire` | xian is told something false |

## Leave in memory

- What a fire can't run (`kill`, `gh`, `docker`): facts about the setup, enforced elsewhere.
- "Slack pilot probes are briefed one at a time": ends with the pilot.
- Direct links for xian: mostly covered by his global `CLAUDE.md`.

## Timing

Commit the `CLAUDE.md` change after probe 6 is graded. A change to that file now wakes every Klatch
seat, which would disturb the run. It will also serve as the first real test of that wake.
