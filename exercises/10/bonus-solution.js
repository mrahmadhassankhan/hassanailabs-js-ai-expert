// Bonus 10: a heartbeat that finds dead WebSocket connections. Run: node bonus-solution.js
import { WebSocketServer, WebSocket } from "ws";

const server = new WebSocketServer({ port: 3013 });
server.on("connection", (socket, request) => {
  socket.name = new URL(request.url, "http://x").searchParams.get("name");
  socket.alive = true;
  socket.on("pong", () => (socket.alive = true));
  socket.on("close", () => console.log(`${socket.name} was disconnected`));
});

const heartbeat = setInterval(() => {
  for (const socket of server.clients) {
    if (!socket.alive) {
      console.log(`${socket.name} did not answer: terminating`);
      socket.terminate();
      continue;
    }
    socket.alive = false;
    socket.ping();
  }
}, 300);

const healthy = new WebSocket("ws://localhost:3013/?name=healthy");
const silent = new WebSocket("ws://localhost:3013/?name=silent");
silent.on("open", () => silent._socket.pause()); // stop reading: it can no longer answer pings

setTimeout(() => {
  clearInterval(heartbeat);
  console.log("still connected:", [...server.clients].map((socket) => socket.name));
  healthy.close();
  server.close();
}, 1500);
