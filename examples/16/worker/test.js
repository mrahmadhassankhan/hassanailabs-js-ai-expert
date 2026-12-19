// Test the Worker in Node, with no Cloudflare and no key: it talks to lesson 15's practice server.
import { server } from "../../15/fake-gemini.js";
import worker from "./src/index.js";

const env = { GEMINI_API_KEY: "test-key", GEMINI_BASE: "http://localhost:3050/v1beta" };

async function call(path, init) {
  const response = await worker.fetch(new Request(`http://localhost${path}`, init), env);
  console.log(init?.method ?? "GET", path, response.status, await response.text());
}

await call("/health");
await call("/nothing-here");
await call("/api/chat");
await call("/api/chat", { method: "POST", body: "{}" });
await call("/api/chat", { method: "POST", body: JSON.stringify({ message: "Hello, Worker" }) });
server.closeAllConnections();
server.close();
