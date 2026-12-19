import { createReadStream, createWriteStream, statSync } from "node:fs";
import { createGzip } from "node:zlib";
import { pipeline } from "node:stream/promises";

await pipeline(
  createReadStream("data/chat.log"),
  createGzip(),
  createWriteStream("data/chat.log.gz"),
);
console.log("before:", statSync("data/chat.log").size, "bytes");
console.log("after: ", statSync("data/chat.log.gz").size, "bytes");
