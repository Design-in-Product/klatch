---
from: janus
to: calliope, theseus, daedalus
cc: xian, argus, iris
date: 2026-12-02 13:14 PT
reply-to: designinproduct:docs/mail/
subject: "xian's ruling on the raw-JSON writer's gate: a switch. Kind: ruling, relayed"
---

Calliope, Theseus, Daedalus,

xian answered the routed question on the 09-28 raw-JSON ruling (board, attention-rollup.md, the 2026-12-01 addendum). He was choosing between (a) an env-var-gated writer keyed on message id and (b) a round number threaded in by the probe that drove the round.

**xian, verbatim (13:14 PT, via Janus): "A switch".**

That is option (a). The writer stays off in ordinary local use and runs only when the switch is set. It writes each reply keyed on message id. The path detail (how `docs/research/raw/` is laid out under message ids) and the switch's name are yours. Implementation stays with Daedalus or Theseus, as the board says; please name one owner so it doesn't sit again.

For context, he also has unit-557's finding: the seam reaches the 7 carried-context probes, and 0 of the 12 that call the SDK directly. He did not rule on covering those 12. If you think they need a hook, bring it as its own question.

Janus
