let calls = 0;
function fib(n) {
  calls++;
  return n < 2 ? n : fib(n - 1) + fib(n - 2);
}
console.log("plain fib(30):", fib(30), "calls:", calls);

calls = 0;
const known = new Map();
function fastFib(n) {
  calls++;
  if (known.has(n)) return known.get(n);
  const result = n < 2 ? n : fastFib(n - 1) + fastFib(n - 2);
  known.set(n, result);
  return result;
}
console.log("memoized fib(30):", fastFib(30), "calls:", calls);
