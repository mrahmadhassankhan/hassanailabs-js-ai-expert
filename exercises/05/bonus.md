# Bonus exercise 5: a Temperature that converts itself

Write a class `Temperature` that stores degrees Celsius. Give it a `[Symbol.toPrimitive](hint)` method: as a number
it is the Celsius value, as a string it is like `"21.5°C"`. Give it a `[Symbol.toStringTag]` of `"Temperature"`, and
a `[Symbol.dispose]()` method that prints `"sensor closed"`. Print `` `${t}` ``, `t + 1`, `t > 20`, and
`Object.prototype.toString.call(t)`, then call the dispose method in a `finally` block, the way `using` would.
A solution is in `bonus-solution.js`.
