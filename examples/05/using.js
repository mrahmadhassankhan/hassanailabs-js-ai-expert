// Node 24+: `using` calls [Symbol.dispose]() when the block ends, even after an error.
function openFile(name) {
  console.log("open", name);
  return { name, [Symbol.dispose]() { console.log("close", name); } };
}
{
  using file = openFile("notes.txt");
  console.log("read", file.name);
}
const stack = new DisposableStack(); // collect several clean ups
stack.defer(() => console.log("clean up"));
stack.dispose();
// For async clean up: `await using db = await connect();` calls [Symbol.asyncDispose]().
