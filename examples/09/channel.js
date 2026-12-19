import { MessageChannel, BroadcastChannel } from "node:worker_threads";

const { port1, port2 } = new MessageChannel(); // two connected ends, like a phone line
port2.on("message", (message) => {
  console.log("port2 got:", message);
  port2.close();
});
port1.postMessage({ hello: "from port1" });

const a = new BroadcastChannel("news"); // every channel with the same name hears it
const b = new BroadcastChannel("news");
b.onmessage = (event) => {
  console.log("b got:", event.data);
  a.close();
  b.close();
};
a.postMessage("everyone on news hears this");
