// Exercise 10: server-sent events and WebSockets. Run: node check.js
import { WebSocketServer } from "ws";

// 1. formatEvent({ event, id, data }) returns one server-sent event as text.
//    Write "event: ..." and "id: ..." lines only when they are given. Objects are sent as JSON.
//    Every line of the data gets its own "data: " line, and the event ends with an empty line.
export function formatEvent({ event, id, data }) {
  return `data: ${data}\n`; // TODO
}

// 2. parseEvents(text) turns server-sent event text into [{ event, data }].
//    The event name is "message" when there is no "event:" line. Several "data:" lines are joined with "\n".
export function parseEvents(text) {
  return []; // TODO: split on "\n\n", then read the lines of each block
}

// 3. startChat(port) starts a WebSocketServer. Every message goes to every OTHER connected client.
export function startChat(port) {
  const server = new WebSocketServer({ port });
  server.on("connection", (socket) => {
    socket.on("message", (data) => socket.send(data.toString())); // TODO: to the others
  });
  return server;
}
