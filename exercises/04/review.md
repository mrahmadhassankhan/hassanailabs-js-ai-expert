# Review: lessons 1 to 4

Answer each question first, then read the answer.

1. In what order do these print? `setTimeout(() => log("A"));  Promise.resolve().then(() => log("B"));  log("C");`
   **Answer:** C, B, A. Plain code first, then microtasks (the promise), then the next task (the timer).
2. Why does a timer set for 100 ms sometimes run after 600 ms?
   **Answer:** Something blocked the event loop. A timer only runs when the call stack is empty.
3. A `Map` used as a cache keeps growing. Why doesn't the garbage collector free it?
   **Answer:** The cache still reaches every item. The collector frees only what nothing can reach. Add a size limit.
4. Why is `set.has(x)` faster than `array.includes(x)` for 100,000 items?
   **Answer:** `includes` walks the array (O(n)); `has` jumps to the answer (O(1)).
5. What does `[...gen]` do with a generator that never ends?
   **Answer:** It never finishes, because spread reads every value. Use `.take(n)` or a loop with `break`.
