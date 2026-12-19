# Exercise 12 hints

1. `Object.entries(env)` gives `[key, value]` pairs. Keep the pairs whose key `startsWith("VITE_")`, then turn
   them back into an object with `Object.fromEntries`.
2. `createHash("sha256").update(content).digest("hex")` gives 64 hex characters. Take the first 8 with
   `slice(0, 8)`. Split the name at `lastIndexOf(".")`, so `app.min.css` keeps `app.min` together.
3. A flat config is an array. Put `js.configs.recommended` first, then one more object with
   `rules: { eqeqeq: "error" }`.
