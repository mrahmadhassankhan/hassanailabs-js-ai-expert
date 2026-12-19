# Exercise 11 hints

1. `messages.at(-1)` is `undefined` for an empty list. Use optional chaining and a default:
   `messages.at(-1)?.text ?? ""`.
2. TypeScript only lets you read `text` after it knows the reply is a text reply. Check
   `if (reply.type === "text")` first. After that `if`, it knows only the tool kind is left, so `reply.name` is fine.
3. Replace the `@param {object[]} items` line with three lines:
   `@template {{ id: string }} T`, then `@param {T[]} items`, and add `@returns {T | undefined}`.
