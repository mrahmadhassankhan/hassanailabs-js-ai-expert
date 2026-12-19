setTimeout(() => {
  console.log("inside a task");
  setTimeout(() => console.log("setTimeout"), 0);
  setImmediate(() => console.log("setImmediate"));
  Promise.resolve().then(() => console.log("promise then"));
  process.nextTick(() => console.log("process.nextTick"));
  console.log("task ends");
}, 0);
