const base = "http://localhost:3040";

const page = await fetch(base);
console.log("CSP:", page.headers.get("content-security-policy"));
const cookie = page.headers.get("set-cookie");
console.log("cookie flags:", cookie.split("; ").slice(1).join("; "));
const token = /value="([\w-]+)"/.exec(await page.text())[1];
const session = cookie.split(";")[0];

const forged = await fetch(base, { method: "POST", headers: { cookie: session } });
console.log("without the token:", forged.status, await forged.text());

const headers = { cookie: session, "x-csrf-token": token };
const real = await fetch(base, { method: "POST", headers });
console.log("with the token:   ", real.status, await real.text());
