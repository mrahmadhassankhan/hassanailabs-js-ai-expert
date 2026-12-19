// Bonus 1: a tiny model of the event loop. Run: node bonus-solution.js
function miniLoop() {
  const tasks = [];
  const microtasks = [];
  return {
    task: (fn) => tasks.push(fn),
    microtask: (fn) => microtasks.push(fn),
    run() {
      while (tasks.length > 0) {
        tasks.shift()();
        while (microtasks.length > 0) microtasks.shift()();
      }
    },
  };
}

const loop = miniLoop();
loop.task(() => {
  console.log("script");
  loop.task(() => console.log("timer"));
  loop.microtask(() => {
    console.log("microtask 1");
    loop.microtask(() => console.log("microtask added by a microtask"));
  });
  loop.microtask(() => console.log("microtask 2"));
});
loop.run();
