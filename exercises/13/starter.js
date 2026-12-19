// Exercise 13: design patterns. Run: node check.js
import { once } from "node:events";

// 1. memoize(fn) wraps fn so it runs only once for the same arguments (a decorator).
export function memoize(fn) {
  return fn; // TODO
}

// 2. compose(steps) runs middleware in order. Each step gets (ctx, next),
//    and the next step only runs when next() is called.
export function compose(steps) {
  return async (ctx) => {
    await steps[0](ctx, async () => {}); // TODO: only the first step ever runs
  };
}

// 3. toText(reply) turns both reply shapes into a string (an adapter):
//    { candidates: [{ content: { parts: [{ text }] } }] }   or   { choices: [{ message: { content } }] }
export function toText(reply) {
  return reply.choices[0].message.content; // TODO: Gemini replies crash
}

// 4. nextEvent(emitter, name) returns a promise for the first value of the next `name` event.
export async function nextEvent(emitter, name) {
  // TODO: use once()
}
