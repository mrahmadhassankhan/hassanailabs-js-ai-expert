class Money {
  constructor(cents) { this.cents = cents; }
  [Symbol.toPrimitive](hint) {          // how it turns into a number or a string
    return hint === "number" ? this.cents / 100 : `$${(this.cents / 100).toFixed(2)}`;
  }
  get [Symbol.toStringTag]() { return "Money"; }
  static [Symbol.hasInstance](value) {  // what instanceof says
    return typeof value?.cents === "number";
  }
}

const price = new Money(1999);
console.log(`${price}`, +price * 2, Object.prototype.toString.call(price));
console.log({ cents: 5 } instanceof Money);
