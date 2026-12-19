import { createWriteStream } from "node:fs";
import { mkdirSync } from "node:fs";
import { once } from "node:events";

mkdirSync("data", { recursive: true });
const out = createWriteStream("data/chat.log");
for (let i = 1; i <= 200_000; i++) {
  const level = i % 1000 === 0 ? "ERROR" : "INFO";
  if (!out.write(`${level} request ${i} answered in ${i % 900} ms\n`)) await once(out, "drain");
}
out.end();
await once(out, "finish");
console.log("wrote data/chat.log,", out.bytesWritten, "bytes");
