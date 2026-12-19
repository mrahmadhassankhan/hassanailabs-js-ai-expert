// Exercise 13: design patterns. Run: node check.js solution.js
import { once } from "node:events";

// 1. memoize(fn) wraps fn so it runs only once for the same arguments (a decorator).
export function memoize(fn) {
  const cache = new Map();
  return (...args) => {
    const key = JSON.stringify(args);
    if (!cache.has(key)) cache.set(key, fn(...args));
    return cache.get(key);
  };
}

// 2. compose(steps) runs middleware in order. Each step gets (ctx, next),
//    and the next step only runs when next() is called.
export function compose(steps) {
  return async (ctx) => {
    const run = async (i) => {
      if (i < steps.length) await steps[i](ctx, () => run(i + 1));
    };
    await run(0);
  };
}

// 3. toText(reply) turns both reply shapes into a string (an adapter):
//    { candidates: [{ content: { parts: [{ text }] } }] }   or   { choices: [{ message: { content } }] }
export function toText(reply) {
  if (reply.candidates) return reply.candidates[0].content.parts.map((part) => part.text).join("");
  return reply.choices[0].message.content;
}

// 4. nextEvent(emitter, name) returns a promise for the first value of the next `name` event.
export async function nextEvent(emitter, name) {
  const [value] = await once(emitter, name);
  return value;
}
