import { generate, textOf } from "./gemini.js";

const responseSchema = {
  type: "object",
  properties: { name: { type: "string" }, age: { type: "integer" }, city: { type: "string" } },
  required: ["name", "age", "city"],
};

const response = await generate({
  contents: [{ role: "user", parts: [{ text: "Sara, 25, Lahore" }] }],
  generationConfig: { responseMimeType: "application/json", responseSchema },
});
const person = JSON.parse(textOf(response));
console.log(person, typeof person.age);
