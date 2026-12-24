import { spawnSync } from "child_process";
import fs from "fs";
import path from "path";
import { SWEPT } from "../../../scripts/sweep-probes.mjs";
const HERE = path.dirname(new URL(import.meta.url).pathname);
const REPO = path.resolve(HERE, "../../..");
const phase = process.argv[2];
if (phase !== "pre" && phase !== "post") {
  console.error("usage: drive-registry.mts pre|post");
  process.exit(2);
}
const POP = path.join(HERE, "population.json");
let population;
if (phase === "pre") {
  population = SWEPT.map((e) => e.file).filter((f) => /SWEPT|DEFERRED/.test(fs.readFileSync(path.join(REPO, "scripts", f), "utf8"))).sort();
  fs.writeFileSync(POP, `${JSON.stringify(population, null, 2)}
`);
} else {
  population = JSON.parse(fs.readFileSync(POP, "utf8"));
}
console.log(`KN-PLANT-${phase}: ${population.length} probes (population ${phase === "pre" ? "frozen now" : "read from population.json"})`);
const rows = [];
const conclusion = (out) => out.trim().split("\n").reverse().map((l) => l.trim()).find(
  (l) => /^(INCONCLUSIVE — |FAILED — |All \d+ regression checks passed|\d+ of \d+ regression check\(s\) FAILED)/.test(l)
) ?? "(none)";
for (const f of population) {
  const runner = f.endsWith(".mts") ? ["npx", ["tsx", path.join("scripts", f)]] : ["node", [path.join("scripts", f)]];
  const t0 = Date.now();
  const r = spawnSync(runner[0], runner[1], {
    cwd: REPO,
    encoding: "utf8",
    timeout: 3e5
  });
  const ms = Date.now() - t0;
  const out = `${r.stdout || ""}${r.stderr || ""}`;
  rows.push({ file: f, code: r.status, conclusion: conclusion(out), ms });
  console.log(`  exit ${String(r.status).padEnd(2)} ${String(ms).padStart(6)} ms  ${f}`);
  console.log(`        ${conclusion(out)}`);
}
fs.writeFileSync(path.join(HERE, `registry-${phase}.json`), `${JSON.stringify(rows, null, 2)}
`);
console.log(`wrote registry-${phase}.json \u2014 ${rows.length} rows, ${rows.filter((r) => r.code !== 0).length} non-zero exit`);
