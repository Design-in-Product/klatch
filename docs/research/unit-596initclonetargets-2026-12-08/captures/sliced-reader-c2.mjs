// SLICED VERBATIM from docs/research/unit-587cwdshape-2026-12-07/cwdshape.mjs by unit-596's driver. Not hand-typed. Do not edit.
import { declBodies } from '../../../../scripts/lib/decl-body.mjs';
// unit-596 vocabulary substitution (PREREG §2) — the only non-sliced semantics in this file:
const MUTATING = ['init', 'clone'];
const READ_ONLY_CONFIG_FLAGS = [];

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

const assignmentsOf = (code, tok) => {
  const res = [
    new RegExp(`(?:const|let|var)\\s+${tok}\\s*=\\s*([^;\\n]+)`, 'g'),
    new RegExp(`(?<![.\\w])${tok}\\s*=\\s*([^;\\n=][^;\\n]*)`, 'g'),
  ];
  const found = [];
  for (const re of res) for (const m of code.matchAll(re)) found.push(m[1].trim());
  return [...new Set(found)].filter((s) => s !== 'null' && s.length > 0);
};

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

const conciseBody = (code, parenClose) => {
  const arrow = code.indexOf('=>', parenClose);
  if (arrow < 0 || arrow > parenClose + 40) return null;
  let i = arrow + 2;
  let depth = 0;
  const start = i;
  for (; i < code.length && i < start + 4000; i++) {
    const ch = code[i];
    if ('([{'.includes(ch)) depth++;
    else if (')]}'.includes(ch)) {
      depth--;
      if (depth < 0) break;
    } else if (ch === ';' && depth === 0) break;
  }
  const body = code.slice(start, i);
  return body.trim().length ? body : null;
};

const wrappersIn = (code) => {
  if (true) return { list: [], refusedDecls: [] }; // CRIPPLED by unit-596 control C2
  const out = [];
  const refusedDecls = [];
  for (const d of declBodies(code)) {
    if (d.kind === 'refused') { refusedDecls.push({ name: d.name, reason: d.reason }); continue; }
    const body = d.body !== null ? d.body : conciseBody(code, d.parenClose);
    if (!body) continue;
    if (!/(?:execFileSync|spawnSync|execFile|exec|execSync)\s*\(\s*['"`]git['"`]/.test(body)) continue;
    const params = d.params
      .split(',')
      .map((p) => p.trim())
      .filter(Boolean)
      .map((p) => ({ name: p.split('=')[0].trim(), dflt: p.includes('=') ? p.split('=').slice(1).join('=').trim() : null }));
    let dirIndex = -1;
    let shape = 'wrapper-no-dir-param';
    for (let i = 0; i < params.length; i++) {
      const n = params[i].name;
      if (!n || !/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(n)) continue;
      if (new RegExp(`['"\`]-C['"\`]\\s*,\\s*${n}\\b`).test(body)) { dirIndex = i; shape = 'wrapper-C'; break; }
      if (new RegExp(`cwd:\\s*${n}\\b`).test(body)) { dirIndex = i; shape = 'wrapper-cwd'; break; }
    }
    let fixedDir = null;
    if (dirIndex === -1) {
      const m = body.match(/cwd:\s*([A-Za-z_$][A-Za-z0-9_$]*)/);
      if (m) { fixedDir = m[1]; shape = 'wrapper-fixed-cwd'; }
    }
    out.push({ name: d.name, params, dirIndex, dirDefault: dirIndex >= 0 ? params[dirIndex].dflt : null, fixedDir, shape, declKind: d.kind });
  }
  return { list: out, refusedDecls };
};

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

const IDENT = /^[A-Za-z_$][A-Za-z0-9_$]*$/;

function mutatingTargets(code, wrappers) {
  const sites = [];
  const wrapNames = new Set(wrappers.map((w) => w.name));
  for (const a of argvArrays(code)) {
    const els = quotedElements(a.inner);
    const subs = els.filter((e) => MUTATING.includes(e) && !(e === 'config' && READ_ONLY_CONFIG_FLAGS.some((f) => els.includes(f))));
    if (!subs.length) continue;

    // which call does this argv belong to? the nearest enclosing `name(` before it
    const callM = [...a.before.matchAll(/([A-Za-z_$][A-Za-z0-9_$]*)\s*\(\s*([^()]*)$/g)].pop();
    const callee = callM ? callM[1] : null;
    const argsBefore = callM ? splitArgs(callM[2]) : [];
    const isGitDirect = callee && /^(?:execFileSync|spawnSync|execFile|exec|execSync)$/.test(callee) && /['"`]git['"`]/.test(callM[2]);
    const wrapper = callee && wrapNames.has(callee) ? wrappers.find((w) => w.name === callee) : null;
    if (!isGitDirect && !wrapper && !/\bgit\b/.test(a.before)) continue;

    // S3: git's own -C flag, inside the argv
    const cm = a.inner.match(/['"`]-C['"`]\s*,\s*([^,\]]+)/);
    if (cm) { sites.push({ subs, shape: 'S3-dash-C', target: cm[1].trim() }); continue; }

    // S1: a named cwd option after the argv
    const after = code.slice(a.end + 1, a.end + 220);
    const om = after.match(/^\s*,\s*\{[^}]*cwd:\s*([A-Za-z_$][A-Za-z0-9_$]*)/);
    if (om) { sites.push({ subs, shape: 'S1-named-cwd', target: om[1] }); continue; }

    // S2: a positional directory argument to a file-local wrapper
    if (wrapper && wrapper.dirIndex >= 0) {
      const argvPos = argsBefore.length; // this argv is the next argument
      if (wrapper.dirIndex < argvPos) {
        const t = argsBefore[wrapper.dirIndex];
        sites.push({ subs, shape: 'S2-positional-before', target: t });
        continue;
      }
      const pm = after.match(/^\s*,\s*([^,)]+)\)/);
      if (pm) { sites.push({ subs, shape: 'S2-positional-after', target: pm[1].trim() }); continue; }
      sites.push({ subs, shape: 'S4-wrapper-default', target: wrapper.dirDefault || wrapper.fixedDir || null });
      continue;
    }
    if (wrapper && wrapper.fixedDir) { sites.push({ subs, shape: 'S4-wrapper-fixed', target: wrapper.fixedDir }); continue; }
    if (wrapper) { sites.push({ subs, shape: 'unresolved-wrapper-no-dir', target: null }); continue; }
    sites.push({ subs, shape: 'unresolved-no-shape', target: null });
  }
  return sites;
}

const BUCKET_RANK = { 'repo-root': 5, 'unresolved-unassigned-token': 4, 'unresolved-opaque-expr': 4, 'unresolved-no-target': 4, 'sandbox-under-root': 3, 'scratch-temp': 2, clone: 1 };

export { bracketSpan, argvArrays, quotedElements, splitArgs, assignmentsOf, chainOf, classifyToken, conciseBody, wrappersIn, mutatingTargets, BUCKET_RANK, MUTATING, ROOT_EXPR, SEGMENT_APPENDED, TEMP_EXPR, CLONE_EXPR };
