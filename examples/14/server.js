import { createServer } from "node:http";
import { randomUUID } from "node:crypto";

const sessions = new Map(); // session id -> its CSRF token

createServer((req, res) => {
  res.setHeader("Content-Security-Policy", "default-src 'self'; script-src 'self'");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (req.method === "GET") {
    const id = randomUUID();
    const token = randomUUID();
    sessions.set(id, token);
    res.setHeader("Set-Cookie", `session=${id}; HttpOnly; Secure; SameSite=Strict; Path=/`);
    return res.end(`<form method="post"><input type="hidden" name="csrf" value="${token}"></form>`);
  }
  const id = /session=([\w-]+)/.exec(req.headers.cookie ?? "")?.[1];
  const ok = sessions.has(id) && req.headers["x-csrf-token"] === sessions.get(id);
  res.statusCode = ok ? 200 : 403;
  res.end(ok ? "saved" : "blocked: missing or wrong CSRF token");
}).listen(3040);
