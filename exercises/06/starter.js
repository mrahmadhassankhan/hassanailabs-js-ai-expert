// Exercise 6: Proxy and Reflect. Run: node check.js

// 1. readOnly(object) returns a proxy you can read but not change.
//    Writing or deleting must throw a TypeError. (In a module, a trap that returns false throws.)
export function readOnly(object) {
  return object; // TODO: return a Proxy with set and deleteProperty traps that return false
}

// 2. withDefault(object, fallback) returns a proxy that gives `fallback` for missing keys.
export function withDefault(object, fallback) {
  return new Proxy(object, {
    // TODO: a get trap: if the key is in the object, use Reflect.get, otherwise return fallback
  });
}

// 3. countCalls(fn) returns a proxy you can call like fn. Its `calls` property says how often it was called.
export function countCalls(fn) {
  let calls = 0;
  return fn; // TODO: a Proxy with an apply trap (calls++) and a get trap for "calls"
}
