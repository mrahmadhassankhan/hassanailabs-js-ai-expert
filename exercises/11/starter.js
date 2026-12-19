// @ts-check
// Exercise 11: types with JSDoc. Run: node check.js   (the check also runs tsc on this file)

/** @typedef {{ role: "user" | "model", text: string }} Message */

/**
 * 1. lastText(messages) returns the text of the last message, or "" when there is none.
 * @param {Message[]} messages
 * @returns {string}
 */
export function lastText(messages) {
  return messages.at(-1).text; // TODO: tsc says it is possibly undefined
}

/**
 * 2. describe(reply) returns the text of a text reply, or "call NAME" for a tool call.
 * @param {{ type: "text", text: string } | { type: "tool", name: string }} reply
 * @returns {string}
 */
export function describe(reply) {
  return reply.text ?? `call ${reply.name}`; // TODO: narrow with reply.type first
}

/**
 * 3. byId(items, id) finds the item with that id, and keeps the item's own type.
 * @param {object[]} items  TODO: make it generic, so it keeps the type
 * @param {string} id
 */
export function byId(items, id) {
  return items.find((item) => item.id === id);
}
