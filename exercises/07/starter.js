// Exercise 7: Intl. Run: node check.js

// 1. formatTokens(1234) is "1.2K" and formatTokens(1500000) is "1.5M". Use compact notation.
export function formatTokens(n) {
  return String(n); // TODO: use Intl.NumberFormat
}

// 2. ago(seconds) gets a negative number of seconds and says how long ago that was, in English.
//    ago(-30) is "30 seconds ago", ago(-120) is "2 minutes ago", ago(-86400) is "yesterday".
export function ago(seconds) {
  return `${-seconds} seconds ago`; // TODO: pick the unit, then use Intl.RelativeTimeFormat
}

// 3. joinNames(["Ali", "Sara", "Zain"]) is "Ali, Sara, and Zain".
export function joinNames(names) {
  return names.join(", "); // TODO: use Intl.ListFormat
}

// 4. countWords("Hello, world! How are you?") is 5. Punctuation and spaces are not words.
export function countWords(text) {
  return text.split(" ").length; // TODO: use Intl.Segmenter
}
