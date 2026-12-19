function validated(settings) {
  return new Proxy(settings, {
    set(obj, prop, value) {
      if (!(prop in obj)) throw new Error(`unknown setting: ${String(prop)}`);
      if (prop === "temperature" && !(value >= 0 && value <= 2)) {
        throw new RangeError(`temperature must be 0 to 2, got ${value}`);
      }
      return Reflect.set(obj, prop, value);
    },
  });
}

const settings = validated({ model: "gemini-2.5-flash", temperature: 1 });
settings.temperature = 0.2;
console.log(settings);
try { settings.temperature = 5; } catch (error) { console.log(error.message); }
try { settings.temprature = 1; } catch (error) { console.log(error.message); }
