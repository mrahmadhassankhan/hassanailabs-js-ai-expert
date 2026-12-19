// Secrets live in environment values on the server, never in code or in front-end bundles.
const key = process.env.GEMINI_API_KEY;
if (!key) {
  console.error("GEMINI_API_KEY is not set. Copy .env.example to .env and add your key.");
  process.exit(1);
}
console.log("key loaded:", key.slice(0, 4) + "*".repeat(8)); // never log a whole key
