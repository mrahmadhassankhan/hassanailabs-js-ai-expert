function cleanText(text) {
  return text.toLowerCase().replace(/[^a-z ]/g, "");
}
function countVowels(text) {
  let count = 0;
  for (const ch of text) if ("aeiou".includes(ch)) count++;
  return count;
}
let total = 0;
for (let i = 0; i < 300_000; i++) total += countVowels(cleanText(`Message number ${i}, hello there!`));
console.log("vowels:", total);
