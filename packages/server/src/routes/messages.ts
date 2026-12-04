import { Hono } from 'hono';
import { streamSSE } from 'hono/streaming';
import {
  getMessages,
  getMessage,
  getChannel,
  getChannelEntities,
  insertMessage,
  updateMessage,
  deleteMessage,
  deleteAllMessages,
  getLastAssistantMessage,
  getLastRoundAssistantMessages,
  clearChannelCompaction,
  getArtifactsForChannel,
  getMessageArtifacts,
} from '../db/queries.js';
import { streamClaude, streamClaudeRoundtable, activeStreams, abortStream } from '../claude/client.js';
// Imported from its own module, not from `claude/client.js`, and that is load-
// bearing rather than tidy: 25 of the 60 server test files that mock
// `../claude/client.js` mock it flat, with no `importOriginal`, so a new symbol
// taken from that specifier is `undefined` in all 25 and this branch would throw
// there instead of curing anything. See `claude/pending-turns.ts`.
import { isTurnPending } from '../claude/pending-turns.js';
import type { StreamEvent, Entity, Message } from '@klatch/shared';
import { resolveMentions } from '@klatch/shared';
import { getDb } from '../db/index.js';
import { readJsonBody } from './json-body.js';
import { resolveStreamMaxWaitMs } from './stream-wait.js';
// The sentence an interrupted row carries, shared with the boot sweep — the
// other writer of this same state. One `const`, two writers, so the person who
// restarts the server and the person who opens the message cannot be told two
// different stories. See `db/boot-sweep.ts`.
import { INTERRUPTED_EXPLANATION } from '../db/boot-sweep.js';

const app = new Hono();

/**
 * A message that will not change again, so the SSE observer can replay its
 * final state and close instead of waiting for an emitter. `'incomplete'`
 * belongs here: the turn ended, just not cleanly — omitting it would leave an
 * observer polling the full 2-minute deadline for a stream that already ran.
 */
function isFinished(status: Message['status']): boolean {
  return status === 'complete' || status === 'error' || status === 'incomplete';
}

/**
 * `StreamEvent.carriedContext` for a message whose turn is already over, read
 * back off the persisted artifact.
 *
 * The live path gets this field from `streamClaudeCore`, which still holds the
 * value in memory. These replay paths have no emitter to get it from — the
 * stream finished before the observer connected, or never produced one — so
 * they read it from the row the stream wrote. Without this the field would be
 * present on the ordinary path and silently absent whenever the client lost the
 * race, which is the same reload-time hole the field exists to close, just
 * reached by a different route.
 */
function carriedContextField(messageId: string): { carriedContext?: string } {
  const artifact = getMessageArtifacts(messageId).find((a) => a.type === 'carried_context');
  return artifact?.inputSummary ? { carriedContext: artifact.inputSummary } : {};
}

// Get all messages for a channel
// ?include=artifacts to include artifact data per message
app.get('/channels/:channelId/messages', (c) => {
  const channelId = c.req.param('channelId');
  const messages = getMessages(channelId);
  const include = c.req.query('include');

  if (include === 'artifacts') {
    const artifactMap = getArtifactsForChannel(channelId);
    const enriched = messages.map((m) => ({
      ...m,
      artifacts: artifactMap.get(m.id) || [],
    }));
    return c.json(enriched);
  }

  return c.json(messages);
});

