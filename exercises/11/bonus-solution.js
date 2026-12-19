// @ts-check
// Bonus 11: a typed event emitter, checked by TypeScript. Run: node bonus-solution.js

/** @typedef {{ token: string, done: { tokens: number } }} Events */

export class Emitter {
  /** @type {Map<string, Array<(payload: any) => void>>} */
  #handlers = new Map();

  /**
   * @template {keyof Events} K
   * @param {K} name
   * @param {(payload: Events[K]) => void} handler
   */
  on(name, handler) {
    const list = this.#handlers.get(name) ?? [];
    this.#handlers.set(name, [...list, handler]);
    return this;
  }

  /**
   * @template {keyof Events} K
   * @param {K} name
   * @param {Events[K]} payload
   */
  emit(name, payload) {
    for (const handler of this.#handlers.get(name) ?? []) handler(payload);
  }
}

const chat = new Emitter();
chat.on("token", (text) => console.log("token:", text.toUpperCase())); // text is a string
chat.on("done", ({ tokens }) => console.log("done after", tokens, "tokens"));
chat.emit("token", "hello");
chat.emit("done", { tokens: 12 });
