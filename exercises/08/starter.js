// Exercise 8: streams. Run: node check.js
import { PassThrough } from "node:stream";
import { readFile, copyFile } from "node:fs/promises";

// 1. upper() returns a Transform stream that turns every text chunk into upper case.
export function upper() {
  return new PassThrough(); // TODO: a Transform
}

// 2. countLines(path) counts the lines of a file without reading it all into memory.
export async function countLines(path) {
  const text = await readFile(path, "utf8"); // TODO: createReadStream + readline, line by line
  return text.split("\n").length;
}

// 3. gzipFile(src, dest) writes a gzip version of src to dest.
export async function gzipFile(src, dest) {
  await copyFile(src, dest); // TODO: pipeline(createReadStream, createGzip(), createWriteStream)
}

// 4. toText(stream) reads a web ReadableStream of bytes and returns all of it as one string.
export async function toText(stream) {
  return ""; // TODO: pipeThrough(new TextDecoderStream()) and join the chunks
}
