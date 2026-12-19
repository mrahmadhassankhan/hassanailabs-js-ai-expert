import { randomUUID, createHash, timingSafeEqual } from "node:crypto";

console.log(randomUUID()); // random and unguessable: new on every run
console.log(createHash("sha256").update("hello").digest("hex")); // same input, same hash

const expected = Buffer.from("s3cret-token-123");
const given = Buffer.from("s3cret-token-124");
console.log(timingSafeEqual(expected, given)); // always checks every byte

// Web Crypto, crypto.subtle, works the same in browsers, Node and Cloudflare Workers.
const usage = ["sign", "verify"];
const key = await crypto.subtle.generateKey({ name: "HMAC", hash: "SHA-256" }, false, usage);
const data = new TextEncoder().encode("user=sara");
const signature = await crypto.subtle.sign("HMAC", key, data);
const changed = new TextEncoder().encode("user=admin");
console.log(await crypto.subtle.verify("HMAC", key, signature, data));
console.log(await crypto.subtle.verify("HMAC", key, signature, changed));
