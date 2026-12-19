// Exercise 14: security. Run: node check.js
import { timingSafeEqual } from "node:crypto";

// 1. findUser(db, name) returns the rows with exactly that name.
//    db is a node:sqlite database with a table users(name, email).
export function findUser(db, name) {
  return db.prepare(`SELECT * FROM users WHERE name = '${name}'`).all(); // TODO: injection
}

// 2. safeLink(url) returns url when it is an http: or https: address, and "#" otherwise,
//    so a link can never be javascript:...
export function safeLink(url) {
  return url; // TODO
}

// 3. safeMerge(target, source) copies source into target deeply, but skips the keys
//    "__proto__", "constructor" and "prototype".
export function safeMerge(target, source) {
  return Object.assign(target, source); // TODO: not deep, and not safe
}

// 4. sameToken(a, b) compares two strings in constant time. Different lengths give false.
export function sameToken(a, b) {
  return a === b; // TODO: use timingSafeEqual
}
