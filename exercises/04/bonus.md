# Bonus exercise 4: a lazy pipeline

Write three generators that work on any iterable: `mapGen(iterable, fn)`, `filterGen(iterable, test)` and
`takeGen(iterable, n)`. Use them together on a generator of all natural numbers to get the first five numbers whose
square ends in 6, without iterator helpers. Then write the same thing with iterator helpers and compare.
A solution is in `bonus-solution.js`.
