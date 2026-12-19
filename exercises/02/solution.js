// Exercise 2: fix three memory leaks. Run: node check.js solution.js

// 1. createCache(max) gives { get, set, size }. It must never hold more than `max` items:
//    when a new item would make it too big, forget the oldest one.
export function createCache(max) {
  const items = new Map();
  return {
    get: (key) => items.get(key),
    set(key, value) {
      items.set(key, value);
      if (items.size > max) items.delete(items.keys().next().value);
    },
    size: () => items.size,
  };
}

// 2. subscribe(emitter, fn) listens for "message" events and returns a function that stops listening.
export function subscribe(emitter, fn) {
  emitter.on("message", fn);
  return () => {
    emitter.off("message", fn);
  };
}

// 3. startPolling(fn, ms) calls fn every ms milliseconds and returns a function that stops it.
export function startPolling(fn, ms) {
  const id = setInterval(fn, ms);
  return () => clearInterval(id);
}
