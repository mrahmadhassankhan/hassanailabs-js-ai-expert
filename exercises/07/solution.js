// Exercise 7: Intl. Run: node check.js solution.js

// 1. formatTokens(1234) is "1.2K" and formatTokens(1500000) is "1.5M". Use compact notation.
const compact = new Intl.NumberFormat("en", { notation: "compact" });
export function formatTokens(n) {
  return compact.format(n);
}

// 2. ago(seconds) gets a negative number of seconds and says how long ago that was, in English.
//    ago(-30) is "30 seconds ago", ago(-120) is "2 minutes ago", ago(-86400) is "yesterday".
const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
export function ago(seconds) {
  const size = Math.abs(seconds);
  if (size < 60) return rtf.format(seconds, "second");
  if (size < 3600) return rtf.format(Math.round(seconds / 60), "minute");
  if (size < 86400) return rtf.format(Math.round(seconds / 3600), "hour");
  return rtf.format(Math.round(seconds / 86400), "day");
}

// 3. joinNames(["Ali", "Sara", "Zain"]) is "Ali, Sara, and Zain".
const list = new Intl.ListFormat("en", { type: "conjunction" });
export function joinNames(names) {
  return list.format(names);
}

// 4. countWords("Hello, world! How are you?") is 5. Punctuation and spaces are not words.
const words = new Intl.Segmenter("en", { granularity: "word" });
export function countWords(text) {
  return [...words.segment(text)].filter((s) => s.isWordLike).length;
}
