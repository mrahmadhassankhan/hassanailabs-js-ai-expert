const ticker = {
  async *[Symbol.asyncIterator]() {
    yield "first";
    yield "second";
  },
};
for await (const value of ticker) console.log(value);
