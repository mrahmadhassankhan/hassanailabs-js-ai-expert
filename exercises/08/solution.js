// Exercise 8: streams. Run: node check.js solution.js
import { Transform } from "node:stream";
import { pipeline } from "node:stream/promises";
import { createReadStream, createWriteStream } from "node:fs";
import { createInterface } from "node:readline";
import { createGzip } from "node:zlib";

// 1. upper() returns a Transform stream that turns every text chunk into upper case.
export function upper() {
  return new Transform({
    transform(chunk, encoding, callback) {
      callback(null, chunk.toString().toUpperCase());
    },
  });
}

// 2. countLines(path) counts the lines of a file without reading it all into memory.
export async function countLines(path) {
  let count = 0;
  const lines = createInterface({ input: createReadStream(path), crlfDelay: Infinity });
  for await (const line of lines) count++;
  return count;
}

// 3. gzipFile(src, dest) writes a gzip version of src to dest.
export async function gzipFile(src, dest) {
  await pipeline(createReadStream(src), createGzip(), createWriteStream(dest));
}

// 4. toText(stream) reads a web ReadableStream of bytes and returns all of it as one string.
export async function toText(stream) {
  let text = "";
  for await (const chunk of stream.pipeThrough(new TextDecoderStream())) text += chunk;
  return text;
}
