// Exercise 4: iterators and generators. Run: node check.js

// 1. chunk([1, 2, 3, 4, 5], 2) is a generator that yields [1, 2], then [3, 4], then [5].
export function* chunk(list, size) {
  // TODO: yield list.slice(...) pieces of `size` items
}

// 2. streamWords("a b c", 10) is an ASYNC generator: it waits ms milliseconds, then yields the next word.
export async function streamWords(text, ms) {
  // TODO: make this an async generator (async function*) that yields each word after a wait
  return text.split(" ");
}

// 3. firstN(iterable, n) returns an array with the first n values. It must work with a generator
//    that never ends.
export function firstN(iterable, n) {
  return [...iterable].slice(0, n); // TODO: this tries to read everything first
}
