function* naturals() {
  let n = 1;
  while (true) yield n++;
}

const evenSquares = naturals()
  .filter((n) => n % 2 === 0)
  .map((n) => n * n)
  .drop(1)
  .take(3)
  .toArray();
console.log(evenSquares);

const fromPlain = Iterator.from({ next: () => ({ value: "x", done: false }) }).take(2).toArray();
console.log(fromPlain);
