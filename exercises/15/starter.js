// Exercise 15: helpers for a production AI app. Run: node check.js

// 1. retryDelay(attempt, retryAfter) returns the ms to wait before retry number attempt (0, 1, 2...).
//    If the server sent Retry-After (in seconds), use it. If not: 500 * 2 ** attempt, at most 8000.
export function retryDelay(attempt, retryAfter) {
  return 500; // TODO
}

// 2. TtlCache keeps each value for ttlMs. get() returns undefined once a value is too old.
//    now() gives the time in ms, so a test can control the clock.
export class TtlCache {
  constructor(ttlMs, now = Date.now) {
    this.ttlMs = ttlMs;
    this.now = now;
    this.map = new Map();
  }

  set(key, value) {
    this.map.set(key, value); // TODO: also remember when it expires
  }

  get(key) {
    return this.map.get(key); // TODO: undefined (and delete it) once it has expired
  }
}

// 3. toolResult(call, tools) runs the tool the model asked for, and returns the part to send back:
//    { functionResponse: { name, response } }. An unknown tool gives { error: "Unknown tool: NAME" }.
export async function toolResult(call, tools) {
  return { functionResponse: { name: call.name, response: tools[call.name](call.args) } }; // TODO
}

// 4. collect(chunks) reads an async iterable of streamed responses and returns
//    { text, tokens }: all the text joined, and totalTokenCount from the last chunk.
export async function collect(chunks) {
  let text = "";
  for await (const chunk of chunks) text = chunk.candidates[0].content.parts[0].text; // TODO
  return { text, tokens: 0 };
}
