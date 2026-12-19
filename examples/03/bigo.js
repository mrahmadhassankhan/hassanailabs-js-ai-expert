const ids = Array.from({ length: 100_000 }, (_, i) => i);
const idSet = new Set(ids);
const lookups = 10_000;

let t = performance.now();
for (let i = 0; i < lookups; i++) ids.includes(99_999 - i);   // O(n): looks at many items
console.log(`array includes: ${(performance.now() - t).toFixed(1)} ms`);

t = performance.now();
for (let i = 0; i < lookups; i++) idSet.has(99_999 - i);      // O(1): one jump
console.log(`Set has:        ${(performance.now() - t).toFixed(1)} ms`);
