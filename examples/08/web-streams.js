const bytes = new ReadableStream({
  start(controller) {
    const encoder = new TextEncoder();
    for (const word of ["streamed ", "AI ", "answer"]) controller.enqueue(encoder.encode(word));
    controller.close();
  },
});

const upper = new TransformStream({
  transform(chunk, controller) {
    controller.enqueue(chunk.toUpperCase());
  },
});

const text = bytes.pipeThrough(new TextDecoderStream()).pipeThrough(upper);
for await (const chunk of text) console.log("chunk:", chunk);

const body = new Response("fetch bodies are streams too").body; // the same type that fetch gives you
console.log(body instanceof ReadableStream, await new Response(body).text());
