import { readdirSync, readFileSync } from "node:fs";

const dir = new URL("./app/dist/assets/", import.meta.url);
const files = readdirSync(dir);
const file = files.find((name) => name.endsWith(".js"));
const code = readFileSync(new URL(file, dir), "utf8");

console.log("files:", files.join(", "));
console.log("lines in", file + ":", code.split("\n").length);
for (const text of ["hello from vite", "not used anywhere", "gemini-2.5-flash", "not-a-real-key"]) {
  console.log(text.padEnd(18), code.includes(text) ? "in the bundle" : "NOT in the bundle");
}
