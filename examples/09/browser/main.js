// In a browser page (not Node): a Web Worker keeps the page smooth during heavy work.
const worker = new Worker(new URL("./worker.js", import.meta.url), { type: "module" });

worker.postMessage({ text: "a very long document to count, pasted by the user" });
worker.onmessage = (event) => console.log("words:", event.data);
