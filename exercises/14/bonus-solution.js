// Bonus 14: a signed cookie value. Run: node bonus-solution.js
import { createHmac, timingSafeEqual } from "node:crypto";

const signatureOf = (value, secret) => createHmac("sha256", secret).update(value).digest("base64url");

export function sign(value, secret) {
  return `${value}.${signatureOf(value, secret)}`;
}

export function verify(cookie, secret) {
  const dot = cookie.lastIndexOf(".");
  if (dot === -1) return null;
  const value = cookie.slice(0, dot);
  const given = Buffer.from(cookie.slice(dot + 1));
  const expected = Buffer.from(signatureOf(value, secret));
  return given.length === expected.length && timingSafeEqual(given, expected) ? value : null;
}

const secret = "only-the-server-knows-this";
const cookie = sign("user=sara", secret);
console.log(cookie);
console.log(verify(cookie, secret));
console.log(verify(cookie.replace("sara", "admin"), secret));
