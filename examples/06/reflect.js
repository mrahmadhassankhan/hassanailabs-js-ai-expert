const user = { name: "Sara", get greeting() { return `Hi, ${this.name}`; } };

console.log(Reflect.get(user, "name"), Reflect.has(user, "age"));
console.log(Reflect.ownKeys({ a: 1, [Symbol("b")]: 2 }));
console.log(Reflect.set(Object.freeze({ x: 1 }), "x", 2)); // false, not an error
console.log(Reflect.apply(Math.max, null, [3, 9, 4]));

// The receiver: who `this` is inside a getter
const other = { name: "Ali" };
console.log(Reflect.get(user, "greeting", other));
