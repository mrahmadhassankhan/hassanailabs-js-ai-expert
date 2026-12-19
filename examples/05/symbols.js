const id = Symbol("id");                 // a new, unique key
console.log(id.description, id === Symbol("id"));

const user = { name: "Sara", [id]: 42 };
console.log(Object.keys(user), JSON.stringify(user)); // symbol keys stay hidden
console.log(Object.getOwnPropertyNames(user), Object.getOwnPropertySymbols(user));
console.log(user[id]);

const shared = Symbol.for("app.version");   // one shared symbol per name, for the whole program
console.log(shared === Symbol.for("app.version"), Symbol.keyFor(shared));
