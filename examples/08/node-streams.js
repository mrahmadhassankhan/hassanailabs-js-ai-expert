import { Readable, Writable, Transform } from "node:stream";
import { pipeline } from "node:stream/promises";

const source = Readable.from(["hello ", "from ", "a ", "stream\n"]); // any iterable becomes a stream

const shout = new Transform({
  transform(chunk, encoding, callback) {
    callback(null, chunk.toString().toUpperCase()); // pass the changed chunk on
  },
});

const screen = new Writable({
  write(chunk, encoding, callback) {
    process.stdout.write(`[${chunk}]`);
    callback(); // ready for the next chunk
  },
});

await pipeline(source, shout, screen); // connects them, handles errors, waits for the end
console.log("\ndone");
