import type { Message } from "./model.ts"; // a type only: removed before it runs
import { MODEL } from "./model.ts";        // a real value: stays

const reply: Message = { role: "model", text: `Hi from ${MODEL}` };
console.log(reply.text);
