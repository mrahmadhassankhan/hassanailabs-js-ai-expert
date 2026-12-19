import { EventEmitter } from "node:events";

const chat = new EventEmitter();

function openChatWindow() {
  chat.on("message", (text) => {}); // added every time, never removed
}

for (let i = 0; i < 11; i++) openChatWindow();
console.log("listeners:", chat.listenerCount("message"));
