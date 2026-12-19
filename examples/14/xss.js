// In a browser, element.innerHTML = text runs the HTML inside text, scripts and all.
// Safe: element.textContent = text never reads HTML. If you must build HTML, escape it.
const replacements = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (char) => replacements[char]);
}

const comment = `<img src="x" onerror="alert(document.cookie)">`; // a "comment" from a user
console.log(`<p>${comment}</p>`);
console.log(`<p>${escapeHtml(comment)}</p>`);
