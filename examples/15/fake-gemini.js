// A practice server that answers in the same shape as the Gemini API, so every example runs
// with no key and no cost. It is not a model: its answers come from a few simple rules.
import { createServer } from "node:http";
import { TokenBucket } from "./bucket.js";

const bucket = new TokenBucket(3, 5); // 3 requests at once, then 5 more each second

function answer({ contents, tools, generationConfig }) {
  const last = contents.at(-1).parts[0];
  if (last.functionResponse) {
    const { city, temperature, sky } = last.functionResponse.response;
    return { text: `In ${city} it is ${temperature} degrees and ${sky}.` };
  }
  const city = /weather in (\w+)/i.exec(last.text)?.[1];
  if (city && tools) return { functionCall: { name: "get_weather", args: { city } } };
  const schema = generationConfig?.responseSchema;
  if (schema) {
    const values = last.text.split(",").map((value) => value.trim());
    const entries = Object.entries(schema.properties).map(([key, { type }], i) => {
      return [key, type === "integer" || type === "number" ? Number(values[i]) : values[i]];
    });
    return { text: JSON.stringify(Object.fromEntries(entries)) };
  }
  return { text: `Practice answer to: ${last.text}` };
}

const reply = (part, tokens) => ({
  candidates: [{ content: { role: "model", parts: [part] }, finishReason: "STOP" }],
  usageMetadata: { totalTokenCount: tokens },
});

export const server = createServer(async (req, res) => {
  if (!/^\/v1beta\/models\/[\w.-]+:(generate|streamGenerate)Content/.test(req.url)) {
    res.writeHead(404);
    return res.end();
  }
  if (!bucket.take()) {
    res.writeHead(429, { "content-type": "application/json" });
    const error = { code: 429, status: "RESOURCE_EXHAUSTED", message: "Too many requests" };
    return res.end(JSON.stringify({ error }));
  }
  let raw = "";
  for await (const chunk of req) raw += chunk;
  const part = answer(JSON.parse(raw));
  if (!req.url.includes(":streamGenerateContent")) {
    res.writeHead(200, { "content-type": "application/json" });
    return res.end(JSON.stringify(reply(part, part.text?.split(" ").length ?? 1)));
  }
  res.writeHead(200, { "content-type": "text/event-stream" });
  const pieces = part.text.match(/\S+\s*/g);
  for (const [i, piece] of pieces.entries()) {
    res.write(`data: ${JSON.stringify(reply({ text: piece }, i + 1))}\r\n\r\n`);
    await new Promise((resolve) => setTimeout(resolve, 30));
  }
  res.end();
}).listen(3050);
