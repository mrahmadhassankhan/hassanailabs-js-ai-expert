// Bonus 4: a lazy pipeline from three small generators. Run: node bonus-solution.js
function* naturals() {
  let n = 1;
  while (true) yield n++;
}
function* mapGen(iterable, fn) {
  for (const value of iterable) yield fn(value);
}
function* filterGen(iterable, test) {
  for (const value of iterable) if (test(value)) yield value;
}
function* takeGen(iterable, n) {
  if (n <= 0) return;
  for (const value of iterable) {
    yield value;
    if (--n === 0) return;
  }
}

const mine = [...takeGen(filterGen(naturals(), (n) => (n * n) % 10 === 6), 5)];
console.log("generators:", mine);

const helpers = naturals().filter((n) => (n * n) % 10 === 6).take(5).toArray();
console.log("helpers:   ", helpers);
console.log("squares:   ", [...mapGen(mine, (n) => n * n)]);
