# Exercise 15 explained

These four helpers are the difference between a demo and an app that real people use.

1. **Backoff.** When a service says 429, asking again at once makes things worse. Waiting longer each time gives
   it room. If the server says how long to wait, it knows best, so that value comes first. The cap stops one
   request from waiting forever.
2. **A TTL cache.** The same question often comes again within minutes. A cache saves time and money, and the TTL
   (time to live) makes sure old answers do not stay forever. Passing `now` in is dependency injection from
   lesson 13: the test moves the clock instead of waiting.
3. **Tool results.** The model only asks; your code decides and runs the tool. An unknown name must not crash
   the app, because a model can ask for a tool that does not exist.
4. **Collecting a stream.** Each chunk holds only a small piece of the text. The token count in the last chunk is
   the total for the whole answer.

Another way for part 4: collect the pieces in an array with `push`, and `join("")` once at the end.
