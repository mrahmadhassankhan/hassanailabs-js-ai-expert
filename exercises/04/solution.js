// Exercise 4: iterators and generators. Run: node check.js solution.js
import { setTimeout as sleep } from "node:timers/promises";

// 1. chunk([1, 2, 3, 4, 5], 2) is a generator that yields [1, 2], then [3, 4], then [5].
export function* chunk(list, size) {
  for (let i = 0; i < list.length; i += size) {
    yield list.slice(i, i + size);
  }
}

// 2. streamWords("a b c", 10) is an ASYNC generator: it waits ms milliseconds, then yields the next word.
export async function* streamWords(text, ms) {
  for (const word of text.split(" ")) {
    await sleep(ms);
    yield word;
  }
}

// 3. firstN(iterable, n) returns an array with the first n values. It must work with a generator
//    that never ends.
export function firstN(iterable, n) {
  return Iterator.from(iterable).take(n).toArray();
}
