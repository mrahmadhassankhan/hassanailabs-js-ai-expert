const bytes = Buffer.from("héllo", "utf8"); // a Buffer is raw bytes
console.log(bytes, bytes.length, "héllo".length);

console.log(bytes.toString("hex"), bytes.toString("base64"));
console.log(Buffer.byteLength("👍"), Buffer.from("aGk=", "base64").toString());

const whole = Buffer.concat([Buffer.from("AI "), Buffer.from("app")]);
console.log(whole.toString(), whole.subarray(0, 2).toString());
