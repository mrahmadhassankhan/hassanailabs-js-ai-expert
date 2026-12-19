# Exercise 14 hints

1. Put a `?` in the SQL where the value goes, and pass the value to `.all(name)`. Never build SQL with `${}`.
2. `new URL(url)` throws for text that is not a full address, so wrap it in `try`. Its `protocol` is
   `"http:"`, `"https:"` or `"javascript:"`, already in lower case and with spaces trimmed.
3. Loop over `Object.entries(source)` and `continue` for the three blocked keys. When a value is a plain
   object, merge it into `target[key]` with a recursive call.
4. Turn both strings into buffers with `Buffer.from`. `timingSafeEqual` throws when the lengths differ, so check
   the lengths first.
