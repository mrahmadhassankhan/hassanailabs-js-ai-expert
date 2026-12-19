function* steps() {
  yield "read the question";
  yield "think";
  return "answer";
}
const it = steps();
console.log(it.next());
console.log(it.next());
console.log(it.next());
console.log(it.next());

function* all() {
  yield "start";
  yield* steps(); // hand over to another generator
  yield "end";
}
console.log([...all()]);
