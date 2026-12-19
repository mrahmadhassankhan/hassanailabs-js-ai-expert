// Bonus 3: the same answer as examples/03/slow.js, faster. Run: node bonus-solution.js
function slowTotal() {
  const cleanText = (text) => text.toLowerCase().replace(/[^a-z ]/g, "");
  const countVowels = (text) => {
    let count = 0;
    for (const ch of text) if ("aeiou".includes(ch)) count++;
    return count;
  };
  let total = 0;
  for (let i = 0; i < 300_000; i++) total += countVowels(cleanText(`Message number ${i}, hello there!`));
  return total;
}

function fastTotal() {
  // Only vowels matter, so we skip cleaning and count them with one regular expression.
  let total = 0;
  for (let i = 0; i < 300_000; i++) {
    total += `Message number ${i}, hello there!`.toLowerCase().match(/[aeiou]/g)?.length ?? 0;
  }
  return total;
}

let t = performance.now();
const a = slowTotal();
const slowMs = performance.now() - t;
t = performance.now();
const b = fastTotal();
const fastMs = performance.now() - t;
console.log(`slow: ${a} in ${slowMs.toFixed(0)} ms, fast: ${b} in ${fastMs.toFixed(0)} ms`);
console.log(`${(slowMs / fastMs).toFixed(1)} times faster`);
