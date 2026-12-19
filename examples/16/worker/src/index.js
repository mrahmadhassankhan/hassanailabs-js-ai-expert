// A Cloudflare Worker: one object with a fetch method. Cloudflare calls it for every request.
const MODEL = "gemini-2.5-flash";
const GOOGLE = "https://generativelanguage.googleapis.com/v1beta";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/health") return Response.json({ ok: true });
    if (url.pathname !== "/api/chat") return new Response("Not found", { status: 404 });
    if (request.method !== "POST") return new Response("Use POST", { status: 405, headers: { allow: "POST" } });

    const body = await request.json().catch(() => null);
    const message = body?.message;
    if (typeof message !== "string" || !message.trim()) {
      return Response.json({ error: "message is required" }, { status: 400 });
    }
    const res = await fetch(`${env.GEMINI_BASE ?? GOOGLE}/models/${MODEL}:generateContent`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
      body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: message }] }] }),
    });
    if (!res.ok) return Response.json({ error: "The model is busy, try again" }, { status: 502 });
    const data = await res.json();
    const reply = data.candidates[0].content.parts.map((part) => part.text ?? "").join("");
    return Response.json({ reply });
  },
};
