type Reply =
  | { type: "text"; text: string }
  | { type: "tool"; name: string; args: Record<string, unknown> };

function show(reply: Reply): string {
  switch (reply.type) {
    case "text":
      return reply.text; // here TypeScript knows it is a text reply
    case "tool":
      return `call ${reply.name}(${JSON.stringify(reply.args)})`;
    default: {
      const unhandled: never = reply; // a compile error if a new kind is not handled
      return unhandled;
    }
  }
}

function size(value: string | number | null): number {
  if (value === null) return 0;
  if (typeof value === "string") return value.length; // narrowed to string
  return value;                                       // only number is left
}

console.log(show({ type: "tool", name: "weather", args: { city: "Lahore" } }));
console.log(size("hello"), size(42), size(null));