// Send a message — creates user msg + N assistant placeholders (one per entity), kicks off N streams
app.post('/channels/:channelId/messages', async (c) => {
  const channelId = c.req.param('channelId');
  const { content } = await readJsonBody<{ content: string }>(c);

  // Input validation
  if (!content?.trim()) {
    return c.json({ error: 'Message content is required' }, 400);
  }

  // Channel existence check
  const channel = getChannel(channelId);
  if (!channel) {
    return c.json({ error: 'Channel not found' }, 404);
  }

  // Get assigned entities
  const entities = getChannelEntities(channelId);
  if (entities.length === 0) {
    return c.json({ error: 'No entities assigned to this channel' }, 400);
  }

  // ── @mention override (spec §5) ──────────────────────────────
  // If the message addresses specific entities by @mention, route only to them —
  // overriding the channel's default mode for this message. Composes with all modes:
  // suppresses the others in panel, short-circuits the sequence in roundtable, and is
  // the primary path in directed. No @mention → fall through to default mode below.
  const mentioned = resolveMentions(content, entities);
  if (mentioned.length > 0) {
    const db = getDb();
    const txn = db.transaction(() => {
      const userMsg = insertMessage(channelId, 'user', content.trim(), 'complete');
      const assistants = mentioned.map((entity) => {
        const msg = insertMessage(channelId, 'assistant', '', 'streaming', entity.model, entity.id);
        return { assistantMessageId: msg.id, entityId: entity.id, model: entity.model };
      });
      return { userMsg, assistants };
    });
    const { userMsg, assistants } = txn();
    // Parallel, panel-like isolation — each addressed entity sees only its own history
    for (const assistant of assistants) {
      const entity = mentioned.find((e) => e.id === assistant.entityId)!;
      streamClaude(channelId, assistant.assistantMessageId, entity, channel.systemPrompt);
    }
    return c.json({ userMessageId: userMsg.id, assistants });
  }

  // ── Mode dispatch (no @mention) ──────────────────────────────
  // Panel: all entities respond in parallel, each seeing only its own history
  // Roundtable: entities respond sequentially, each seeing prior responses (Step 7c)
  // Directed: requires an @mention (handled above) — otherwise prompts for one

  if (channel.mode === 'roundtable') {
    // Roundtable: create placeholders, then stream sequentially
    const db = getDb();
    const txn = db.transaction(() => {
      const userMsg = insertMessage(channelId, 'user', content.trim(), 'complete');
      const assistants = entities.map((entity) => {
        const msg = insertMessage(channelId, 'assistant', '', 'streaming', entity.model, entity.id);
        return { assistantMessageId: msg.id, entityId: entity.id, model: entity.model };
      });
      return { userMsg, assistants };
    });
    const { userMsg, assistants } = txn();

    // Fire sequential roundtable orchestration (don't await — runs in background)
    streamClaudeRoundtable(
      channelId,
      assistants.map((a) => ({
        assistantMessageId: a.assistantMessageId,
        entity: entities.find((e) => e.id === a.entityId)!,
      })),
      channel.systemPrompt
    );

    return c.json({ userMessageId: userMsg.id, assistants });
  }

  if (channel.mode === 'directed') {
    // Directed requires an @mention; a valid one would have been routed by the override
    // above, so reaching here means none matched — tell the user what's available.
    const names = entities.map((e) => `@${e.handle || e.name}`).join(', ');
    return c.json({
      error: `No entity mentioned. Use @EntityName to direct your message. Available: ${names}`,
    }, 400);
  }

  // ── Panel mode (default) ────────────────────────────────────
  // Create user message + N assistant placeholders in a single transaction
  const db = getDb();
  const txn = db.transaction(() => {
    const userMsg = insertMessage(channelId, 'user', content.trim(), 'complete');
    const assistants = entities.map((entity) => {
      const msg = insertMessage(channelId, 'assistant', '', 'streaming', entity.model, entity.id);
      return { assistantMessageId: msg.id, entityId: entity.id, model: entity.model };
    });
    return { userMsg, assistants };
  });
  const { userMsg, assistants } = txn();

  // Fire off N parallel streams (don't await)
  for (const assistant of assistants) {
    const entity = entities.find((e) => e.id === assistant.entityId)!;
    streamClaude(channelId, assistant.assistantMessageId, entity, channel.systemPrompt);
  }

  return c.json({ userMessageId: userMsg.id, assistants });
});

// Clear all messages in a channel
app.delete('/channels/:channelId/messages', (c) => {
  const channelId = c.req.param('channelId');
  const deleted = deleteAllMessages(channelId);
  // Clear compaction state — stale summary with no messages produces incoherent context
  clearChannelCompaction(channelId);
  return c.json({ deleted });
});

// Delete a single message
app.delete('/messages/:id', (c) => {
  const id = c.req.param('id');
  const found = deleteMessage(id);
  if (!found) {
    return c.json({ error: 'Message not found' }, 404);
  }
  return c.json({ deleted: true });
});

