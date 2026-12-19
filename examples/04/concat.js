// Newest (ES2026): join several iterators into one.
const all = Iterator.concat(["a", "b"].values(), new Set(["c"]).values());
console.log([...all]);
