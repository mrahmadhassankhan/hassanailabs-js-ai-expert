const date = new Date(2026, 0, 31); // months start at 0, so this is January 31
date.setMonth(1);                   // "February 31" does not exist...
console.log(date.toDateString());  // ...so Date quietly rolls over into March

console.log(typeof globalThis.Temporal); // Temporal is not built into Node 22 yet
