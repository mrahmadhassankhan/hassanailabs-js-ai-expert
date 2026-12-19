const id = 12345678901234567890n;
console.log(JSON.stringify({ id: JSON.rawJSON(id.toString()) })); // exact digits, no quotes

const parsed = JSON.parse('{"id": 12345678901234567890}', (key, value, context) =>
  key === "id" ? BigInt(context.source) : value, // the original text, before it became a number
);
console.log(parsed.id);
