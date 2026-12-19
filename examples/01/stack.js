function makeReply() {
  return formatReply("hi");
}
function formatReply(text) {
  return shout(text);
}
function shout(text) {
  console.log(new Error("where am I?").stack);
  return text.toUpperCase();
}
makeReply();
