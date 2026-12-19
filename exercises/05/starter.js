// Exercise 5: Symbol, WeakMap and BigInt. Run: node check.js

// 1. tagged(object) adds a hidden key HIDDEN with the value true, and returns the object.
//    The key must not show up in Object.keys or JSON.stringify.
export const HIDDEN = "hidden"; // TODO: make this a Symbol with the description "hidden"
export function tagged(object) {
  object[HIDDEN] = true;
  return object;
}

// 2. remember(object, note) stores a note about an object; recall(object) reads it back.
//    The notes must not keep the objects alive: use a WeakMap.
const notes = new Map(); // TODO: a Map keeps every key alive for ever
export function remember(object, note) {
  notes.set(object, note);
}
export function recall(object) {
  return notes.get(object);
}

// 3. factorial(25) must be exact: 15511210043330985984000000n. Use BigInt.
export function factorial(n) {
  let result = 1; // TODO: work with BigInt values, and return a BigInt
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}
