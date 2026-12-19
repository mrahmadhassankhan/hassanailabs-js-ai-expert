import { setImmediate as nextTurn } from "node:timers/promises";

const tick = setInterval(() => console.log("  the clock still ticks"), 50);

async function countWords(texts) {
  let words = 0;
  for (let i = 0; i < texts.length; i++) {
    words += texts[i].split(" ").length;
    if (i % 200_000 === 0) await nextTurn(); // let other work run
  }
  return words;
}

const texts = Array.from({ length: 1_000_000 }, () => "hello from the event loop");
console.log("words:", await countWords(texts));
clearInterval(tick);
