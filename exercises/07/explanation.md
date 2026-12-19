# Exercise 7 explained

`Intl` knows the rules of hundreds of languages, so you never write them yourself.

- **NumberFormat** with `notation: "compact"` writes `1.2K` and `1.5M` in English, and the right short form in
  other languages.
- **RelativeTimeFormat** turns a number and a unit into words. You choose the unit; it chooses the words, and with
  `numeric: "auto"` it says "yesterday" and "tomorrow" instead of "1 day ago".
- **ListFormat** adds the commas and the "and" (or "or", with `type: "disjunction"`). In British English it would
  leave out the comma before "and": the language decides.
- **Segmenter** splits text the way a reader does. Splitting on spaces counts empty strings and punctuation, and it
  does not work at all for languages like Chinese and Thai, which do not put spaces between words.

Each formatter is made once and reused. That matters: building a formatter loads language data.

Another way for `ago`, using a table of units:

```js
const units = [["day", 86400], ["hour", 3600], ["minute", 60], ["second", 1]];
export function ago(seconds) {
  const [unit, size] = units.find(([, s]) => Math.abs(seconds) >= s) ?? units.at(-1);
  return rtf.format(Math.round(seconds / size), unit);
}
```
