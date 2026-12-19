const target = { model: "gemini", temperature: 1 };

const logged = new Proxy(target, {
  get(obj, prop, receiver) {
    console.log("read", prop);
    return Reflect.get(obj, prop, receiver);
  },
  set(obj, prop, value, receiver) {
    console.log("write", prop, "=", value);
    return Reflect.set(obj, prop, value, receiver);
  },
  has(obj, prop) {
    console.log("check", prop);
    return Reflect.has(obj, prop);
  },
});

logged.temperature = 0.5;
console.log(logged.model, "temperature" in logged, target.temperature);
