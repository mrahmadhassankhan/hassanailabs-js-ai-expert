// Composition over inheritance: build objects from small abilities.
const canChat = (state) => ({ say: (text) => `${state.name}: ${text}` });
const canRemember = (state) => ({
  remember: (fact) => state.memory.push(fact),
  recall: () => state.memory.join(", "),
});
const canUseTools = (state) => ({ tools: () => Object.keys(state.tools) });

function createAgent(name, tools = {}) {
  const state = { name, memory: [], tools };
  return { ...canChat(state), ...canRemember(state), ...canUseTools(state) };
}

const helper = createAgent("Helper", { weather: () => "sunny" });
helper.remember("likes tea");
console.log(helper.say("hi"), "|", helper.recall(), "|", helper.tools());

const greeter = canChat({ name: "Greeter" }); // only the one ability it needs
console.log(greeter.say("hello"));
