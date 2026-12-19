// Bonus 15: backoff with full jitter, and a total time budget. Run: node bonus-solution.js
export function backoff(attempt, { base = 250, cap = 8000, random = Math.random } = {}) {
  return Math.round(random() * Math.min(cap, base * 2 ** attempt));
}

export async function withRetry(fn, { budgetMs = 5000, random = Math.random } = {}) {
  const start = Date.now();
  for (let attempt = 0; ; attempt++) {
    try {
      return await fn(attempt);
    } catch (error) {
      const wait = backoff(attempt, { random });
      if (error.status !== 429 || Date.now() - start + wait > budgetMs) throw error;
      console.log(`attempt ${attempt} got 429, waiting ${wait} ms`);
      await new Promise((resolve) => setTimeout(resolve, wait));
    }
  }
}

// A fake call that is busy twice, and a fixed "random" so the output is the same on every run.
const busy = Object.assign(new Error("HTTP 429"), { status: 429 });
const result = await withRetry(async (attempt) => {
  if (attempt < 2) throw busy;
  return "ok on attempt " + attempt;
}, { random: () => 0.5 });
console.log(result);
