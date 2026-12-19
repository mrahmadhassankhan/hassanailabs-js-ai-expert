const a = 5;
const b = new Number(5);   // a wrapper object around 5: almost never what you want

console.log(typeof a, typeof b, a === b, a == b);
console.log(new Boolean(false) ? "truthy!" : "falsy");
console.log("hi".toUpperCase()); // JavaScript wraps "hi" for a moment to find the method
