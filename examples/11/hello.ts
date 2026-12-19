interface User {
  name: string;
  age: number;
}

function greet(user: User): string {
  return `Hello, ${user.name}! You are ${user.age}.`;
}

console.log(greet({ name: "Sara", age: 25 }));
