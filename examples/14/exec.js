import { exec, execFile } from "node:child_process";
import { promisify } from "node:util";

const run = promisify(exec);
const runFile = promisify(execFile);
const name = "sara; echo HACKED: any command can run here"; // typed by a user

const a = await run(`echo Hello ${name}`); // a shell reads the whole string
console.log("exec:    ", a.stdout.trim().replace("\n", " | "));

const b = await runFile("echo", ["Hello", name]); // no shell: name stays one argument
console.log("execFile:", b.stdout.trim());
