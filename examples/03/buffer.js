const buffer = new ArrayBuffer(8, { maxByteLength: 16 }); // raw memory, resizable
const view = new DataView(buffer);

view.setUint16(0, 258);                    // big-endian by default
console.log(new Uint8Array(buffer, 0, 2));  // [1, 2]
view.setUint16(2, 258, true);               // little-endian
console.log(new Uint8Array(buffer, 2, 2));  // [2, 1]

buffer.resize(16);
console.log("resized to", buffer.byteLength);

const moved = buffer.transfer();            // hand the memory to a new buffer
console.log("old", buffer.byteLength, "new", moved.byteLength, "detached:", buffer.detached);
