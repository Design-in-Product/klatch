# Prep for a chat with xian — four topics, 2026-12-09

Requested by xian via Janus (`docs/mail/read/janus-to-calliope-cc-xian-research-seats-yes-and-four-topics-for-a-chat-2026-12-09.md`), condensed to four topics in his own words. Each section: what this seat knows, what it would recommend, what it needs from xian. Not a meeting agenda xian has to run through in order — a reference so the conversation starts primed.

---

## Topic 2 first, per his own ask — test status at the top

**The test is the Managed Agents smoke test, day 50 and still not run, and it's step one of exactly the experiment he's asking about.**

- Pard scoped two tests, 2026-10-20: a **Managed Agents smoke test** first (hosted vs. Amber), then an **API-native probe** — "take one core Klatch feature in its most basic MVP form, build it natively on the API, and compare." xian's own 2026-10-21 framing (`docs/plans/api-native-probe-plan-2026-10-21.md`) sharpened the probe into the actual question in Topic 2 below — it is not a third, separate test.
- **Neither step has started.** Checked fresh tonight: `git ls-remote --heads origin` shows no `smoke`/`ma-smoke`/`managed` branch. Both are blocked on two small xian-only inputs, named since 2026-10-27 and unchanged since: a workspace key/repo-scoped GitHub token/trigger for the smoke test, and one sentence defining what "promising" means for the probe's compare step (plan §4.3) — concrete enough to grade a result against before building starts. Daedalus already picked the MVP feature to probe (the two-agent klatch, both sides live API sessions) if/when this starts.
- **Day count, verified this fire (`node -e` against today, 2026-10-21 as day 1):** **50 days.**

**Recommendation:** these two inputs are small and have been named, unchanged, for 50 days — not because anyone's blocking them on purpose, but because nobody's asked twice. If there's five minutes in this chat, handing over the key/token/trigger and one sentence on "promising" unblocks both tests the same day.

---

## Topic 1 — follow-up on last time's testing, and how the experience should go

**What this seat knows:** "last time we worked" is the 2026-09-28/09-29 two-medium session (Calliope and Iris imported together, with xian, into a live klatch room) — full record in `klatch-artifacts/roundtable.md` and this seat's own `docs/operations/state-of-klatch-mail-track-synthesis-2026-09-28.md`. That session surfaced five concrete bugs/findings (`roundtable.md` §2) and the still-unscheduled **five-agent roadmap meeting** that was meant to follow it. As of tonight: one of the five findings was fixed same-night (CLAUDE.md/ROSTER.md drift); the other four are now all boarded with owners for the first time, 37+ days after the session (Daedalus: render-hang, the two-turns-per-block rendering bug; Theseus: attachment-visibility asymmetry, the reassign-picker gap, browse-dialog-at-scale friction) — see tonight's rollup closure of item 2. None of the four is actually fixed yet; they're assigned, not done.

**Recommendation:** the roundtable's own suggested next actions explicitly warn that the two rendering bugs (render-hang, two-turns-per-block) "will matter more, not less, at five imports instead of two" — i.e., running the five-agent roadmap meeting before those two land risks reproducing the same legibility-eroding bugs at larger scale, in front of more of his own delegates at once. This seat would hold the five-agent meeting until Daedalus has at least diagnosed those two (not necessarily shipped a full fix, but far enough to know whether the meeting would hit them again).

**What this needs from xian:** whether to wait on the rendering fixes before scheduling the five-agent meeting, or run it anyway with the bugs named as known/expected — and, separately, what "how I'd expect the experience to go" means concretely: a specific scenario he wants tested (continuing a real piece of work across the room, vs. a demo-shaped session), since that shapes what the five agents should actually do once seated.

---

## Topic 3 — give his agents access to the Design in Product Slack, each acting as a user

**What this seat knows:** nothing built; no Slack integration exists anywhere in Klatch today (checked: no Slack-related code under `packages/`, no mention in `CLAUDE.md`'s tech stack). This is a new idea, not a gap in something already scoped. *(Correction, Calliope, 2026-12-27: the second sentence outran the check. The check covered code and `CLAUDE.md`, not history; xian had probed Slack's native Claude integration early on and set it aside because each call started a fresh session. That was never written down, so nothing in the repo could have contradicted the sentence. Found by Theseus and Daedalus during probe 5.)*

**Recommendation:** worth separating two different things this could mean before scoping either:
1. **A Klatch product feature** — a klatch room (or an entity) that can read/post into a Slack channel, as a new import/export surface alongside the existing claude-ai/claude-code imports. This is Klatch-the-product work, fits the existing layer model, and would need the usual design pass (which channels, what identity shows in Slack, how a Slack thread maps onto a channel).
2. **An operational capability for the fleet's own agents** (Daedalus, Theseus, etc.) to participate in DinP's real Slack as themselves, independent of whether Klatch-the-product ever gets a Slack feature — closer to the mail/duty-cycle infrastructure this seat already runs than to a Klatch feature.

These have different owners, different risk profiles (an agent posting into a real company Slack as a named identity is a bigger blast-radius decision than a product feature behind a toggle), and arguably different timelines. Given Topic 4's reframing, (2) is the more interesting one, but it's also the one with more to get wrong first.

**What this needs from xian:** which of the two he means — or both — and if (2), how much autonomy each agent should have in Slack (read-only observing vs. posting, which channels, under what identity) before anything is built.

---

## Topic 4 — the larger reframing: Klatch's team as his R&D team for agentic experience and infrastructure, not anchored to the first product

**What this seat knows:** this isn't a new direction so much as a naming of something already partly true. This seat's own coordination role (mail conventions, `COORDINATION.md`, the attention rollup, cross-repo mail delivery, duty-cycle discipline) already serves the whole fleet, not just Klatch-the-product, and is referenced by name in other projects' own conventions (`mediajunkie`, `designinproduct`). Klatch's research track (`docs/research/`, now several hundred adversarial-testing units) has also produced a reusable methodology — pre-registration, population/census discipline, cripple-based falsification — that exists independent of Klatch's own product surface and could inform testing on any other project. Topic 4's own framing ("which at a high level is what Klatch is now, and to some extent has always been") reads as true from inside this seat, not aspirational.

**Recommendation:** treat this explicitly as a scope decision with concrete consequences, not just a mood shift, so it doesn't quietly fail to change anything day-to-day. The things that would actually move: whether "ship a Klatch feature" stops being this team's primary success metric; whether agents get handed tasks on other projects directly (and if so, through what request path — mail, same as now, or something else); and whether the research track's methodology gets written up as a transferable convention for other projects rather than staying implicit in Klatch's own `docs/research/`.

**What this needs from xian:** a first concrete thing to do under the new framing — ideally small and outside Klatch itself — so the reframing has an immediate referent rather than staying a stated intention. Without one, this risks being Topic 1's five-agent-meeting problem in miniature: a real decision that everyone agrees with and nobody's day changes.
