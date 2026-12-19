console.log("script starts");

setTimeout(() => console.log("setTimeout: a task, from the timers"), 0);
setImmediate(() => console.log("setImmediate: a task, after input and output"));

Promise.resolve().then(() => console.log("promise then: a microtask"));
queueMicrotask(() => console.log("queueMicrotask: a microtask"));
process.nextTick(() => console.log("process.nextTick: Node's own queue"));

console.log("script ends");
