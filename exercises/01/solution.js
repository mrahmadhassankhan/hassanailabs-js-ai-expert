// Exercise 1: the event loop. Run: node check.js solution.js
import { setImmediate as nextTurn } from "node:timers/promises";

// 1. Fill in the order these lines print, as an array of the letters.
//    setTimeout(() => log("A"), 0);
//    Promise.resolve().then(() => log("B"));
//    log("C");
//    queueMicrotask(() => log("D"));
export const predicted = ["C", "B", "D", "A"];

// 2. soon(fn) must run fn as a microtask: after the current code, before any timer.
export function soon(fn) {
  queueMicrotask(fn);
}

// 3. sumInChunks(numbers, size) adds the numbers, but every `size` numbers it waits one turn
//    of the event loop, so timers can still run. It returns a promise of the total.
export async function sumInChunks(numbers, size) {
  let total = 0;
  for (let i = 0; i < numbers.length; i++) {
    total += numbers[i];
    if ((i + 1) % size === 0) await nextTurn();
  }
  return total;
}
