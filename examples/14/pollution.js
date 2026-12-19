function merge(target, source) {
  for (const key in source) {
    if (typeof source[key] === "object" && source[key] !== null) {
      target[key] ??= {};
      merge(target[key], source[key]);
    } else {
      target[key] = source[key];
    }
  }
  return target;
}

const settings = JSON.parse('{"theme": "dark", "__proto__": {"isAdmin": true}}'); // from a request
merge({}, settings);

const user = { name: "sara" };
console.log("user.isAdmin:", user.isAdmin); // every object now says true
console.log("Object.prototype.isAdmin:", Object.prototype.isAdmin);
