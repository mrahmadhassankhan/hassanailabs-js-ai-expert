// Node 24+ and new browsers: 16-bit floats, half the size of a Float32Array.
const weights = new Float16Array([0.1, 0.2, 65504]);
console.log(weights, Math.f16round(0.1));
