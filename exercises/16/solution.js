// Exercise 16, the capstone: a Worker for an AI chat API. Run: node check.js solution.js
// env.ask(message) calls the model and returns the reply text. A test passes a fake one.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/health") return Response.json({ ok: true });

    if (url.pathname !== "/api/chat") return Response.json({ error: "Not found" }, { status: 404 });
    if (request.method !== "POST") {
      return Response.json({ error: "Use POST" }, { status: 405, headers: { allow: "POST" } });
    }
    const body = await request.json().catch(() => null); // a body that is not JSON gives null
    const message = body?.message;
    if (typeof message !== "string" || !message.trim()) {
      return Response.json({ error: "message is required" }, { status: 400 });
    }
    try {
      return Response.json({ reply: await env.ask(message) });
    } catch (error) {
      console.error("model failed:", error.message); // the details go to your logs, not to the user
      return Response.json({ error: "The model is not available" }, { status: 502 });
    }
  },
};
