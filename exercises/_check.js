// Shared helper for every check.js. You do not need to read this file to do the exercises.
// "node check.js" checks starter.js. "node check.js solution.js" checks the solution.
import { run } from "node:test";
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

function targetOf(checkUrl) {
  const dir = path.dirname(fileURLToPath(checkUrl));
  return path.resolve(dir, process.env.CHECK_TARGET || process.argv[2] || "starter.js");
}

// For exercises that export functions: returns the file's exports.
export async function load(checkUrl) {
  const target = targetOf(checkUrl);
  if (process.env.NODE_TEST_CONTEXT) return import(pathToFileURL(target).href);
  await report(checkUrl, target);
}

// For exercises that print: runs the file with node and returns what it printed.
export async function output(checkUrl, args = [], input) {
  const target = targetOf(checkUrl);
  if (!process.env.NODE_TEST_CONTEXT) return report(checkUrl, target);
  const r = spawnSync(process.execPath, [target, ...args], { encoding: "utf8", input, timeout: 20000 });
  return { out: r.stdout, err: r.stderr, code: r.status };
}

async function report(checkUrl, target) {
  const name = path.basename(target);
  if (!existsSync(target)) {
    console.log(`FAIL  cannot find ${name}. Check the file name and the folder you are in.`);
    process.exit(1);
  }
  console.log(`Checking ${name} ...`);
  process.env.CHECK_TARGET = target;
  let pass = 0, fail = 0, err = "";
  for await (const ev of run({ files: [fileURLToPath(checkUrl)] })) {
    const d = ev.data;
    if (ev.type === "test:stderr") err += d.message;
    if (d?.nesting !== 0) continue;
    const isFile = String(d.name).endsWith(".js");
    if (ev.type === "test:pass" && !isFile) { pass++; console.log(`PASS  ${d.name}`); }
    if (ev.type === "test:fail" && !isFile) { fail++; console.log(`FAIL  ${d.name}\n      ${why(d.details.error)}`); }
    if (ev.type === "test:fail" && isFile && pass + fail === 0) { fail++; console.log(`FAIL  ${name} could not run:\n${crash(err)}`); }
  }
  console.log(fail ? `\n${fail} of ${pass + fail} checks failed. Read hints.md if you are stuck.`
                   : `\nAll ${pass} checks passed. Well done!`);
  process.exit(fail ? 1 : 0);
}

function why(error) {
  const e = error?.cause ?? error;
  if (e?.code === "ERR_ASSERTION" && e.generatedMessage === false) return String(e.message).split("\n")[0];
  if (e?.code === "ERR_ASSERTION" && "expected" in e && e.operator !== "fail" && e.operator !== "ok")
    return `expected ${show(e.expected)}, but got ${show(e.actual)}`;
  if (e?.code === "ERR_ASSERTION") return String(e.message).split("\n")[0];
  return `${e?.name ?? "Error"}: ${String(e?.message ?? e).split("\n")[0]}`;
}

function show(v) {
  if (typeof v === "string") return JSON.stringify(v);
  if (v && typeof v === "object") return JSON.stringify(v);
  return String(v);
}

// The first lines of the real error: where it happened and what it says.
function crash(text) {
  const lines = text.split("\n").filter((l) => l.trim() && !l.includes("node:internal") && !l.startsWith("Node.js v"));
  return lines.slice(0, 5).map((l) => "      " + l).join("\n");
}
