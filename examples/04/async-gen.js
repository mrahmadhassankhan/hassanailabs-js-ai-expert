import { setTimeout as sleep } from "node:timers/promises";

async function* tokens(text) {
  for (const word of text.split(" ")) {
    await sleep(100); // like a model sending one word at a time
    yield word;
  }
}

for await (const word of tokens("Hello from a streamed answer")) {
  process.stdout.write(word + " ");
}
console.log();
console.log(await Array.fromAsync(tokens("all at once")));
