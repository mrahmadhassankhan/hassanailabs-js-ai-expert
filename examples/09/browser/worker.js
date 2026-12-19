// Runs on its own thread. `self` is the worker; there is no `document` and no DOM here.
self.onmessage = (event) => {
  const words = event.data.text.split(/\s+/).filter(Boolean).length;
  self.postMessage(words);
};
