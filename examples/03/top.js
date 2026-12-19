// Prints the functions that used the most time in a .cpuprofile file.
import { readFileSync, readdirSync } from "node:fs";

const file = readdirSync(".").find((f) => f.endsWith(".cpuprofile"));
const profile = JSON.parse(readFileSync(file, "utf8"));
const hits = new Map();
for (const node of profile.nodes) {
  const name = node.callFrame.functionName || "(anonymous)";
  hits.set(name, (hits.get(name) ?? 0) + node.hitCount);
}
const total = [...hits.values()].reduce((a, b) => a + b, 0);
const top = [...hits].sort((a, b) => b[1] - a[1]).slice(0, 4);
for (const [name, n] of top) console.log(`${((n / total) * 100).toFixed(0).padStart(3)}%  ${name}`);
