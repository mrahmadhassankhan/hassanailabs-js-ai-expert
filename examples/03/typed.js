const prices = new Float64Array([9.99, 4.5, 12.25]); // fixed length, numbers only
console.log(prices, prices.reduce((a, b) => a + b));

const small = new Int32Array([2_147_483_647]);
small[0] += 1;                                        // 32-bit integers wrap around
console.log(small[0]);

const bytes = new Uint8Array([72, 105, 300]);         // 0 to 255 only: 300 becomes 44
console.log(bytes, new TextDecoder().decode(bytes.subarray(0, 2)));
