// Bonus 6: a settings object that saves itself. Run: node bonus-solution.js
export function autoSave(object, save) {
  return new Proxy(object, {
    set(target, prop, value, receiver) {
      const changed = !Object.is(target[prop], value);
      const ok = Reflect.set(target, prop, value, receiver);
      if (ok && changed) save({ ...target });
      return ok;
    },
  });
}

export function autoSaveFor(object, save) {
  const { proxy, revoke } = Proxy.revocable(autoSave(object, save), {});
  return { settings: proxy, stop: revoke };
}

const { settings, stop } = autoSaveFor({ model: "gemini", temperature: 1 }, (copy) => console.log("saved", copy));
settings.temperature = 0.4;
settings.temperature = 0.4; // same value: no save
stop();
try {
  console.log(settings.temperature);
} catch (error) {
  console.log("after stop:", error.message);
}
