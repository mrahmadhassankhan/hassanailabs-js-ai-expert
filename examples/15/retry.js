import { generate, textOf } from "./gemini.js";

async function withRetry(fn, tries = 4) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await fn();
    } catch (error) {
      if (error.status !== 429 || attempt === tries - 1) throw error;
      const wait = 250 * 2 ** attempt; // exponential backoff: 250, 500, 1000 ms
      console.log(`  429 Too Many Requests, waiting ${wait} ms`);
      await new Promise((resolve) => setTimeout(resolve, wait));
    }
  }
}

for (let i = 1; i <= 5; i++) {
  const body = { contents: [{ role: "user", parts: [{ text: `question ${i}` }] }] };
  const response = await withRetry(() => generate(body));
  console.log(`request ${i}:`, textOf(response));
}
