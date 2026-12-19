// A factory: a function that builds and returns an object.
function createChat({ model = "gemini-2.5-flash" } = {}) {
  const history = []; // private: only the functions below can see it
  return {
    model,
    send(text) {
      history.push({ role: "user", text });
      return `(${model}) you said: ${text}`;
    },
    get size() {
      return history.length;
    },
  };
}

// A singleton: the module keeps one shared instance.
let logger;
function getLogger() {
  logger ??= { lines: [], log(line) { this.lines.push(line); } };
  return logger;
}

const chat = createChat({ model: "gemini-2.5-pro" });
console.log(chat.send("hi"), chat.size, chat.history);
getLogger().log("one");
console.log(getLogger() === getLogger(), getLogger().lines);