// Stop a single streaming message
app.post('/messages/:id/stop', (c) => {
  const id = c.req.param('id');
  const aborted = abortStream(id);
  if (!aborted) {
    return c.json({ error: 'No active stream for this message' }, 404);
  }
  return c.json({ stopped: true });
});

// Stop all active streams in a channel
app.post('/channels/:channelId/stop', (c) => {
  const channelId = c.req.param('channelId');

  // Find every row in this channel that **something might be streaming** —
  // which is not the same question as "which rows say `streaming`".
  //
  // This route used to ask the database and then ask memory to act on the
  // answer: `filter(m => m.status === 'streaming')`, then `abortStream`, which
  // decides from `activeAnthropicStreams`. Those two authorities can disagree,
  // and when they do this route believed the row. Theseus measured the cost on
  // 2026-12-03 (`docs/research/unit-564sharedb-2026-12-03`, his P8): a second
  // server booting on the same `klatch.db` ran the boot sweep over the first
  // one's **live** rows, and the Stop button on the live server then answered
  // `{"stopped":0}` against an in-unit foil's `{"stopped":1}` — same server,
  // same route, same round still running, the one measured exit from a hung
  // round gone. His sentence, and it is the general form: *any writer that
  // moves a row out of `streaming` while the round runs disarms the button,
  // and the sweep is merely the first such writer to exist.*
  //
  // So the selector is a **union**, and both halves are load-bearing:
  //
  // - `isTurnPending` is this process saying it still intends to stream the
  //   row (`claude/pending-turns.ts`) — claimed for the whole round up front by
  //   `streamClaudeRoundtable`, and for its one id by `streamClaude`. It is the
  //   only half that survives another writer rewriting the row.
  // - `status === 'streaming'` is retained and is not dead weight: a row left
  //   `streaming` by a process that is **gone** is unclaimed, and `abortStream`
  //   answering `false` for it is the correct reading rather than a missed one.
  //   It is also what keeps this cure from depending on a claim ever being
  //   registered — 25 of the 60 server test files mock `../claude/client.js`
  //   flat, so in those the registry is never written and this route must still
  //   behave exactly as it did.
  //
  // Residue, named: the union is still **anchored on the channel's rows**, so a
  // claimed id whose row was deleted is invisible here. Curing that needs a
  // channel-keyed live registry, and exporting one from `client.ts` is the
  // flat-mock hazard `pending-turns.ts` was moved out of that file to avoid.
  const messages = getMessages(channelId).filter(
    (m) => m.status === 'streaming' || isTurnPending(m.id));
  let stopped = 0;
  for (const msg of messages) {
    if (abortStream(msg.id)) stopped++;
  }

  return c.json({ stopped });
});

// Regenerate: delete the last round's assistant messages and re-send
app.post('/channels/:channelId/regenerate', async (c) => {
  const channelId = c.req.param('channelId');

  const channel = getChannel(channelId);
  if (!channel) {
    return c.json({ error: 'Channel not found' }, 404);
  }

  const entities = getChannelEntities(channelId);
  if (entities.length === 0) {
    return c.json({ error: 'No entities assigned to this channel' }, 400);
  }

  if (channel.mode === 'roundtable') {
    // Roundtable: delete ALL assistant messages from the last round, redo the whole round
    const lastRound = getLastRoundAssistantMessages(channelId);
    if (lastRound.length === 0) {
      return c.json({ error: 'No assistant messages to regenerate' }, 404);
    }

    const db = getDb();
    const txn = db.transaction(() => {
      for (const msg of lastRound) deleteMessage(msg.id);
      return entities.map((entity) => {
        const msg = insertMessage(channelId, 'assistant', '', 'streaming', entity.model, entity.id);
        return { assistantMessageId: msg.id, entityId: entity.id, model: entity.model };
      });
    });
    const assistants = txn();

    streamClaudeRoundtable(
      channelId,
      assistants.map((a) => ({
        assistantMessageId: a.assistantMessageId,
        entity: entities.find((e) => e.id === a.entityId)!,
      })),
      channel.systemPrompt
    );

    return c.json({
      assistantMessageId: assistants[0].assistantMessageId,
      model: assistants[0].model,
      assistants,
    });
  }

  // Panel and directed modes: regenerate just the last assistant message(s)
  // For directed, there may be multiple assistant messages from the last user turn
  // but we regenerate the same set. For now, single-entity regenerate works for both.
  const lastAssistant = getLastAssistantMessage(channelId);
  if (!lastAssistant) {
    return c.json({ error: 'No assistant message to regenerate' }, 404);
  }

  deleteMessage(lastAssistant.id);

  // If the message had an entity, regenerate with that entity; otherwise use first channel entity
  const entity = lastAssistant.entityId
    ? entities.find((e) => e.id === lastAssistant.entityId) || entities[0]
    : entities[0];

  if (!entity) {
    return c.json({ error: 'Entity not found for regeneration' }, 404);
  }

  const assistantMsg = insertMessage(channelId, 'assistant', '', 'streaming', entity.model, entity.id);
  streamClaude(channelId, assistantMsg.id, entity, channel.systemPrompt);

  return c.json({
    assistantMessageId: assistantMsg.id,
    model: entity.model,
    assistants: [{ assistantMessageId: assistantMsg.id, entityId: entity.id, model: entity.model }],
  });
});

