import { EventEmitter, once, on } from "node:events";

class Stream extends EventEmitter {
  start(words) {
    words.forEach((word, i) => setTimeout(() => this.emit("token", word), i * 10));
    setTimeout(() => this.emit("done", { tokens: words.length }), words.length * 10);
  }
}

const stream = new Stream();
stream.on("token", (word) => console.log("token:", word)); // an observer: called every time
stream.start(["Hello", "from", "events"]);

const [summary] = await once(stream, "done"); // a promise for the next "done"
console.log("done:", summary);

const again = new Stream();
again.start(["one", "two"]);
for await (const [word] of on(again, "token", { close: ["done"] })) console.log("loop:", word);
console.log("the loop ended at the done event");
