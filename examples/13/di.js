// Dependency injection: the service gets what it needs from outside, instead of creating it.
class ChatService {
  constructor({ model, store, now = () => new Date() }) {
    this.model = model;
    this.store = store;
    this.now = now;
  }

  async ask(text) {
    const answer = await this.model(text);
    this.store.push({ text, answer, at: this.now().toISOString() });
    return answer;
  }
}

// In a test we pass fakes: no network and no real clock.
const fakeModel = async (text) => `echo: ${text}`;
const store = [];
const now = () => new Date("2026-01-01T09:00:00Z");
const service = new ChatService({ model: fakeModel, store, now });
console.log(await service.ask("hi"));
console.log(store);
