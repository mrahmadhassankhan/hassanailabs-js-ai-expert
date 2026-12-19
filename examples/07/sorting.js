const words = ["zebra", "Äpfel", "apple", "Zoo"];
console.log([...words].sort());                                  // by code unit: wrong for people
console.log([...words].sort((a, b) => a.localeCompare(b, "en"))); // by language rules

const files = ["file10.txt", "file2.txt", "file1.txt"];
const collator = new Intl.Collator("en", { numeric: true });     // make once, reuse in sort
console.log(files.sort(collator.compare));
console.log("a".localeCompare("A", "en", { sensitivity: "base" })); // 0: equal, ignoring case
