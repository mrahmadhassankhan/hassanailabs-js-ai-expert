const slow = /^(a+)+$/; // a repeat inside a repeat: many ways to try the same text
const fast = /^a+$/; //    matches the same strings, with no nesting
slow.test("a".repeat(16) + "!"); // a warm-up run, so the first timing is fair

for (const n of [22, 24, 26, 28]) {
  const text = "a".repeat(n) + "!";
  const start = performance.now();
  slow.test(text);
  console.log(`slow, ${n} letters: ${Math.round(performance.now() - start)} ms`);
}

const start = performance.now();
fast.test("a".repeat(100_000) + "!");
console.log(`fast, 100000 letters: ${Math.round(performance.now() - start)} ms`);
