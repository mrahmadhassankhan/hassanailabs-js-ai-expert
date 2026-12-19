# Review: lessons 9 to 12

Try each question before you read the answer.

1. **Why run a slow calculation in a worker thread?**
   JavaScript runs your code on one main thread. A long calculation there blocks the event loop, so nothing else
   (timers, requests, clicks) can run. A worker runs it on another thread and sends back the answer.
2. **When are server-sent events a better choice than a WebSocket?**
   When only the server sends, for example a streamed AI answer or notifications. They are plain HTTP, and the
   browser reconnects by itself. A WebSocket is for when both sides talk often.
3. **Does Node check your types when it runs a `.ts` file?**
   No. Node only strips the types away. `tsc` (or your editor) checks them, so run `tsc` before you commit.
4. **What is narrowing?**
   Checking something, like `typeof value === "string"` or `reply.type === "text"`, so that TypeScript knows which
   kind of a union you have from that point on.
5. **Why must a secret never start with `VITE_`?**
   Vite copies every `VITE_` value into the bundle that every visitor downloads. Secrets stay on a server.
