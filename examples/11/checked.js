// @ts-check
/** @typedef {{ role: "user" | "model", text: string }} Message */

/** @param {Message} message */
function label(message) {
  return `${message.role}: ${message.text}`;
}

console.log(label({ role: "user", text: "Hi" }));
console.log(label({ role: "admin", text: "Hi" })); // it runs, but tsc reports it
