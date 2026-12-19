// Polling: ask again and again. Simple, works everywhere, but most answers are "nothing new".
async function waitUntilDone() {
  for (let check = 1; ; check++) {
    const { progress } = await (await fetch("http://localhost:3011/status")).json();
    console.log(`check ${check}: ${progress}%`);
    if (progress >= 100) return;
    await new Promise((resolve) => setTimeout(resolve, 300));
  }
}
await waitUntilDone();
