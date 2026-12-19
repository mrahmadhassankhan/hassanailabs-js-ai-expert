// A small Gemini client. With GEMINI_API_KEY set it talks to Google, without it to the practice server.
const KEY = process.env.GEMINI_API_KEY;
const BASE = KEY ? "https://generativelanguage.googleapis.com/v1beta" : "http://localhost:3050/v1beta";
export const MODEL = "gemini-2.5-flash";

function post(method, body, query = "") {
  const headers = { "content-type": "application/json" };
  if (KEY) headers["x-goog-api-key"] = KEY; // the key goes in a header, never in front-end code
  return fetch(`${BASE}/models/${MODEL}:${method}${query}`, {
    method: "POST",
    headers,
    body: JSON.stringify(body),
  });
}

export async function generate(body) {
  const res = await post("generateContent", body);
  if (!res.ok) throw Object.assign(new Error(`HTTP ${res.status}`), { status: res.status });
  return res.json();
}

export async function* stream(body) {
  const res = await post("streamGenerateContent", body, "?alt=sse");
  if (!res.ok) throw Object.assign(new Error(`HTTP ${res.status}`), { status: res.status });
  let buffer = "";
  for await (const chunk of res.body.pipeThrough(new TextDecoderStream())) {
    buffer += chunk.replaceAll("\r\n", "\n");
    const events = buffer.split("\n\n");
    buffer = events.pop(); // the last part may not be complete yet
    for (const event of events) {
      const data = event.split("\n").find((line) => line.startsWith("data: "));
      if (data) yield JSON.parse(data.slice(6));
    }
  }
}

export function textOf(response) {
  const parts = response.candidates?.[0]?.content?.parts ?? [];
  return parts.map((part) => part.text ?? "").join("");
}