// SSE endpoint to observe a streaming message
app.get('/messages/:id/stream', (c) => {
  const messageId = c.req.param('id');

  return streamSSE(c, async (stream) => {
    // Try to find an active emitter — it may not exist yet (roundtable entities
    // that haven't started) or may have already completed.
    let emitter = activeStreams.get(messageId);

    if (!emitter) {
      // No emitter. Check DB to distinguish "already done" from "not started yet".
      const msg = getMessage(messageId);

      if (!msg || isFinished(msg.status)) {
        // Already finished — send the final content immediately
        const type = msg?.status === 'error' ? 'error' : 'message_complete';
        await stream.writeSSE({
          data: JSON.stringify({
            type,
            messageId,
            content: msg?.content ?? '',
            ...(msg?.stopReason ? { stopReason: msg.stopReason } : {}),
            ...carriedContextField(messageId),
          } satisfies StreamEvent),
        });
        return;
      }

      // Status is 'streaming' but no emitter — the stream hasn't started yet
      // (e.g., roundtable entity waiting for its turn). Poll until it appears.
      const maxWait = resolveStreamMaxWaitMs(); // default 2 minutes
      const pollInterval = 200;
      const deadline = Date.now() + maxWait;

      // **The deadline is not the whole condition, and it never could have
      // been.** `isTurnPending` is true while something in *this* process still
      // intends to start this row's stream — a roundtable awaiting entity
      // *i-1*, or a panel turn still building its history. While that holds, an
      // expired deadline proves nothing, so the wait continues; the bound is the
      // round's own lifetime, guaranteed by the `finally` at both claim sites.
      // Theseus drove what the deadline alone costs (his Q1,
      // `docs/research/unit-561falseorphan-2026-12-03`): a turn that had not
      // started yet began against a row this branch had already marked `error`.
      // Full reasoning in `claude/pending-turns.ts`.
      while (Date.now() < deadline || isTurnPending(messageId)) {
        emitter = activeStreams.get(messageId);
        if (emitter) break;

        // Check if it completed while we were waiting (another race)
        const fresh = getMessage(messageId);
        if (fresh && isFinished(fresh.status)) {
          const type = fresh.status === 'error' ? 'error' : 'message_complete';
          await stream.writeSSE({
            data: JSON.stringify({
              type,
              messageId,
              content: fresh.content ?? '',
              ...(fresh.stopReason ? { stopReason: fresh.stopReason } : {}),
              ...carriedContextField(messageId),
            } satisfies StreamEvent),
          });
          return;
        }

        await new Promise((r) => setTimeout(r, pollInterval));
      }

      if (!emitter) {
        // Timed out waiting, **and nothing in this process claims the row** —
        // the loop above only exits while `isTurnPending` is false. Those two
        // together mean this observer is looking at an **orphan**: a row whose
        // stream died with the process that held its emitter.
        //
        // **The second half of that conjunction was added 2026-12-03, in the
        // same day as the first.** Marking on the deadline alone was a
        // disjunction masquerading as a proof — the comment forty-five lines up
        // has always named the other cause — and Theseus drove the cost within
        // hours (his Q1, `docs/research/unit-561falseorphan-2026-12-03`): a
        // roundtable turn that had not started yet began against a row this
        // branch had already marked `error`, with the client told `error` and
        // closed. Both halves are necessary: the claim alone never fires after a
        // restart, where the registry is empty by construction.
        //
        // **Until 2026-12-03 this branch sent `message_complete`** with
        // `content: final?.content ?? ''` and wrote nothing. Theseus drove what
        // that costs (`docs/research/unit-560orphanrestart-2026-12-02/`): the one
        // code path in this server that *observes* an orphan told the client the
        // message had **completed**, with an empty string, after 120,008 ms — and
        // left the row `streaming`, so the next view waited another two minutes
        // and was lied to again, indefinitely. The DB was never written.
        //
        // **Why `error` and not `incomplete`.** `incomplete` is the better *word*
        // — the turn ended, just not cleanly — and the schema already carries it.
        // It is the wrong status here, and the reason is in the replay path twelve
        // lines above this one: it picks its event type with
        // `status === 'error' ? 'error' : 'message_complete'`, so an `incomplete`
        // row makes the *next* observer receive `message_complete` again. `error`
        // is the only status that makes both the observing path and the replay
        // path tell the truth about the same row. (`incomplete` is also paired
        // with a `stopReason` from a four-member union, none of which is "the
        // process died"; extending that union is a client-copy decision, Iris's
        // `docs/ux/message-incomplete-status-2026-08-11.md`, not a one-line
        // server change.)
        //
        // **Existing content is never overwritten; an empty row gets the
        // explanation as its text.** An orphan's stored content is empty —
        // content lives in the emitter and reaches SQLite only at completion — so
        // in practice this write is what makes the row say why it stopped, on
        // reload as well as live. But an imported row can arrive `streaming`
        // *with* content (`import/klatch-import.ts:399`), and in an app whose
        // premise is that these conversations are records you keep, a backstop
        // must not destroy the thing it is protecting. Hence `||`, not a
        // replacement.
        //
        // **And the event carries the same string the row does — one `const`,
        // used twice, so the two cannot drift apart again.** They had already
        // drifted: the write was conditional and the event was flat
        // (`content: explanation`), which Theseus drove the same morning the
        // cure landed (his P6) as *one row, two observers, two different
        // bodies* — the watcher shown the explanation instead of text that
        // exists, everyone who reloads shown the text. That is precisely the
        // sentence this branch is built on — `error` is the only status under
        // which both paths tell the truth about the same row — failing in the
        // one case the `||` was added for.
        const final = getMessage(messageId);
        if (final && final.status === 'streaming') {
          const body = final.content || INTERRUPTED_EXPLANATION;
          updateMessage(messageId, body, 'error');
          await stream.writeSSE({
            data: JSON.stringify({
              type: 'error',
              messageId,
              content: body,
              ...carriedContextField(messageId),
            } satisfies StreamEvent),
          });
          return;
        }

        // Not an orphan: the row finished inside the last poll gap, or was
        // deleted under us. Replay what the DB has, as this branch always did.
        await stream.writeSSE({
          data: JSON.stringify({
            type: final?.status === 'error' ? 'error' : 'message_complete',
            messageId,
            content: final?.content ?? '',
            ...(final?.stopReason ? { stopReason: final.stopReason } : {}),
            ...carriedContextField(messageId),
          } satisfies StreamEvent),
        });
        return;
      }
    }

    // Forward events from the in-memory emitter to SSE
    await new Promise<void>((resolve) => {
      // Safety: resolve if emitter is removed (stream completed between our check and subscribe)
      const interval = setInterval(() => {
        if (!activeStreams.has(messageId)) {
          clearInterval(interval);
          emitter!.off('data', onData);
          resolve();
        }
      }, 500);

      const onData = async (event: StreamEvent) => {
        try {
          await stream.writeSSE({ data: JSON.stringify(event) });
        } catch {
          // Client disconnected
          clearInterval(interval);
          emitter!.off('data', onData);
          resolve();
          return;
        }
        if (event.type === 'message_complete' || event.type === 'error') {
          clearInterval(interval);
          emitter!.off('data', onData);
          resolve();
        }
      };

      emitter!.on('data', onData);
    });
  });
});

export { app as messageRoutes };
