// Bonus 12: a Vite plugin that puts a comment at the top of every JavaScript chunk.
// Run: node bonus-solution.js
import { build } from "vite";
import { fileURLToPath } from "node:url";

export function banner(text) {
  return {
    name: "banner",
    generateBundle(options, bundle) {
      for (const file of Object.values(bundle)) {
        if (file.type === "chunk") file.code = `/* ${text} */\n${file.code}`;
      }
    },
  };
}

const root = fileURLToPath(new URL("../../examples/12/app", import.meta.url));
const result = await build({
  root,
  logLevel: "silent",
  build: { write: false },
  plugins: [banner("Chat tools, built with Vite")],
});
const chunk = [result].flat()[0].output.find((file) => file.type === "chunk");
console.log(chunk.fileName);
console.log(chunk.code.split("\n")[0]);
