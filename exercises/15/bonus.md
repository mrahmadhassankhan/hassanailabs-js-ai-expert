# Bonus exercise 15: backoff with jitter and a time budget

When many clients get a 429 at the same moment, exponential backoff alone makes them all retry at the same
moment again. Write `backoff(attempt, { base, cap, random })`, which returns a random wait between 0 and
`min(cap, base * 2 ** attempt)` ("full jitter"). Then write `withRetry(fn, { budgetMs })`, which gives up when
the next wait would go past the time budget. Pass `random` in, so you can test it. A solution is in
`bonus-solution.js`.
