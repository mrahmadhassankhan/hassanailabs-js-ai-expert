// Exercise 14: security. Run: node check.js solution.js
import { timingSafeEqual } from "node:crypto";

// 1. findUser(db, name) returns the rows with exactly that name.
//    db is a node:sqlite database with a table users(name, email).
export function findUser(db, name) {
  return db.prepare("SELECT * FROM users WHERE name = ?").all(name);
}

// 2. safeLink(url) returns url when it is an http: or https: address, and "#" otherwise,
//    so a link can never be javascript:...
export function safeLink(url) {
  try {
    const { protocol } = new URL(url);
    return protocol === "http:" || protocol === "https:" ? url : "#";
  } catch {
    return "#"; // not a full address at all
  }
}

// 3. safeMerge(target, source) copies source into target deeply, but skips the keys
//    "__proto__", "constructor" and "prototype".
const BLOCKED = new Set(["__proto__", "constructor", "prototype"]);
const isObject = (value) => typeof value === "object" && value !== null && !Array.isArray(value);

export function safeMerge(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (BLOCKED.has(key)) continue;
    target[key] = isObject(value) ? safeMerge(isObject(target[key]) ? target[key] : {}, value) : value;
  }
  return target;
}

// 4. sameToken(a, b) compares two strings in constant time. Different lengths give false.
export function sameToken(a, b) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}
