// Strategy: the same job done in different ways, picked while the program runs.
const strategies = {
  short: (text) => `Answer in one sentence: ${text}`,
  steps: (text) => `Answer as numbered steps: ${text}`,
  child: (text) => `Explain it to a 10 year old: ${text}`,
};

function buildPrompt(text, style = "short") {
  const strategy = strategies[style];
  if (!strategy) throw new Error(`Unknown style: ${style}`);
  return strategy(text);
}

console.log(buildPrompt("What is a promise?"));
console.log(buildPrompt("What is a promise?", "steps"));
