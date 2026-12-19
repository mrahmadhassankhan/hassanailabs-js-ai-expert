// @ts-check
// Exercise 11: types with JSDoc. Run: node check.js solution.js

/** @typedef {{ role: "user" | "model", text: string }} Message */

/**
 * 1. lastText(messages) returns the text of the last message, or "" when there is none.
 * @param {Message[]} messages
 * @returns {string}
 */
export function lastText(messages) {
  return messages.at(-1)?.text ?? "";
}

/**
 * 2. describe(reply) returns the text of a text reply, or "call NAME" for a tool call.
 * @param {{ type: "text", text: string } | { type: "tool", name: string }} reply
 * @returns {string}
 */
export function describe(reply) {
  if (reply.type === "text") return reply.text;
  return `call ${reply.name}`;
}

/**
 * 3. byId(items, id) finds the item with that id, and keeps the item's own type.
 * @template {{ id: string }} T
 * @param {T[]} items
 * @param {string} id
 * @returns {T | undefined}
 */
export function byId(items, id) {
  return items.find((item) => item.id === id);
}
