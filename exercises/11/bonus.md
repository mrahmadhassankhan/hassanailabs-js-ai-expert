# Bonus exercise 11: a typed event emitter

Write a small class `Emitter` with `on(name, handler)` and `emit(name, payload)`, checked with `// @ts-check`.
Describe the events in one type, for example `{ token: string, done: { tokens: number } }`. Make `on("token", ...)`
know that its handler gets a string, and make `emit("done", "oops")` a type error. Check it with
`npx tsc --noEmit --allowJs --checkJs --strict bonus-solution.js`. A solution is in `bonus-solution.js`.
