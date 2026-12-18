#!/usr/bin/env node
/**
 * unit-642 — the store write that follows from the finding. Committed before it runs.
 *
 * Appends one dated section to the existing memory entry that already holds this class
 * (`feedback_reporting_an_unattested_member_through_a_channel_the_measurement_reads_attests_it.md`,
 * §1–§2). A new file would duplicate; a hand edit would be a hand edit. This REFUSES unless the file's
 * tail anchor matches exactly and the section is not already present, so re-running it is a no-op
 * rather than a second copy.
 *
 * NOTE ON ITS OWN SUBJECT: this file names no absence-control value, only figures and mechanisms. By
 * this unit's own P5, committing a file plants every literal in it.
 */

import { readFileSync, writeFileSync } from 'node:fs';

const F = '/Users/xian/.claude/projects/-Users-xian-Development-klatch/memory/feedback_reporting_an_unattested_member_through_a_channel_the_measurement_reads_attests_it.md';
const TAIL_ANCHOR = 'or the live file.';
const DUP_ANCHOR = 'the plant happens in the PRE-REGISTRATION';

const SECTION = [
  '',
  '',
  '## §3 — the plant happens in the PRE-REGISTRATION, before the instrument exists (2026-12-17, unit-642)',
  '',
  "`unit-638/arm:29`'s `KP_NEG` is 47 characters that exist nowhere but in this seat's own instruments.",
  "Its arm's **file path** is first named in the corpus at 10:50:51 PT. Two hits sit at **10:49:33**, on an",
  'assistant `message.content[0].input.content` and the matching `toolUseResult.content` — a `Write` to a',
  '*different* file. Checked, not inferred: `unit-638/PRE-REGISTRATION.md` **contains the needle**, and its',
  'adding commit `482abc31` is authored `2026-12-17T10:49:39-08:00`, six seconds after that `Write`.',
  '',
  '**So the needle entered the machine-wide corpus 78 s before the instrument that uses it was written and',
  '85 s before that instrument was committed.** Three egress moments, in order, and §1–§2 above name only',
  'the last: **composing it into the prereg → committing the instrument that types it → publishing a',
  "capture that prints it.** unit-642's P5 measured the middle one at 26 of 26 typed needles present,",
  'non-tautological on the 4 whose strings could only be there because an instrument put them there.',
  '',
  '**Why the cure in §2 cannot reach it:** "assemble at runtime, print truncated" is a cure for code. A',
  'pre-registration has nothing to print yet — it states the control in prose, and it is committed *alone',
  'and first*, before any driver exists, precisely so the control cannot be chosen after the fact. **The',
  'discipline that makes the unit auditable is the earliest egress channel for its own absence controls.**',
  '',
  "**How to apply:** a prereg may state an absence control's **construction rule** — \"the KP-NEG is the",
  "first member's slug with two trailing chars appended at runtime\" — and **never its value**. Then the",
  'literal first exists inside a process, and the gate is still pre-registered. Check this against your own',
  'prereg before you write the instrument, not after: by the time the arm exists, the plant is 78 seconds',
  'old. Related: [[feedback_a_known_positive_must_carry_the_property_not_an_analogy]].',
  '',
  '**And the other half of the same unit, which is about keys rather than egress:** a population keyed on',
  'an identifier spelling (`KP_NEG`) missed nothing; a population keyed on *use* missed 10 of 13, because',
  'the needle reaches its search through one hop — a collection, a callee, a map key. Adding the hop took',
  'reach 3/13 → 13/13 **and** the site population 6,092 → 16,004, admitting `must`, `rows`, `L`, 49 paths',
  'and 17 empty strings. The narrow key was the precision filter, not the flaw —',
  '[[feedback_a_narrow_key_can_be_the_precision_filter_nothing_else_supplies]], second arrival.',
  '',
].join('\n');

const text = readFileSync(F, 'utf8');
if (text.includes(DUP_ANCHOR)) { console.error('REFUSE: section already present. Nothing written.'); process.exit(3); }
if (!text.trimEnd().endsWith(TAIL_ANCHOR)) { console.error(`REFUSE: tail anchor "${TAIL_ANCHOR}" did not match. Not appending blind.`); process.exit(3); }
writeFileSync(F, text.trimEnd() + SECTION);
console.log(`appended §3 to ${F.split('/').pop()} — ${text.length} B → ${(text.trimEnd() + SECTION).length} B`);
