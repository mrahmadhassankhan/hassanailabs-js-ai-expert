// Runs the check of every exercise and prints one line each.
// npm run check                      checks your starter.js files
// npm run check -- solution.js       checks the solutions instead
import { spawnSync } from "node:child_process";
import { readdirSync, existsSync } from "node:fs";
import path from "node:path";

const here = import.meta.dirname;
const target = process.argv[2] ?? "starter.js";
const folders = readdirSync(here).filter((name) => /^\d\d$/.test(name)).sort();
let done = 0;

for (const folder of folders) {
  const dir = path.join(here, folder);
  if (!existsSync(path.join(dir, "check.js"))) continue;
  const result = spawnSync(process.execPath, ["check.js", target], { cwd: dir, encoding: "utf8", timeout: 60_000 });
  const last = result.stdout.trim().split("\n").at(-1) ?? "";
  const ok = result.status === 0;
  if (ok) done++;
  console.log(`${ok ? "DONE" : "TODO"}  exercise ${folder}  ${last}`);
}
console.log(`\n${done} of ${folders.length} exercises pass with ${target}.`);
process.exitCode = done === folders.length ? 0 : 1;
