// Exercise 1: the event loop. Run: node check.js

// 1. Fill in the order these lines print, as an array of the letters.
//    setTimeout(() => log("A"), 0);
//    Promise.resolve().then(() => log("B"));
//    log("C");
//    queueMicrotask(() => log("D"));
export const predicted = ["A", "B", "C", "D"]; // TODO: put the letters in the real order

// 2. soon(fn) must run fn as a microtask: after the current code, before any timer.
export function soon(fn) {
  setTimeout(fn, 0); // TODO: this waits for a task. Use a microtask instead.
}

// 3. sumInChunks(numbers, size) adds the numbers, but every `size` numbers it waits one turn
//    of the event loop, so timers can still run. It returns a promise of the total.
export async function sumInChunks(numbers, size) {
  let total = 0;
  for (let i = 0; i < numbers.length; i++) {
    total += numbers[i];
    // TODO: every `size` numbers, await one turn of the event loop
  }
  return total;
}
