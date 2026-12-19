import { createServer } from "node:http";

let progress = 0;

const server = createServer((req, res) => {
  if (req.url === "/events") {
    res.writeHead(200, { "Content-Type": "text/event-stream", "Cache-Control": "no-cache" });
    const words = ["Thinking", "about", "your", "question"];
    words.forEach((word, i) => setTimeout(() => res.write(`id: ${i + 1}\ndata: ${word}\n\n`), i * 100));
    setTimeout(() => res.end("event: done\ndata: bye\n\n"), words.length * 100);
  } else if (req.url === "/status") {
    progress = Math.min(progress + 40, 100); // pretend a long job moves on with every check
    res.end(JSON.stringify({ progress }));
  } else {
    res.writeHead(404).end();
  }
});
server.listen(3011, () => console.log("server: http://localhost:3011"));
