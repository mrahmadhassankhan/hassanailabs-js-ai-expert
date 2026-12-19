// Bonus 8: a JSON Lines Transform. Run: node bonus-solution.js
import { Readable, Transform } from "node:stream";

export function jsonLines() {
  let rest = "";
  return new Transform({
    readableObjectMode: true, // we push objects, not bytes
    transform(chunk, encoding, callback) {
      const lines = (rest + chunk.toString()).split("\n");
      rest = lines.pop(); // the last piece may be unfinished
      for (const line of lines) if (line.trim()) this.push(JSON.parse(line));
      callback();
    },
    flush(callback) {
      if (rest.trim()) this.push(JSON.parse(rest));
      callback();
    },
  });
}

const chunks = ['{"word":"Hello"}\n{"wo', 'rd":"from"}\n{"word":', '"Gemini"}'];
for await (const item of Readable.from(chunks).pipe(jsonLines())) console.log(item);
