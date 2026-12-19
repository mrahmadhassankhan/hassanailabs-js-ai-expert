# Exercise 3 explained

**Measure first.** `performance.now()` gives milliseconds with fractions, from a clock that never jumps back, so it is
the right tool for timing. `Date.now()` follows the wall clock, which the computer may adjust.

**Big-O.** The starter `hasDuplicates` compares every pair. For 40,000 items that is about 800 million comparisons:
O(n squared). The solution looks at each item once and asks a `Set`, which answers in about the same time however big
it is: O(n) in total. Picking the right data structure beats any small speed trick.

**Memoization** trades memory for time: each answer is computed once and kept. The `Map` lives in a closure, so every
call of the returned function shares it. Only memoize pure functions, whose answer depends only on the argument, and
remember that the cache grows (lesson 2): add a limit for long-running programs.

Another way for `hasDuplicates`, in one line:

```js
export const hasDuplicates = (list) => new Set(list).size !== list.length;
```

It is shorter but always reads the whole list, while the loop stops at the first duplicate.
