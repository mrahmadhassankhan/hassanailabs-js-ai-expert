import { countWords } from "./text.js";

const out = document.querySelector("#out");
const model = import.meta.env.VITE_MODEL;  // VITE_ values are copied into the bundle
const secret = import.meta.env.SECRET_KEY; // other values never are: this is undefined
out.textContent = `${model}: ${countWords("hello from vite")} words (${import.meta.env.MODE})`;
console.log("secret is", secret);

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("/sw.js");
}
