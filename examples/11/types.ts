type Role = "user" | "model";                                  // a union of exact strings
type Message = { role: Role; text: string; tokens?: number };  // ? means optional

const history: Message[] = [
  { role: "user", text: "Hi" },
  { role: "model", text: "Hello! How can I help?", tokens: 7 },
];
const pair: [string, number] = ["gemini", 2];                  // a tuple: fixed length and types
const config: Readonly<{ model: string }> = { model: "gemini-2.5-flash" };

function countTokens(list: Message[]): number {
  return list.reduce((sum, message) => sum + (message.tokens ?? 0), 0);
}
console.log(countTokens(history), pair, config.model);
