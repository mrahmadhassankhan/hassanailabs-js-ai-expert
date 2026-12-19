// Exercise 16, the capstone: a Worker for an AI chat API. Run: node check.js
// env.ask(message) calls the model and returns the reply text. A test passes a fake one.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/health") return Response.json({ ok: true });

    // 1. A path other than /api/chat: 404 { error: "Not found" }
    // 2. A method other than POST: 405 { error: "Use POST" }, with an Allow: POST header
    // 3. No message, or a message that is not a string with some text: 400 { error: "message is required" }
    // 4. Otherwise: 200 { reply }, with the reply from await env.ask(message)
    // 5. If env.ask throws: 502 { error: "The model is not available" }, never the real error message
    return Response.json({ reply: "TODO" });
  },
};
