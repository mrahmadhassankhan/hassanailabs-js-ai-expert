import { createReadStream } from "node:fs";
import { createInterface } from "node:readline";

const lines = createInterface({ input: createReadStream("data/chat.log"), crlfDelay: Infinity });

let total = 0;
let errors = 0;
for await (const line of lines) { // line by line: the whole file is never in memory
  total++;
  if (line.startsWith("ERROR")) errors++;
}
console.log({ total, errors });
console.log("memory used:", Math.round(process.memoryUsage().rss / 1024 / 1024), "MB");
