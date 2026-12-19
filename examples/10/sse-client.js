// EventSource is built into browsers. Node 22 has it behind a flag: node --experimental-eventsource
const source = new EventSource("http://localhost:3011/events");

source.onmessage = (event) => console.log(`message ${event.lastEventId}:`, event.data);
source.addEventListener("done", (event) => {
  console.log("done:", event.data);
  source.close(); // otherwise EventSource reconnects by itself
});
