import cluster from "node:cluster";
import { createServer } from "node:http";
import { availableParallelism } from "node:os";

if (cluster.isPrimary) {
  console.log("cores:", availableParallelism(), "- starting 2 workers");
  for (let i = 0; i < 2; i++) cluster.fork(); // each fork runs this same file again
  let ready = 0;
  cluster.on("message", (worker, message) => {
    console.log(`worker ${worker.id}: ${message}`);
    if (++ready === 2) for (const w of Object.values(cluster.workers)) w.kill(); // end the demo
  });
} else {
  const server = createServer((req, res) => res.end(`handled by worker ${cluster.worker.id}\n`));
  server.listen(3009, () => process.send("listening on port 3009")); // they share one port
}
