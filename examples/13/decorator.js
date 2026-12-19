// Decorators wrap a function to add behaviour, without changing the function.
function withLog(fn) {
  return (...args) => {
    console.log(`-> ${fn.name}(${args.join(", ")})`);
    const result = fn(...args);
    console.log(`<- ${result}`);
    return result;
  };
}

function withRetry(fn, times = 3) {
  return async (...args) => {
    for (let attempt = 1; ; attempt++) {
      try {
        return await fn(...args);
      } catch (error) {
        console.log(`attempt ${attempt} failed: ${error.message}`);
        if (attempt === times) throw error;
      }
    }
  };
}

const add = withLog(function add(a, b) {
  return a + b;
});
add(2, 3);

let calls = 0;
const ask = withRetry(async function ask() {
  calls += 1;
  if (calls < 3) throw new Error("busy");
  return "the answer";
});
console.log(await ask());
