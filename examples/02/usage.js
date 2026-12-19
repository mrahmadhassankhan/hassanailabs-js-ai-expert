const mb = (bytes) => `${(bytes / 1024 / 1024).toFixed(1)} MB`;
const show = (label) =>
  console.log(label.padEnd(25), "heapUsed", mb(process.memoryUsage().heapUsed));

show("at the start");

let messages = Array.from({ length: 500_000 }, (_, i) => ({ id: i, text: `message ${i}` }));
show("500,000 messages");

messages = null; // nothing points at the array any more
global.gc(); // only exists with --expose-gc: ask for a collection now
show("after garbage collection");
