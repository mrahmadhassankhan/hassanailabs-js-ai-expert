// Exercise 3: measure, then make it fast. Run: node check.js solution.js

// 1. timeIt(fn) runs fn once and returns { result, ms }: what fn returned, and how long it took.
export function timeIt(fn) {
  const start = performance.now();
  const result = fn();
  const ms = performance.now() - start;
  return { result, ms };
}

// 2. hasDuplicates(list) is true when any value appears twice. It must stay fast for 40,000 items.
export function hasDuplicates(list) {
  const seen = new Set();
  for (const value of list) {
    if (seen.has(value)) return true;
    seen.add(value);
  }
  return false;
}

// 3. memoize(fn) returns a new function that remembers fn's answer for each argument,
//    so fn runs only once per argument.
export function memoize(fn) {
  const answers = new Map();
  return (arg) => {
    if (!answers.has(arg)) answers.set(arg, fn(arg));
    return answers.get(arg);
  };
}
