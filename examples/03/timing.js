import { performance } from "node:perf_hooks";

const words = Array.from({ length: 100_000 }, (_, i) => `word${i}`);

const t0 = performance.now();
const found = words.includes("word99999");
const t1 = performance.now();
console.log(`includes: ${found} in ${(t1 - t0).toFixed(3)} ms`);

performance.mark("join-start");
const text = words.join(" ");
performance.mark("join-end");
const { duration } = performance.measure("join", "join-start", "join-end");
console.log(`join: ${text.length} characters in ${duration.toFixed(3)} ms`);
