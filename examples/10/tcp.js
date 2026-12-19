import { createServer, connect } from "node:net";

// Under HTTP and WebSockets is TCP: a plain two-way stream of bytes.
const server = createServer((socket) => {
  socket.on("data", (data) => socket.write(`got ${data.length} bytes: ${data}`));
});
server.listen(3012, () => {
  const client = connect(3012, "localhost", () => client.write("raw hello"));
  client.on("data", (data) => {
    console.log(data.toString());
    client.end();
    server.close();
  });
});
