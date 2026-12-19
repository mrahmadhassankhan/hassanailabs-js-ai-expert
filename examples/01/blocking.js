const start = performance.now();
setTimeout(() => {
  const late = performance.now() - start;
  console.log(`timer asked for 100 ms, ran after ${Math.round(late)} ms`);
}, 100);

// A busy loop: nothing else can run until it finishes.
const until = Date.now() + 600;
while (Date.now() < until) {}
console.log("busy loop done");
