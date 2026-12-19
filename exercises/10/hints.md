# Exercise 10 hints

1. Turn objects into text first: `typeof data === "string" ? data : JSON.stringify(data)`. Build the string one line
   at a time: `event: ...\n` if there is an event, `id: ...\n` if there is an id, then one `data: ...\n` for every
   line of `text.split("\n")`, and finally one more `\n`.
2. `text.split("\n\n")` gives one block per event (drop empty blocks). In each block, look at each line: a line
   that starts with `"event: "` sets the name, and each `"data: "` line adds to a list. Join the list with `"\n"`.
3. `server.clients` is a Set of every connected socket. In the message handler, loop over it and send to every
   `client` that is not `socket`.
