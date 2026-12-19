export function countWords(text) {
  return text.trim().split(/\s+/).length;
}

export function neverImported(text) {
  return `this function is not used anywhere: ${text}`;
}
