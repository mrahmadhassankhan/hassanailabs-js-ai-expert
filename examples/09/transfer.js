const original = { when: new Date(0), tags: new Map([["model", "gemini"]]), list: [1, 2] };
const copy = structuredClone(original); // a deep copy: Dates, Maps and nested arrays too
copy.list.push(3);
console.log(copy, original.list);

const buffer = new ArrayBuffer(1024 * 1024);
const moved = structuredClone(buffer, { transfer: [buffer] }); // move it instead of copying 1 MB
console.log(buffer.byteLength, moved.byteLength);

try {
  structuredClone({ run() {} });
} catch (error) {
  console.log(error.name + ":", error.message);
}
