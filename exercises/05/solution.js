// Exercise 5: Symbol, WeakMap and BigInt. Run: node check.js solution.js

// 1. tagged(object) adds a hidden key HIDDEN with the value true, and returns the object.
//    The key must not show up in Object.keys or JSON.stringify.
export const HIDDEN = Symbol("hidden");
export function tagged(object) {
  object[HIDDEN] = true;
  return object;
}

// 2. remember(object, note) stores a note about an object; recall(object) reads it back.
//    The notes must not keep the objects alive: use a WeakMap.
const notes = new WeakMap();
export function remember(object, note) {
  notes.set(object, note);
}
export function recall(object) {
  return notes.get(object);
}

// 3. factorial(25) must be exact: 15511210043330985984000000n. Use BigInt.
export function factorial(n) {
  let result = 1n;
  for (let i = 2n; i <= BigInt(n); i++) result *= i;
  return result;
}
