// Starts the practice server, runs one example, then stops the server. Run: node run.js stream.js
import { server } from "./fake-gemini.js";

await import(`./${process.argv[2]}`);
server.closeAllConnections();
server.close();
