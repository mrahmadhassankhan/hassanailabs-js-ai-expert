// Two services answer in different shapes. An adapter gives the rest of the app one shape.
const fromGemini = {
  candidates: [{ content: { parts: [{ text: "Hi from " }, { text: "Gemini" }] } }],
  usageMetadata: { totalTokenCount: 12 },
};
const fromOther = {
  choices: [{ message: { content: "Hi from another service" } }],
  usage: { total_tokens: 9 },
};

const adapters = {
  gemini: (r) => ({
    text: r.candidates[0].content.parts.map((part) => part.text).join(""),
    tokens: r.usageMetadata.totalTokenCount,
  }),
  other: (r) => ({ text: r.choices[0].message.content, tokens: r.usage.total_tokens }),
};

console.log(adapters.gemini(fromGemini));
console.log(adapters.other(fromOther));
