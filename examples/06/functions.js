function ask(question) {
  return `Answer to: ${question}`;
}

const timed = new Proxy(ask, {
  apply(fn, thisArg, args) {             // runs on every call
    const start = performance.now();
    const result = Reflect.apply(fn, thisArg, args);
    console.log(`${fn.name} took ${(performance.now() - start).toFixed(3)} ms`);
    return result;
  },
});
console.log(timed("What is a Proxy?"));

class Chat {
  constructor(model) { this.model = model; }
}
const Tracked = new Proxy(Chat, {
  construct(Target, args, newTarget) {   // runs on every `new`
    console.log("new", Target.name, "with", args);
    return Reflect.construct(Target, args, newTarget);
  },
});
console.log(new Tracked("gemini"));
