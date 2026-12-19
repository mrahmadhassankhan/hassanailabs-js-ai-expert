// Exercise 6: Proxy and Reflect. Run: node check.js solution.js

// 1. readOnly(object) returns a proxy you can read but not change.
//    Writing or deleting must throw a TypeError. (In a module, a trap that returns false throws.)
export function readOnly(object) {
  return new Proxy(object, { set: () => false, deleteProperty: () => false });
}

// 2. withDefault(object, fallback) returns a proxy that gives `fallback` for missing keys.
export function withDefault(object, fallback) {
  return new Proxy(object, {
    get: (target, prop, receiver) => (prop in target ? Reflect.get(target, prop, receiver) : fallback),
  });
}

// 3. countCalls(fn) returns a proxy you can call like fn. Its `calls` property says how often it was called.
export function countCalls(fn) {
  let calls = 0;
  return new Proxy(fn, {
    apply(target, thisArg, args) {
      calls++;
      return Reflect.apply(target, thisArg, args);
    },
    get(target, prop, receiver) {
      return prop === "calls" ? calls : Reflect.get(target, prop, receiver);
    },
  });
}
