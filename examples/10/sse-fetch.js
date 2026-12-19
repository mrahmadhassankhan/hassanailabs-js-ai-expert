// EventSource can only GET. For a POST (like a streamed AI answer), read the stream yourself.
const response = await fetch("http://localhost:3011/events");
const text = response.body.pipeThrough(new TextDecoderStream());

let buffer = "";
for await (const chunk of text) {
  buffer += chunk;
  const events = buffer.split("\n\n");
  buffer = events.pop(); // keep an unfinished event for the next chunk
  for (const event of events) {
    const data = event.split("\n").find((line) => line.startsWith("data: "))?.slice(6);
    console.log("event data:", data);
  }
}
