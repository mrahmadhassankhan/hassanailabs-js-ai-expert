# Bonus exercise 3: profile and fix

`examples/03/slow.js` spends most of its time in `cleanText`. Copy it to `bonus.js`, run
`node --cpu-prof bonus.js`, then `node ../../examples/03/top.js` in the same folder to see where the time goes. Make it
faster (hint: `countVowels` can test the text with one regular expression, and `cleanText` does work we never use),
time both versions with `performance.now()`, and print how many times faster yours is. The total must stay 2700000.
A solution is in `bonus-solution.js`.
