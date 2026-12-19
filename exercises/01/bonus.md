# Bonus exercise 1: a tiny event loop of your own

Write `miniLoop()` that has two arrays, `tasks` and `microtasks`, and two functions to add to them. It runs the
first task, then every microtask (including microtasks added by microtasks), then the next task, until both are
empty. Queue a few jobs that print, and check that the order matches what the real event loop does.
A solution is in `bonus-solution.js`.
