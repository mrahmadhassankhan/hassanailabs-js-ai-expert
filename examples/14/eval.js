// new Function (and eval) runs any text as code, with full access to Node.
function calculate(expression) {
  return new Function(`return (${expression})`)();
}
console.log(calculate("2 + 3 * 4"));
console.log(calculate("process.version")); // not a sum: it reaches into Node

// Safer: allow only the characters a sum needs, before anything runs.
function safeCalculate(expression) {
  if (!/^[\d\s+\-*/().]+$/.test(expression)) throw new Error(`Not a sum: ${expression}`);
  return new Function(`return (${expression})`)();
}
console.log(safeCalculate("2 + 3 * 4"));
try {
  safeCalculate("process.version");
} catch (error) {
  console.log(error.message);
}
