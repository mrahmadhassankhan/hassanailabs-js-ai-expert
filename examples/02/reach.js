let user = { name: "Sara" };   // the variable points at the object
const team = [user];           // the array points at it too

user = null;                   // one way in is gone...
console.log(team[0].name);     // ...but it is still reachable through team

team.length = 0;               // now nothing reaches it: it is garbage
console.log(team.length);
