// Bonus 2: a least-recently-used (LRU) cache. Run: node --expose-gc bonus-solution.js
function createLRU(max) {
  const items = new Map();
  return {
    get(key) {
      if (!items.has(key)) return undefined;
      const value = items.get(key);
      items.delete(key); // move it to the end: now it is the newest
      items.set(key, value);
      return value;
    },
    set(key, value) {
      items.delete(key);
      items.set(key, value);
      if (items.size > max) items.delete(items.keys().next().value);
    },
    keys: () => [...items.keys()],
  };
}

const cache = createLRU(3);
cache.set("a", 1); cache.set("b", 2); cache.set("c", 3);
cache.get("a");     // a is used, so b is now the oldest
cache.set("d", 4);  // b is forgotten
console.log(cache.keys()); // [ 'c', 'a', 'd' ]

const mb = () => (process.memoryUsage().heapUsed / 1024 / 1024).toFixed(1) + " MB";
const big = createLRU(1000);
global.gc?.();
console.log("before:", mb());
for (let i = 0; i < 100_000; i++) big.set(i, "x".repeat(500));
global.gc?.();
console.log("after 100,000 sets:", mb());
