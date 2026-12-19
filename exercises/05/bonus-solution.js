// Bonus 5: well-known symbols on your own class. Run: node bonus-solution.js
class Temperature {
  constructor(celsius) {
    this.celsius = celsius;
  }
  [Symbol.toPrimitive](hint) {
    return hint === "string" ? `${this.celsius}°C` : this.celsius;
  }
  get [Symbol.toStringTag]() {
    return "Temperature";
  }
  [Symbol.dispose]() {
    console.log("sensor closed");
  }
}

const t = new Temperature(21.5);
try {
  console.log(`${t}`, t + 1, t > 20, Object.prototype.toString.call(t));
} finally {
  t[Symbol.dispose](); // in Node 24+, `using t = new Temperature(21.5);` does this for you
}
