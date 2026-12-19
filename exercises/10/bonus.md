# Bonus exercise 10: find dead connections

A WebSocket can die without a goodbye (a phone loses signal). Write a server with the `ws` package that sends a
`ping()` to every client every 300 ms and marks it `alive = false`. When a `pong` comes back, set `alive = true`.
At the next round, `terminate()` every client that is still not alive. Test it with one healthy client and one
client that stops reading its socket, so it cannot answer. A solution is in `bonus-solution.js`.
