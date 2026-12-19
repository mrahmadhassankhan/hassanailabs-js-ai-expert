interface User {
  name: string;
  age: number;
}

const user: User = { name: "Ali", age: "twenty" }; // the wrong type
console.log(user.nmae);                            // a typo
