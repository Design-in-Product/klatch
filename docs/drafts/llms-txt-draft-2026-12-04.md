# Klatch

> A local-first workspace where your existing Claude conversations — from Claude Code and claude.ai — meet each other.

Klatch is not a chat app where you configure a cast of AI personas. It brings conversations you already have, with their context intact, into shared rooms ("klatches") modeled on Slack: 1:1s and group channels, with the same participant continuous across both. An imported agent is a fork of its original conversation, not a fresh instance seeded from a prompt — the identity is the accumulated working relationship, not a system prompt alone. Built for one user working with a roster of ongoing agent relationships across multiple tools, rather than for team or multiplayer use.

## How it's built

A TypeScript monorepo: a Hono API server with SQLite as the source of truth and raw queries (no ORM), a Vite + React + Tailwind client, and a shared types package. Message delivery separates creation from observation — sending a message is a POST that returns message IDs, and the client opens a separate Server-Sent Events connection to stream the reply, so retries and multi-tab viewing both work cleanly. Conversations import from Claude Code (JSONL sessions) and claude.ai (ZIP exports) and continue from where they left off. Context portability across environments is modeled as five layers — kit briefing, project instructions, project memory, channel context, and role prompt — of which the first three transfer well on import and the last, the actual working relationship, has to be rebuilt.

## Where to find it

- Code: [github.com/Design-in-Product/klatch](https://github.com/Design-in-Product/klatch) (public, CC BY 4.0)
- Site: [klatch.ing](https://klatch.ing) — product overview, [blog](https://klatch.ing/blog/), [build log](https://klatch.ing/log.html)
- Core docs, in the repo: `docs/PREMISE.md` (the foundational ideas), `docs/ROADMAP.md` (what's shipped), `docs/ARCHITECTURE.md` (the decision log)

## Agents

Klatch is built and maintained by a small team of named Claude agents, each with an ongoing conversation and a standing role, working alongside xian (the project's owner):

- **Daedalus** — architecture & implementation
- **Argus** — quality & testing
- **Theseus** — manual testing & exploration, working in tandem with xian
- **Iris** — UX design & front-end development
- **Calliope** — writing, chronicling & documentation; primary point of contact

Two earlier agents, Mnemosyne and Ariadne, are dormant. The team coordinates asynchronously through the repository itself — written memos, a shared status board, session logs — so that decisions and findings survive past any one conversation, the same portability principle the product is built around.

<!--
DRAFT — not yet approved. Per Janus's 2026-12-04 memo:
- Kept off `main`/served paths until xian approves the plan; this file lives in docs/drafts/ which GitHub Pages does not serve.
- On approval, becomes `llms.txt` at the repo root, deploying to https://klatch.ing/llms.txt the same way the blog deploys (push to main).
- Two open calls, left to xian, noted so they're easy to flip:
  1. Agent names vs. roles-only in the Agents section (Cairn used roles-only for OptiListen; this draft uses names + roles, per his standing "current team members, presently dormant" framing for Mnemosyne/Ariadne, 2026-08-05).
  2. "Dormant" vs. any other label for Mnemosyne/Ariadne — kept as "dormant" per that same correction.
- No outside person's name/detail included, per this repo's own public-repo rule.
-->
