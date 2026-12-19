import { execFile, spawn } from "node:child_process";
import { promisify } from "node:util";
import { once } from "node:events";

const run = promisify(execFile);
const { stdout } = await run("node", ["--version"]); // no shell: each argument is passed as it is
console.log("node version:", stdout.trim());

const child = spawn("node", ["-e", "console.log('streamed'); console.log('output')"]);
for await (const chunk of child.stdout) process.stdout.write("child says: " + chunk);
const [code] = await once(child, "close");
console.log("exit code:", code);
