import { generate } from "./gemini.js";

const tools = {
  get_weather: ({ city }) => ({ city, temperature: 31, sky: "sunny" }), // your real code goes here
};
const functionDeclarations = [
  {
    name: "get_weather",
    description: "The current weather in a city",
    parameters: { type: "object", properties: { city: { type: "string" } }, required: ["city"] },
  },
];

const contents = [{ role: "user", parts: [{ text: "What is the weather in Lahore?" }] }];
for (let turn = 1; turn <= 5; turn++) {
  const response = await generate({ contents, tools: [{ functionDeclarations }] });
  const parts = response.candidates[0].content.parts;
  const call = parts.find((part) => part.functionCall)?.functionCall;
  if (!call) {
    console.log("answer:", parts.map((part) => part.text).join(""));
    break;
  }
  console.log("the model asks for", call.name, call.args);
  const result = tools[call.name](call.args);
  const functionResponse = { name: call.name, response: result };
  contents.push({ role: "model", parts }, { role: "user", parts: [{ functionResponse }] });
}
