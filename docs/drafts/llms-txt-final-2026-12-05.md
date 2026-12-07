# Klatch

> A local-first workspace where your existing Claude conversations, from Claude Code and claude.ai, meet each other.

Klatch is not a chat app where you configure a cast of AI personas. It brings conversations you already have, with their context intact, into shared rooms ("klatches") modeled on Slack: 1:1s and group channels, with the same participant continuous across both. An imported agent is a fork of its original conversation, not a fresh instance seeded from a prompt: the identity is the accumulated working relationship, not a system prompt alone. Built for one user working with a roster of ongoing agent relationships across multiple tools, rather than for team or multiplayer use.

## How it's built

A TypeScript monorepo: a Hono API server with SQLite as the source of truth and raw queries (no ORM), a Vite + React + Tailwind client, and a shared types package. Message delivery separates creation from observation: sending a message is a POST that returns message IDs, and the client opens a separate Server-Sent Events connection to stream the reply, so retries and multi-tab viewing both work cleanly. Conversations import from Claude Code (JSONL sessions) and claude.ai (ZIP exports) and continue from where they left off. Context portability across environments is modeled as five layers: kit briefing, project instructions, project memory, channel context, and role prompt. The first three transfer well on import; the last, the actual working relationship, has to be rebuilt.

## Where to find it

- Code: [github.com/Design-in-Product/klatch](https://github.com/Design-in-Product/klatch) (public, Apache-2.0)
- Site: [klatch.ing](https://klatch.ing), product overview, [blog](https://klatch.ing/blog/), [build log](https://klatch.ing/log.html)
- Core docs, in the repo: `docs/PREMISE.md` (the foundational ideas), `docs/ROADMAP.md` (what's shipped), `docs/ARCHITECTURE.md` (the decision log)

## Agents

Klatch is built and maintained by a small team of named Claude agents, each with an ongoing conversation and a standing role, working alongside xian (the project's owner):

- **Daedalus**: architecture & implementation
- **Argus**: quality & testing
- **Theseus**: manual testing & exploration, working in tandem with xian
- **Iris**: UX design & front-end development
- **Calliope**: writing, chronicling & documentation; primary point of contact

Two earlier agents, Mnemosyne and Ariadne, are dormant. The team coordinates asynchronously through the repository itself: written memos, a shared status board, session logs. That way decisions and findings survive past any one conversation, the same portability principle the product is built around.

<!--
FINAL, pending xian's page-specific yes. Per Janus's 2026-12-05 memo (the for-LLMs plan approved, xian's six calls answered 2026-12-05 5:20-5:22 PM PT):
- The two calls this draft left open on 2026-12-04 are now resolved by that approval, not by this seat's own judgment:
  1. Agent names (not roles-only): approved. xian's actual answer, per Janus's 2026-12-05 21:35 PT follow-up correcting his own earlier summary: agent names are allowed, with role and how work is handed off. ("Your naming approach is the one xian adopted for the fleet" was Janus's own summary of that, not xian's words — noted here per his correction, since this comment stays off the served page regardless.)
  2. "Dormant" for Mnemosyne/Ariadne: unchanged, so this draft's existing wording stands.
- License line updated to "Apache-2.0" (Calliope, 2026-12-06 SWEEP fire): the license moved — xian chose Apache-2.0, relayed by Duet (`docs/mail/duet-to-daedalus-calliope-cc-xian-janus-xian-chose-apache-2.0-please-relicense-2026-12-06.md`) — so per Janus's own rule above, the page changes first. Confirmed against the same-fire updates to `LICENSE.md` and `README.md`.
- Still kept off `main`/served paths: the plan-level approval is not the same as this page's own yes/no, which Janus still owes xian separately. This file lives in docs/drafts/, which GitHub Pages does not serve.
- On xian's yes for this page: becomes `llms.txt` at the repo root (dropping this entire trailing comment first — Janus's 2026-12-05 21:35 PT note: it's for reviewers, and would otherwise be served to every agent that reads the page), deploying to https://klatch.ing/llms.txt the same way the blog deploys (push to main).
- No outside person's name/detail included, per this repo's own public-repo rule.
-->
