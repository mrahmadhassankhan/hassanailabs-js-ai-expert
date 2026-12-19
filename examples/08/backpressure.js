import { Writable } from "node:stream";

const slow = new Writable({
  highWaterMark: 4, // a tiny buffer: 4 bytes
  write(chunk, encoding, callback) {
    setTimeout(callback, 10); // pretend the disk is slow
  },
});

let full = 0;
slow.on("drain", () => console.log("drain: the buffer emptied, write again"));
for (const word of ["one", "two", "three"]) {
  const ok = slow.write(word); // false means: stop and wait for "drain"
  console.log(word, "->", ok);
  if (!ok) full++;
}
console.log("times the buffer was full:", full);
