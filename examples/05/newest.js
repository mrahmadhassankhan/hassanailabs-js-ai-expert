// Newest: read a value, or put a default in first, in one call.
const counts = new Map();
counts.getOrInsert("hello", 0);
counts.getOrInsertComputed("world", () => 0);
console.log(counts);
