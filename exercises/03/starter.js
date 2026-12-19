// Exercise 3: measure, then make it fast. Run: node check.js

// 1. timeIt(fn) runs fn once and returns { result, ms }: what fn returned, and how long it took.
export function timeIt(fn) {
  const result = fn();
  const ms = 0; // TODO: measure with performance.now() before and after fn()
  return { result, ms };
}

// 2. hasDuplicates(list) is true when any value appears twice. It must stay fast for 40,000 items.
export function hasDuplicates(list) {
  // TODO: this compares every pair: O(n squared). Use a Set to make it O(n).
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      if (list[i] === list[j]) return true;
    }
  }
  return false;
}

// 3. memoize(fn) returns a new function that remembers fn's answer for each argument,
//    so fn runs only once per argument.
export function memoize(fn) {
  // TODO: keep answers in a Map, keyed by the argument
  return (arg) => fn(arg);
}
