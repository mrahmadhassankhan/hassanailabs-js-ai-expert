# Exercise 14 explained

1. **Parameterized queries.** With `?`, the database receives the SQL and the value separately, so a value can
   never change the SQL. That is also why `o'brien` now works: the quote is just a letter in the value.
2. **Only safe link types.** A `javascript:` link runs code when it is clicked. Checking with `new URL` is better
   than `startsWith("http")`, because the URL parser handles spaces, capital letters and odd spellings exactly
   the way the browser does.
3. **Prototype pollution.** `JSON.parse` creates a real `"__proto__"` key. A naive merge then writes into
   `Object.prototype`, and every object in the program changes. Skipping the three keys closes that door.
4. **Constant time.** `===` stops at the first different character, so an attacker could measure how long a
   check takes and guess a token one character at a time. `timingSafeEqual` always compares every byte.

Another way for part 3: start from an object with no prototype, `Object.create(null)`, or check data from
outside with a schema before you use it.
