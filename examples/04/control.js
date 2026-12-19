function* ids() {
  let id = 1;
  try {
    while (true) yield id++; // never ends: values are made only when asked
  } finally {
    console.log("  cleaned up");
  }
}

const a = ids();
console.log(a.next().value, a.next().value);
console.log(a.return("stop")); // finish it early

const b = ids();
b.next();
try { b.throw(new Error("bad input")); } catch (e) { console.log("caught:", e.message); }
