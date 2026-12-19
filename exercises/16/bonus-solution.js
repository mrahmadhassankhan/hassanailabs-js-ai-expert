// Bonus 16: a rate limit per visitor, with one token bucket for each IP. Run: node bonus-solution.js
import { TokenBucket } from "../../examples/15/bucket.js";
import inner from "./solution.js";

const buckets = new Map();

const worker = {
  async fetch(request, env) {
    const ip = request.headers.get("cf-connecting-ip") ?? "unknown";
    if (!buckets.has(ip)) buckets.set(ip, new TokenBucket(3, 1));
    if (!buckets.get(ip).take()) {
      return Response.json({ error: "Too many requests" }, { status: 429, headers: { "retry-after": "1" } });
    }
    return inner.fetch(request, env);
  },
};
export default worker;

// Five quick requests from one visitor, then one from another visitor.
const env = { ask: async (message) => `echo: ${message}` };
const visit = (ip) => new Request("http://localhost/health", { headers: { "cf-connecting-ip": ip } });
for (const ip of ["1.1.1.1", "1.1.1.1", "1.1.1.1", "1.1.1.1", "1.1.1.1", "2.2.2.2"]) {
  const response = await worker.fetch(visit(ip), env);
  console.log(ip, response.status, response.headers.get("retry-after") ?? "");
}
