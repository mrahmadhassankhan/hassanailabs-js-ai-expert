// Checks exercise 8. Run: node check.js   (checks starter.js)
import { test, after } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";
import { Readable } from "node:stream";
import { load } from "../_check.js";

const { upper, countLines, gzipFile, toText } = await load(import.meta.url);
const dir = mkdtempSync(join(tmpdir(), "ex08-"));
after(() => rmSync(dir, { recursive: true, force: true }));

test("upper() turns every chunk into upper case", async () => {
  const chunks = await Readable.from(["hello ", "stream"]).pipe(upper()).toArray();
  assert.equal(chunks.map(String).join(""), "HELLO STREAM");
});
test("countLines() counts 3 lines in a file that ends with a newline", async () => {
  const file = join(dir, "three.txt");
  writeFileSync(file, "one\ntwo\nthree\n");
  assert.equal(await countLines(file), 3);
});
test("gzipFile() writes real gzip data", async () => {
  const src = join(dir, "notes.txt");
  writeFileSync(src, "gzip me ".repeat(1000));
  await gzipFile(src, join(dir, "notes.txt.gz"));
  const packed = readFileSync(join(dir, "notes.txt.gz"));
  assert.ok(packed.length < 1000, `the file is ${packed.length} bytes: it was not compressed`);
  assert.equal(gunzipSync(packed).toString(), "gzip me ".repeat(1000));
});
test("toText() joins a byte stream into one string", async () => {
  const stream = new Response("streamed AI answer").body;
  assert.equal(await toText(stream), "streamed AI answer");
});
