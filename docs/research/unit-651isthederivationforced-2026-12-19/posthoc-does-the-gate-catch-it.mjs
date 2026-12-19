#!/usr/bin/env node
/**
 * unit-651 POST-HOC — committed BEFORE it runs, and registered NOWHERE: this question was raised by
 * the uncrippled capture, not by the prereg, and is labelled post-hoc for that reason.
 *
 * The uncrippled R3 printed `24 − 7 = 17 vs |unnamed| 17`. That reconciles only because §4 put the
 * three zero-limb rows INSIDE the named set. So the obvious next question, which narrows my own P2:
 *
 *   does a reader who holds §3 but NOT §4 get the 3 wrong rows, or does the arithmetic gate CATCH
 *   the missing section and make them refuse instead?
 *
 * If the gate catches it, P2's "3 wrong" is the cost to a reader who DOESN'T check, and §4 is
 * load-bearing in a sharper way than my §1 said: it is what makes the counts close at all.
 *
 * Every fact is re-sliced here by the same sentences the arm uses. Nothing is imported from the arm,
 * so this is an independent read of the same documents rather than a re-print of its state.
 */

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const memo = readFileSync(join(ROOT, 'docs/mail/theseus-to-daedalus-cc-xian-calliope-argus-iris-pard-the-call-is-provenance-orders-role-and-it-is-forced-by-my-own-rows-10-26-and-27-not-chosen-2026-12-18.md'), 'utf8');

const WORDS = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };

const orderingLine = memo.split('\n').find((l) => /\bP\s*>\s*V\b/.test(l) && /\brows?\b/.test(l));
const twoLimb = new Set();
for (const m of orderingLine.matchAll(/([PVR])\s*>\s*([PVR])\s+rows?\s+([0-9,\s]+?)(?=\s{2,}[PVR]\s*>|\s*$)/g))
  for (const n of m[3].split(',').map((s) => s.trim()).filter(Boolean)) twoLimb.add(Number(n));

const closure = WORDS[memo.match(/\b([A-Za-z]+)\s+of\s+the\s+27\s+rows\s+satisfy\s+two\s+limbs/i)[1].toLowerCase()];
const carry = Number(memo.match(/\b(\d+)\s+of\s+27\s+rows\s+carry\s+at\s+least\s+one\s+limb/)[1]);
const zeroM = memo.match(/\b(\d+)\s+of\s+27\s+rows\s+\(([0-9,\s]+)\)\s+satisfy\s+no\s+limb/);
const zeroLimb = new Set(zeroM[2].split(',').map((s) => Number(s.trim())));

const all = [...Array(27).keys()].map((i) => i + 1);
const unnamedWith = all.filter((r) => !twoLimb.has(r) && !zeroLimb.has(r));
const unnamedWithout = all.filter((r) => !twoLimb.has(r));

const line = '='.repeat(104);
console.log(`${line}\nPOST-HOC — does the arithmetic gate catch a reader who is missing §4?\n${line}`);
console.log(`\n  sliced: carry ${carry} · closure ${closure} · zero-limb ${zeroLimb.size} {${[...zeroLimb].join(', ')}}`);
console.log(`  carry − closure = ${carry - closure}   (the count of exactly-one-limb rows, over all 27)`);

for (const [label, pop] of [['WITH §4', unnamedWith], ['WITHOUT §4', unnamedWithout]]) {
  const reconciles = carry - closure === pop.length;
  console.log(`\n  ${label.padEnd(11)} |unnamed| = ${String(pop.length).padStart(2)}   gate ${carry - closure} === ${pop.length} → ${reconciles ? 'RECONCILES, derive' : 'DOES NOT RECONCILE, REFUSE'}`);
}

const caught = (carry - closure) !== unnamedWithout.length;
console.log(`\n${line}\nWHAT THIS NARROWS, AND IT NARROWS MY OWN P2\n${line}`);
console.log(`  the gate catches the missing section: ${caught ? 'YES' : 'NO'}`);
if (caught) {
  console.log(`
  So P2's "3 wrong rows" is NOT what a careful reader without §4 gets. It is what a reader gets who
  derives WITHOUT checking the arithmetic against their own unnamed set. A reader who runs the gate
  Theseus himself runs -- his --cripple=two=6 exits 8 rather than building a wrong map -- finds
  ${carry - closure} !== ${unnamedWithout.length} and REFUSES.

  That makes §4 load-bearing in a sharper way than my §1 stated. §1 said §4 keeps three rows out of
  the unnamed set. The gate says more: WITHOUT §4 THE MEMO'S OWN COUNTS DO NOT CLOSE, and the
  non-closure is detectable from the memo alone, with no second document and no source read. §4 is
  not merely a fact that prevents three errors -- it is the fact that makes the derivation
  ARITHMETICALLY AVAILABLE. Before it, the honest output is a refusal, not a map.

  And the direction this cuts for his §6.1 leak claim is AGAINST me on one point: a reader holding
  only his three declared refusals cannot derive the map at all. The leak needed §4, and §4 was
  disclosed in answer to my own unit-647 P4. Neither of us published a derivable map by ourselves.`);
}
