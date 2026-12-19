# Exercise 8 explained

A **stream** hands you data a piece (a chunk) at a time, so a 10 GB file or a long AI answer never has to fit in
memory, and you can start working before the end arrives.

- A **Transform** is a stream in the middle: it gets a chunk, changes it, and passes it on with `callback`.
- **readline** over a read stream gives the file **line by line**. Memory stays flat however big the file is.
  `split("\n")` on a file that ends with a newline also counts one empty line too many.
- **pipeline** connects streams, passes errors to one place, closes everything at the end, and respects
  **backpressure**: if the writer is slow, the reader waits.
- **Web streams** (`ReadableStream`, `TransformStream`, `TextDecoderStream`) are the browser's version, and what
  `fetch` gives you as `response.body`. They are async iterable in Node, so `for await` reads them.

Another way for `toText`, with no loop: `return new Response(stream).text();`. And another way for `upper`, with
the newer stream helpers: `Readable.from(...).map((chunk) => chunk.toString().toUpperCase())`.
