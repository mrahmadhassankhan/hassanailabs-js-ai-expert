// Exercise 2: fix three memory leaks. Run: node check.js

// 1. createCache(max) gives { get, set, size }. It must never hold more than `max` items:
//    when a new item would make it too big, forget the oldest one.
export function createCache(max) {
  const items = new Map();
  return {
    get: (key) => items.get(key),
    set(key, value) {
      items.set(key, value);
      // TODO: if there are more than max items, delete the oldest key
    },
    size: () => items.size,
  };
}

// 2. subscribe(emitter, fn) listens for "message" events and returns a function that stops listening.
export function subscribe(emitter, fn) {
  emitter.on("message", fn);
  return () => {
    // TODO: remove the listener again
  };
}

// 3. startPolling(fn, ms) calls fn every ms milliseconds and returns a function that stops it.
export function startPolling(fn, ms) {
  setInterval(fn, ms); // TODO: keep the id, so the stop function can clear it
  return () => {};
}
