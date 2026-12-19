import { WebSocketServer } from "ws"; // npm install ws

const server = new WebSocketServer({ port: 3010 });

server.on("connection", (socket) => {
  console.log("server: a client connected");
  socket.send("welcome to the chat");
  socket.on("message", (data) => {
    console.log("server got:", data.toString());
    for (const client of server.clients) client.send(`echo: ${data}`); // to everyone
  });
  socket.on("close", () => console.log("server: the client left"));
});
console.log("server: listening on ws://localhost:3010");
