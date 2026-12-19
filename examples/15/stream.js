import { stream, textOf } from "./gemini.js";

const body = { contents: [{ role: "user", parts: [{ text: "Why stream an answer?" }] }] };

let tokens = 0;
for await (const chunk of stream(body)) {
  process.stdout.write(textOf(chunk) + "|"); // the | marks where each chunk ended
  tokens = chunk.usageMetadata?.totalTokenCount ?? tokens;
}
console.log("\ntokens:", tokens);
