// Bonus 9: a small worker pool. Run: node bonus-solution.js
import { Worker } from "node:worker_threads";

const code = `
  const { parentPort, threadId } = require("node:worker_threads");
  parentPort.on("message", (n) => parentPort.postMessage({ answer: n * n, threadId }));
`;

export class Pool {
  #idle = [];
  #queue = [];
  #all = [];

  constructor(size) {
    for (let i = 0; i < size; i++) {
      const worker = new Worker(code, { eval: true });
      this.#all.push(worker);
      this.#idle.push(worker);
    }
  }

  run(data) {
    return new Promise((resolve, reject) => {
      this.#queue.push({ data, resolve, reject });
      this.#next();
    });
  }

  #next() {
    if (this.#idle.length === 0 || this.#queue.length === 0) return;
    const worker = this.#idle.shift(); // the worker that has waited longest
    const { data, resolve, reject } = this.#queue.shift();
    const done = (handler) => (value) => {
      worker.off("message", onMessage);
      worker.off("error", onError);
      this.#idle.push(worker);
      handler(value);
      this.#next();
    };
    const onMessage = done(resolve);
    const onError = done(reject);
    worker.once("message", onMessage);
    worker.once("error", onError);
    worker.postMessage(data);
  }

  close() {
    return Promise.all(this.#all.map((worker) => worker.terminate()));
  }
}

const pool = new Pool(2);
const answers = await Promise.all([1, 2, 3, 4, 5, 6, 7, 8].map((n) => pool.run(n)));
console.log(answers.map(({ answer, threadId }) => `${answer} (thread ${threadId})`).join(", "));
await pool.close();
