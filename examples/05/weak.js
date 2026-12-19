const seen = new WeakSet();
const notes = new WeakMap(); // keys must be objects, and they are held weakly

let request = { url: "/chat" };
seen.add(request);
notes.set(request, { startedAt: Date.now() });
console.log(seen.has(request), notes.has(request));
request = null; // now the WeakMap entry can be freed with the object: no leak

let big = { data: "x".repeat(1_000_000) };
const ref = new WeakRef(big);
const registry = new FinalizationRegistry((label) => console.log("collected:", label));
registry.register(big, "the big object");
console.log("still there:", ref.deref() !== undefined);

big = null;
await new Promise((resolve) => setTimeout(resolve, 0)); // let go of the last strong reference
global.gc();
await new Promise((resolve) => setTimeout(resolve, 50));
console.log("after gc:", ref.deref());
