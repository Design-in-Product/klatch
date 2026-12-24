import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..", "..", "..");
const SCRIPTS = join(ROOT, "scripts");
const legs = [];
const red = [];
const refused = [];
function leg(id, ok, detail) {
  legs.push(id);
  if (ok === null) refused.push(id);
  else if (!ok) red.push(id);
  console.log(`${ok === null ? "REF" : ok ? "ok " : "RED"} ${id.padEnd(9)} ${detail}`);
}
const preds = [];
const refuted = [];
const prefused = [];
function pred(id, held, detail) {
  preds.push(id);
  if (held === null) prefused.push(id);
  else if (!held) refuted.push(id);
  console.log(`${held === null ? "OPEN   " : held ? "LANDED " : "REFUTED"} ${id.padEnd(4)} ${detail}`);
}
const subject = await import(join(SCRIPTS, "promote-probes.mts"));
const { hazards, EXEMPTIBLE } = subject;
const { stripSource } = await import(join(SCRIPTS, "lib", "strip-source.mjs"));
const { SWEPT, DEFERRED } = await import(join(SCRIPTS, "sweep-probes.mjs"));
leg(
  "A0",
  typeof hazards === "function" && EXEMPTIBLE instanceof Set,
  `subject imported without driving it: hazards=${typeof hazards} EXEMPTIBLE=${[...EXEMPTIBLE ?? []].join("+")}`
);
const read = (f) => readFileSync(join(SCRIPTS, f), "utf8");
const population = () => readdirSync(SCRIPTS).filter((f) => /^probe-/.test(f)).sort();
const files = population();
leg("A1a", files.length === 155, `population: ${files.length} probe files (promote-probes' own predicate)`);
const tsx = (args) => {
  try {
    return {
      out: execFileSync("npx", ["tsx", join(SCRIPTS, "promote-probes.mts"), ...args], {
        encoding: "utf8",
        cwd: ROOT,
        maxBuffer: 64 * 1024 * 1024
      }),
      code: 0
    };
  } catch (e) {
    const err = e;
    if (err.status === 2 && typeof err.stdout === "string") return { out: err.stdout, code: 2 };
    throw e;
  }
};
const listAll = tsx(["--list"]).out;
const bucket = (out, k) => {
  const m = new RegExp(`not driven \\(${k}\\): (\\d+)`).exec(out);
  return m ? Number(m[1]) : null;
};
const modelBucket = bucket(listAll, "model");
const netBucket = bucket(listAll, "net");
leg("A1b", modelBucket !== null, `--list printed a model bucket: ${modelBucket}`);
pred("A1", modelBucket === 12, `not driven (model) = ${modelBucket}; Argus reported 12 (= my own count)`);
leg("A1c", netBucket !== null, `--list printed a net bucket: ${netBucket}`);
const SPAWNCALL = /\b(spawn|spawnSync|execFile|execFileSync|exec|fork)\s*\(/;
const INDEX_TS = /src\/index\.ts/;
const rawHits = [];
const spawners = [];
for (const f of files) {
  const src = read(f);
  if (INDEX_TS.test(src)) rawHits.push(f);
  const stripped = stripSource(src, false);
  if (!INDEX_TS.test(stripped)) continue;
  const lines = stripped.split("\n");
  let site = -1;
  for (let i = 0; i < lines.length; i++) {
    if (!SPAWNCALL.test(lines[i])) continue;
    if (lines.slice(i, i + 4).some((l) => INDEX_TS.test(l))) {
      site = i + 1;
      break;
    }
  }
  if (site > 0) spawners.push(f);
}
leg("A2a", rawHits.length >= spawners.length, `plain grep on the string: ${rawHits.length} files; real spawn sites: ${spawners.length}`);
pred("A2", spawners.length === 29, `spawn-call population over src/index.ts = ${spawners.length}; Argus reported 29`);
console.log(`     grep-only (named but not spawned): ${rawHits.filter((f) => !spawners.includes(f)).join(", ") || "(none)"}`);
const ARGUS_LITERAL = "spawn('npx', ['tsx', 'src/index.ts']";
const argusKeyed = files.filter((f) => read(f).includes(ARGUS_LITERAL));
const mineOnly = spawners.filter((f) => !argusKeyed.includes(f));
const argusOnly = argusKeyed.filter((f) => !spawners.includes(f));
leg(
  "A2b",
  argusOnly.length === 0,
  `Argus's literal key matches ${argusKeyed.length} files; mine ${spawners.length}. |mine \\ Argus| = ${mineOnly.length}, |Argus \\ mine| = ${argusOnly.length}`
);
for (const f of mineOnly) {
  const line = stripSource(read(f), false).split("\n").find((l) => INDEX_TS.test(l) || SPAWNCALL.test(l));
  console.log(`     \xB7 in mine, not Argus's: ${f}`);
  console.log(`         ${(line ?? "").trim().slice(0, 150)}`);
}
for (const f of argusOnly) console.log(`     \xB7 in Argus's, not mine: ${f}`);
const sweptSet = new Set(SWEPT.map((s) => s.file));
const netRefused = [];
const notBucketed = [];
const sweptSpawners = [];
const drivable = [];
for (const f of spawners) {
  if (sweptSet.has(f)) sweptSpawners.push(f);
  const { out, code } = tsx(["--list", "--only", f]);
  if (code === 0) drivable.push(f);
  if (new RegExp(`not driven \\(net\\):[\\s\\S]*?\xB7 ${f.replace(/\./g, "\\.")} \u2014`).test(out)) netRefused.push(f);
  else notBucketed.push(f);
}
leg(
  "A3a",
  drivable.length === 0,
  `spawners the tool reports as DRIVABLE under --only (exit 0): ${drivable.length}` + (drivable.length ? ` \u2014 ${drivable.join(", ")}` : "")
);
pred(
  "A3",
  netRefused.length === spawners.length && spawners.length > 0,
  `net-refused by name under --only: ${netRefused.length} of ${spawners.length}` + (notBucketed.length ? ` \u2014 NOT in the net bucket: ${notBucketed.join(", ")}` : "")
);
leg(
  "A3b",
  true,
  `spawners that are SWEPT (never reach a bucket; driven by the sweep, not by promote-probes): ${sweptSpawners.length}${sweptSpawners.length ? ` \u2014 ${sweptSpawners.join(", ")}` : ""}`
);
leg(
  "A3c",
  spawners.every((f) => sweptSet.has(f) || DEFERRED.includes(f)),
  `every spawner is in exactly one of SWEPT/DEFERRED (census partition holds over my population)`
);
pred(
  "A4",
  !EXEMPTIBLE.has("net") && !EXEMPTIBLE.has("model"),
  `EXEMPTIBLE = {${[...EXEMPTIBLE].sort().join(", ")}} \u2014 net exemptible: ${EXEMPTIBLE.has("net")}, model exemptible: ${EXEMPTIBLE.has("model")}`
);
const porcelain = execFileSync("git", ["-C", ROOT, "status", "--porcelain", "packages", "scripts"], {
  encoding: "utf8"
});
leg("A5", porcelain.trim() === "", `git status --porcelain packages scripts: ${JSON.stringify(porcelain)}`);
const { renderVerdict } = await import(join(ROOT, "docs", "research", "lib", "verdict.mjs"));
console.log(
  "\n" + renderVerdict({
    legs: legs.map((id) => ({ id, ok: red.includes(id) ? false : refused.includes(id) ? null : true })),
    preds: preds.map((id) => ({ id, landed: refuted.includes(id) ? false : prefused.includes(id) ? null : true }))
  })
);
process.exit(red.length ? 1 : 0);
