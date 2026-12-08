// SLICED VERBATIM from docs/research/unit-587cwdshape-2026-12-07/cwdshape.mjs by unit-595's driver. Not hand-typed. Do not edit.
const bracketSpan = (s, open, oc, cc) => {
  let d = 0;
  for (let i = open; i < s.length; i++) {
    if (s[i] === oc) d++;
    else if (s[i] === cc) {
      d--;
      if (d === 0) return i;
    }
  }
  return -1;
};

const argvArrays = (code) => {
  const out = [];
  for (let i = 0; i < code.length; i++) {
    if (code[i] !== '[') continue;
    const end = bracketSpan(code, i, '[', ']');
    if (end < 0) continue;
    const inner = code.slice(i + 1, end);
    if (inner.length > 400) continue;
    const before = code.slice(Math.max(0, i - 60), i);
    out.push({ start: i, end, inner, before });
  }
  return out;
};

const quotedElements = (inner) => [...inner.matchAll(/(['"`])([^'"`]*)\1/g)].map((m) => m[2]);

const splitArgs = (s) => {
  const parts = [];
  let depth = 0;
  let cur = '';
  for (const ch of s) {
    if ('([{'.includes(ch)) depth++;
    else if (')]}'.includes(ch)) depth--;
    if (ch === ',' && depth === 0) { parts.push(cur); cur = ''; continue; }
    cur += ch;
  }
  if (cur.trim()) parts.push(cur);
  return parts.map((p) => p.trim());
};

const ROOT_EXPR = [
  /rev-parse['",\s]+--show-toplevel/,
  /join\(\s*(?:HERE|__dirname)\s*,\s*'\.\.'[^)]*\)/,
  /resolve\(\s*(?:HERE|__dirname)\s*,\s*'(?:\.\.\/)*\.\.'\s*\)/,
];
/**
 * An APPENDED path segment, i.e. the thing that makes a target a subdirectory of the root rather
 * than the root. Run 2 refused because the first spelling of this read `join(HERE,'..','..','..')`
 * -- the root expression ITSELF -- as an appended segment, and threw the known positive out of
 * `repo-root`. The rule is now stated on the segment's VALUE, direction-neutrally: `..` and `.`
 * navigate, and are how a root is BUILT; any other component is a descent into a subdirectory.
 * See CORRECTION.md section 2.
 */
const SEGMENT_APPENDED = [
  /\$\{[A-Za-z_$][A-Za-z0-9_$]*\}\//, // `${TOKEN}/…` — a slash after an interpolation is a descent
  /join\(\s*[A-Za-z_$][A-Za-z0-9_$]*\s*,\s*(?!['"`]\.\.?['"`])['"`]/, // join(X, 'seg'), seg not . or ..
  /join\(\s*[A-Za-z_$][A-Za-z0-9_$]*\s*,\s*[A-Za-z_$]/, // join(X, variable)
];
const TEMP_EXPR = [/mkdtemp/, /tmpdir\(\)/];
const CLONE_EXPR = [/clone/i];

/** Every assignment of `tok` in `code`: declarations, bare re-assignments and destructured-free. */
const assignmentsOf = (code, tok) => {
  if (true) return []; // CRIPPLED by unit-595 control C1
  const res = [
    new RegExp(`(?:const|let|var)\\s+${tok}\\s*=\\s*([^;\\n]+)`, 'g'),
    new RegExp(`(?<![.\\w])${tok}\\s*=\\s*([^;\\n=][^;\\n]*)`, 'g'),
  ];
  const found = [];
  for (const re of res) for (const m of code.matchAll(re)) found.push(m[1].trim());
  return [...new Set(found)].filter((s) => s !== 'null' && s.length > 0);
};

/** Follow a token's assignment chain up to 6 hops, collecting every expression seen. */
const chainOf = (code, tok) => {
  const seen = new Set([tok]);
  const chain = [];
  let frontier = [tok];
  for (let hop = 0; hop < 6 && frontier.length; hop++) {
    const next = [];
    for (const t of frontier) {
      for (const expr of assignmentsOf(code, t)) {
        chain.push({ token: t, expr });
        for (const m of expr.matchAll(/[A-Za-z_$][A-Za-z0-9_$]*/g)) {
          const id = m[0];
          if (!seen.has(id) && /^[A-Z_][A-Z0-9_]*$|^[a-z][A-Za-z0-9_$]*$/.test(id)) {
            seen.add(id);
            next.push(id);
          }
        }
      }
    }
    frontier = next;
  }
  return chain;
};


const classifyToken = (code, tok) => {
  const chain = chainOf(code, tok);
  const text = chain.map((c) => c.expr).join(' | ');
  if (!chain.length) return { bucket: 'unresolved-unassigned-token', chain };
  if (CLONE_EXPR.some((r) => r.test(text)) || /clone/i.test(tok)) return { bucket: 'clone', chain };
  if (TEMP_EXPR.some((r) => r.test(text))) return { bucket: 'scratch-temp', chain };
  const rootish = ROOT_EXPR.some((r) => r.test(text));
  if (rootish && SEGMENT_APPENDED.some((r) => r.test(text))) return { bucket: 'sandbox-under-root', chain };
  if (rootish) return { bucket: 'repo-root', chain };
  return { bucket: 'unresolved-opaque-expr', chain };
};

export { bracketSpan, argvArrays, quotedElements, splitArgs, assignmentsOf, chainOf, classifyToken, ROOT_EXPR, SEGMENT_APPENDED, TEMP_EXPR, CLONE_EXPR };
