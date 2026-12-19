console.log(Number.MAX_SAFE_INTEGER, 2 ** 53 + 1); // too big: the last digit is wrong

const big = 9007199254740993n;     // the n makes it a BigInt
console.log(big + 2n, typeof big);
console.log(2n ** 100n);
console.log(7n / 2n);              // whole numbers only: the rest is dropped

console.log(BigInt.asUintN(8, 257n), BigInt.asIntN(8, 255n)); // wrap to 8 bits
console.log(BigInt("123") + 1n, Number(10n) + 0.5);
