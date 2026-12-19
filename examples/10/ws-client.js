const socket = new WebSocket("ws://localhost:3010"); // built into browsers and Node 22

socket.addEventListener("open", () => socket.send("hello from the client"));
socket.addEventListener("message", (event) => {
  console.log("client got:", event.data);
  if (event.data.startsWith("echo")) socket.close();
});
socket.addEventListener("close", () => console.log("client: closed"));
