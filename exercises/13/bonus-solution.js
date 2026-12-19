// Bonus 13: a tiny store with the observer pattern. Run: node bonus-solution.js
export function createStore(reducer, state) {
  const listeners = new Set();
  return {
    getState: () => state,
    dispatch(action) {
      state = reducer(state, action);
      for (const listener of listeners) listener(state);
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}

function chat(messages, action) {
  if (action.type === "add") return [...messages, action.text];
  if (action.type === "clear") return [];
  return messages;
}

const store = createStore(chat, []);
const stop = store.subscribe((messages) => console.log("now:", messages));
store.dispatch({ type: "add", text: "Hi" });
store.dispatch({ type: "add", text: "How are you?" });
stop();
store.dispatch({ type: "clear" });
console.log("after stop, nobody was told, but the state is:", store.getState());
