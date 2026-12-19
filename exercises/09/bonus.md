# Bonus exercise 9: a worker pool

Starting a worker for every job is slow. Write a class `Pool` that starts `size` workers once and reuses them.
`pool.run(data)` returns a promise for the answer. If every worker is busy, the job waits in a queue until one is
free. `pool.close()` ends all the workers. Test it with 8 jobs on a pool of 2, and print which thread answered each
job. A solution is in `bonus-solution.js`.
