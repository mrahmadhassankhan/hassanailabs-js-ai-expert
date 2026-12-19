import vm from "node:vm";

console.log(vm.runInNewContext("width * height", { width: 3, height: 4 })); // its own globals

try {
  vm.runInNewContext("while (true) {}", {}, { timeout: 50 }); // a time limit
} catch (error) {
  console.log(error.message);
}

// But node:vm is NOT a security boundary: code can climb out and reach process.
const found = vm.runInNewContext('this.constructor.constructor("return process")()');
console.log("escaped, and found Node", found.version);
