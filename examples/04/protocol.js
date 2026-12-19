const countdown = {
  [Symbol.iterator]() {
    let n = 3;
    return {
      next() {
        return n > 0 ? { value: n--, done: false } : { value: undefined, done: true };
      },
    };
  },
};

const it = countdown[Symbol.iterator]();
console.log(it.next(), it.next());
for (const n of countdown) console.log("for of:", n);
console.log([...countdown]);
