import { generate, textOf } from "./gemini.js";

function withTtlCache(fn, ttlMs) {
  const cache = new Map(); // key -> { value, expires }
  return async (key) => {
    const hit = cache.get(key);
    if (hit && hit.expires > Date.now()) return { ...hit.value, cached: true };
    const value = await fn(key);
    cache.set(key, { value, expires: Date.now() + ttlMs });
    return value;
  };
}

const ask = withTtlCache(async (question) => {
  const response = await generate({ contents: [{ role: "user", parts: [{ text: question }] }] });
  return { text: textOf(response), cached: false };
}, 300);

const show = ({ text, cached }) => console.log(cached ? "cache:" : "model:", text);
show(await ask("What is a TTL?"));
show(await ask("What is a TTL?")); // the same question: from the cache
await new Promise((resolve) => setTimeout(resolve, 400));
show(await ask("What is a TTL?")); // 400 ms later: too old, so asked again
