# Exercise 10 explained

**Server-sent events (SSE)** are plain text over a normal HTTP response with the type `text/event-stream`. Each
event is a few `field: value` lines and ends with an empty line. That empty line is how the reader knows one event
is complete, which is why `formatEvent` must end with `\n\n` and why `parseEvents` splits on it. Gemini's streaming
endpoint sends its answer in this format.

**WebSockets** keep one connection open in both directions. The `ws` package's server keeps every open socket in
`server.clients`, so a chat room is a loop that skips the sender.

Which one to choose:

- **WebSocket**: both sides talk often (chat, games, live editing).
- **SSE**: only the server talks (streamed AI answers, notifications). Plain HTTP, and `EventSource` reconnects by
  itself.
- **Polling**: updates are rare, or the setup must stay very simple.

Another way for `parseEvents`, with a regular expression for each line:

```js
for (const [, field, value] of block.matchAll(/^(\w+): (.*)$/gm)) { ... }
```
