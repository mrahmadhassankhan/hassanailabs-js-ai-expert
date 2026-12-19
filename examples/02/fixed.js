const mb = (bytes) => `${(bytes / 1024 / 1024).toFixed(0)} MB`;
const MAX = 1000;
const cache = new Map();

function answer(question) {
  if (!cache.has(question)) {
    cache.set(question, "x".repeat(1000) + question);
    if (cache.size > MAX) cache.delete(cache.keys().next().value); // forget the oldest
  }
  return cache.get(question);
}

for (let round = 1; round <= 4; round++) {
  for (let i = 0; i < 100_000; i++) answer(`question ${round}-${i}`);
  global.gc();
  console.log(`round ${round}: ${cache.size} items, heapUsed ${mb(process.memoryUsage().heapUsed)}`);
}
