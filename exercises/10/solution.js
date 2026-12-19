// Exercise 10: server-sent events and WebSockets. Run: node check.js solution.js
import { WebSocketServer } from "ws";

// 1. formatEvent({ event, id, data }) returns one server-sent event as text.
//    Write "event: ..." and "id: ..." lines only when they are given. Objects are sent as JSON.
//    Every line of the data gets its own "data: " line, and the event ends with an empty line.
export function formatEvent({ event, id, data }) {
  const text = typeof data === "string" ? data : JSON.stringify(data);
  let out = "";
  if (event) out += `event: ${event}\n`;
  if (id !== undefined) out += `id: ${id}\n`;
  for (const line of text.split("\n")) out += `data: ${line}\n`;
  return out + "\n";
}

// 2. parseEvents(text) turns server-sent event text into [{ event, data }].
//    The event name is "message" when there is no "event:" line. Several "data:" lines are joined with "\n".
export function parseEvents(text) {
  return text
    .split("\n\n")
    .filter((block) => block.trim())
    .map((block) => {
      const result = { event: "message", data: [] };
      for (const line of block.split("\n")) {
        if (line.startsWith("event: ")) result.event = line.slice(7);
        if (line.startsWith("data: ")) result.data.push(line.slice(6));
      }
      return { event: result.event, data: result.data.join("\n") };
    });
}

// 3. startChat(port) starts a WebSocketServer. Every message goes to every OTHER connected client.
export function startChat(port) {
  const server = new WebSocketServer({ port });
  server.on("connection", (socket) => {
    socket.on("message", (data) => {
      for (const client of server.clients) if (client !== socket) client.send(data.toString());
    });
  });
  return server;
}
