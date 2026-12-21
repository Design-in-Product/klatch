// unit-660 control fixture — read as TEXT by `arm-reachcensus.mjs`, never
// compiled, never imported, never type-checked. It exists so the enclosure test
// has known positives and known negatives that do not depend on the live tree
// happening to contain them.
//
// Seven registered cells, one member each, named in the PRE-REGISTRATION §2
// table. Two of them (KP-OTHERWRAP, KP-AFTERSPAN) are the cells a reader built
// the lazy way gets wrong, and they are why this file exists.

// cell KN-IMPORT — an import line. Must be EXCLUDED from the site count.
import { streamClaude, streamClaudeRoundtable } from '../claude/client.js';
import { launchTurn } from '../claude/launch-turn.js';

export function cells(channelId: string, id: string, entity: unknown, sys: string) {
  // cell KN-COMMENT — must be EXCLUDED: streamClaude(channelId, id, entity, sys)
  //
  // The line above is prose about a call, not a call.

  // cell KP-BARE — expected BARE
  streamClaude(channelId, id, entity, sys);

  // cell KP-WRAPPED — expected WRAPPED
  launchTurn(id, () => streamClaude(channelId, id, entity, sys));

  // cell KP-OTHERWRAP — expected BARE. It *is* an argument to a call, and it is
  // a callback, and it looks exactly like the cured shape. The one thing it is
  // not is inside `launchTurn`, which is the only thing that holds a rejection.
  someOtherHelper(id, () => streamClaude(channelId, id, entity, sys));

  // cell KP-MULTILINE — expected WRAPPED. The span closes three lines after it
  // opens, so a same-line test misses it.
  launchTurn([id], () =>
    streamClaudeRoundtable(
      channelId,
      [{ assistantMessageId: id, entity }],
      sys
    ));

  // cell KP-AFTERSPAN — expected BARE. A `launchTurn(` span is already closed
  // above it in this file, so a reader keyed on "is there a launchTurn earlier"
  // marks this WRAPPED and is wrong.
  streamClaude(channelId, id, entity, sys);
}

declare function someOtherHelper(id: string, run: () => unknown): void;
