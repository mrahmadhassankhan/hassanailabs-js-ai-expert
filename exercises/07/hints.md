# Exercise 7 hints

1. `new Intl.NumberFormat("en", { notation: "compact" }).format(n)`. Make the formatter once, outside the function:
   making one is slow, using one is fast.
2. Look at the size with `Math.abs(seconds)`. Under 60, use the unit `"second"`. Under 3600, divide by 60 and use
   `"minute"`, and so on. Pass `{ numeric: "auto" }` to `Intl.RelativeTimeFormat` so that one day ago becomes
   `"yesterday"`.
3. `new Intl.ListFormat("en", { type: "conjunction" }).format(names)`.
4. `new Intl.Segmenter("en", { granularity: "word" })`. Spread `.segment(text)` into an array and keep only the
   segments where `isWordLike` is `true`.
