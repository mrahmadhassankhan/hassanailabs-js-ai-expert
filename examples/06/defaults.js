function negativeIndex(array) {
  return new Proxy(array, {
    get(target, prop, receiver) {
      const index = typeof prop === "string" ? Number(prop) : NaN; // prop can be a Symbol
      if (Number.isInteger(index) && index < 0) prop = String(target.length + index);
      return Reflect.get(target, prop, receiver);
    },
  });
}

const messages = negativeIndex(["hi", "hello", "how are you?"]);
console.log(messages[-1], messages[0], messages.length);
