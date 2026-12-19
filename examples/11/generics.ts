function first<T>(items: T[]): T | undefined {
  return items[0];
}
const n = first([3, 1, 2]);  // T is number, so n is number | undefined
const s = first(["a", "b"]); // T is string

function byId<T extends { id: string }>(items: T[], id: string): T | undefined {
  return items.find((item) => item.id === id); // allowed: every T has an id
}

class Store<K, V> {
  #map = new Map<K, V>();
  set(key: K, value: V): this {
    this.#map.set(key, value);
    return this;
  }
  get(key: K): V | undefined {
    return this.#map.get(key);
  }
}

const models = new Store<string, number>().set("gemini", 1);
console.log(n, s, byId([{ id: "a", name: "Ali" }], "a"), models.get("gemini"));
