# Exercise 8 hints

1. `new Transform({ transform(chunk, encoding, callback) { ... } })`. A chunk arrives as a Buffer: call
   `chunk.toString()`, upper-case it, and pass it on with `callback(null, result)`.
2. `createInterface({ input: createReadStream(path), crlfDelay: Infinity })` from `node:readline` gives an async
   iterable of lines. Count them with `for await`. It also handles the newline at the end of the file correctly,
   which `split("\n")` does not.
3. `await pipeline(createReadStream(src), createGzip(), createWriteStream(dest))`. `pipeline` comes from
   `node:stream/promises`, `createGzip` from `node:zlib`.
4. `stream.pipeThrough(new TextDecoderStream())` turns bytes into strings. Loop over it with `for await` and add
   each chunk to a string.
