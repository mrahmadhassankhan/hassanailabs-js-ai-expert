// Exercise 12: build tools. Run: node check.js
import { createHash } from "node:crypto";
import js from "@eslint/js";

// 1. publicEnv(env) keeps only the values a browser may see: the keys that start with "VITE_".
export function publicEnv(env) {
  return env; // TODO: this sends every secret to the browser
}

// 2. hashedName(file, content) puts the first 8 hex characters of the SHA-256 of the content
//    before the extension: hashedName("main.js", "x") gives "main-2d711642.js".
export function hashedName(file, content) {
  return file; // TODO
}

// 3. lintConfig() returns an ESLint flat config: the recommended rules, plus eqeqeq as an error.
export function lintConfig() {
  return []; // TODO
}
