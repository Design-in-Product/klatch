// sliced from docs/research/unit-586round455restore-2026-12-07/addendum-parameter-bindings.mjs @ blob 39d88536c62f9f64d892c2a1b474aa38fea46dbf
const oneLine = (s) => String(s).replace(/\s+/g, ' ').trim();

const splitNames = (inner) => inner.split(',').map((s) => s.trim()).filter((s) => s.length > 0)
  .map((t) => {
    const colon = /^(\S+)\s*:\s*([A-Za-z_$][\w$]*)$/.exec(t);
    if (colon !== null) return colon[2];
    const as = /^(\S+)\s+as\s+([A-Za-z_$][\w$]*)$/.exec(t);
    if (as !== null) return as[2];
    return (/^([A-Za-z_$][\w$]*)/.exec(t) ?? [null, null])[1];
  })
  .filter((s) => s !== null);


const FS_CANDIDATES = [
  'rmSync', 'unlinkSync', 'rmdirSync', 'writeFileSync', 'readFileSync', 'appendFileSync',
  'mkdirSync', 'existsSync', 'renameSync', 'copyFileSync', 'cpSync', 'statSync', 'lstatSync',
  'readdirSync', 'chmodSync', 'openSync', 'closeSync', 'mkdtempSync', 'realpathSync',
  'symlinkSync', 'truncateSync', 'utimesSync', 'readlinkSync', 'accessSync',
];

const CALL_RE = (name) => new RegExp(`(?<![.\\w$])${name}\\s*\\(`);

const isComment = (line) => /^\s*(\/\/|\*|\/\*)/.test(line);


const blankLiterals = (line) => {
  const out = [...line];
  let q = null;
  let esc = false;
  for (let i = 0; i < out.length; i += 1) {
    const c = out[i];
    if (q === null) {
      if (c === "'" || c === '"' || c === '`') q = c;
      continue;
    }
    if (esc) { out[i] = ' '; esc = false; continue; }
    if (c === '\\') { out[i] = ' '; esc = true; continue; }
    if (c === q) { q = null; continue; }
    out[i] = ' ';
  }
  return out.join('');
};
const paramBoundNames = (text) => {
  const out = new Set();
  const arrow = /\(\s*\{([^}]*)\}\s*\)\s*=>/g;
  for (let m = arrow.exec(text); m !== null; m = arrow.exec(text)) {
    for (const n of splitNames(m[1])) out.add(n);
  }
  const fn = /function\s*[A-Za-z_$][\w$]*\s*\(\s*\{([^}]*)\}\s*\)/g;
  for (let m = fn.exec(text); m !== null; m = fn.exec(text)) {
    for (const n of splitNames(m[1])) out.add(n);
  }
  const dyn = /(?:const|let|var)\s*\{([^}]*)\}\s*=\s*(?:await\s+)?import\s*\(/g;
  for (let m = dyn.exec(text); m !== null; m = dyn.exec(text)) {
    for (const n of splitNames(m[1])) out.add(n);
  }
  return out;
};
const importedNames = (text) => {
  const out = new Map();
  const braced = /import\s*(?:type\s+)?\{([^}]*)\}\s*from\s*['"]([^'"]+)['"]/g;
  for (let m = braced.exec(text); m !== null; m = braced.exec(text)) {
    for (const n of splitNames(m[1])) out.set(n, m[2]);
  }
  const dflt = /import\s+(?!\*|\{|type\b)([A-Za-z_$][\w$]*)\s*(?:,\s*\{[^}]*\})?\s*from\s*['"]([^'"]+)['"]/g;
  for (let m = dflt.exec(text); m !== null; m = dflt.exec(text)) out.set(m[1], m[2]);
  const star = /import\s*\*\s*as\s+([A-Za-z_$][\w$]*)\s*from\s*['"]([^'"]+)['"]/g;
  for (let m = star.exec(text); m !== null; m = star.exec(text)) out.set(m[1], m[2]);
  const req = /(?:const|let|var)\s*\{([^}]*)\}\s*=\s*require\s*\(/g;
  for (let m = req.exec(text); m !== null; m = req.exec(text)) {
    for (const n of splitNames(m[1])) out.set(n, 'require');
  }
  return out;
};
const declaredNames = (text) => {
  const out = new Set();
  const re = /(?:^|[\s;{}()])(?:const|let|var|function|class)\s+([A-Za-z_$][\w$]*)/g;
  for (let m = re.exec(text); m !== null; m = re.exec(text)) out.add(m[1]);
  return out;
};
const unboundCalls = (text, { params }) => {
  const imports = importedNames(text);
  const decls = declaredNames(text);
  const pars = params ? paramBoundNames(text) : new Set();
  const lines = text.split('\n')
    .map((l, i) => ({ n: i + 1, raw: l, l: blankLiterals(l) }))
    .filter((x) => !isComment(x.raw));
  const hits = [];
  for (const name of FS_CANDIDATES) {
    if (imports.has(name) || decls.has(name) || pars.has(name)) continue;
    const re = CALL_RE(name);
    for (const x of lines) if (re.test(x.l)) hits.push({ name, n: x.n, text: oneLine(x.raw).slice(0, 160) });
  }
  return hits;
};
export { blankLiterals, paramBoundNames, importedNames, declaredNames, unboundCalls, splitNames, isComment, FS_CANDIDATES, CALL_RE };
