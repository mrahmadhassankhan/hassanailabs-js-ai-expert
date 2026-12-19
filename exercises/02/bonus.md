# Bonus exercise 2: a least-recently-used cache

Change the cache so that reading an item with `get` also makes it the newest (delete it and set it again). Then the
cache forgets the item that was used least recently, not the one added first. Print which keys are left after a few
`set` and `get` calls, and run it with `node --expose-gc` to print `process.memoryUsage().heapUsed` before and after
filling it with 100,000 items.
A solution is in `bonus-solution.js`.
