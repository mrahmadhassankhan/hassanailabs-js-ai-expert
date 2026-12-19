import v8 from "node:v8";

const notes = Array.from({ length: 100_000 }, (_, i) => ({ note: i }));
const file = v8.writeHeapSnapshot(); // open it in Chrome DevTools, Memory tab
console.log("wrote", file, "with", notes.length, "notes inside");
