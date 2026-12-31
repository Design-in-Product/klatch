/**
 * K-CONV's needle definitions, lifted VERBATIM from `arm-k-conv.mjs` (commit `284b9d29`, graded
 * 19:52:25 PT, 4 HIT / 0 REFUTED).
 *
 * The arm stays FROZEN — this is a copy, not a refactor of it, per this seat's standing practice that
 * a graded instrument is not edited after its run.
 *
 * A copy can drift from the thing that was graded, and nothing about sitting in a module prevents
 * that. The population runner therefore RE-GRADES this module against the arm's own fixtures before
 * it reports any population figure, and aborts if the liveness result differs. A divergence shows up
 * as a failed gate rather than as a silently different key.
 */

export const NEEDLES = [
  {
    id: 'N1',
    what: 'JSON content-block head {"type":"text","text":"',
    re: /\{\s*"type"\s*:\s*"text"\s*,\s*"text"\s*:\s*"/g,
  },
  {
    id: 'N2',
    what: 'thinking block',
    re: /"type"\s*:\s*"thinking"|"thinking"\s*:\s*"/g,
  },
  {
    id: 'N3',
    what: 'summary record (file-scoped co-occurrence, NOT a proximity window)',
    re: /"type"\s*:\s*"summary"/g,
    alsoRequires: /"summary"\s*:\s*"/,
  },
  {
    id: 'N4',
    what: 'inline tags that occur only inside message content',
    re: /<\/?(?:system-reminder|command-name|command-message|command-args|local-command-stdout|user-prompt-submit-hook)>/g,
  },
  {
    id: 'N5',
    what: 'record envelope immediately above content',
    re: /"message"\s*:\s*\{\s*"role"\s*:/g,
  },
  {
    id: 'N6',
    what: 'string-valued toolUseResult',
    re: /"toolUseResult"\s*:\s*"/g,
  },
];

export function countIn(text, needle) {
  if (needle.alsoRequires && !needle.alsoRequires.test(text)) return 0;
  const re = new RegExp(needle.re.source, needle.re.flags);
  return (text.match(re) || []).length;
}
