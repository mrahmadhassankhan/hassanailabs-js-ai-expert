const emoji = "👍🏽";
const graphemes = new Intl.Segmenter("en", { granularity: "grapheme" });
console.log(emoji.length, [...graphemes.segment(emoji)].length); // code units versus what you see

const text = "Hello, world! How are you?";
const words = new Intl.Segmenter("en", { granularity: "word" });
const real = [...words.segment(text)].filter((s) => s.isWordLike).map((s) => s.segment);
console.log(real);

const languages = new Intl.DisplayNames(["en"], { type: "language" });
const regions = new Intl.DisplayNames(["en"], { type: "region" });
console.log(languages.of("ur"), languages.of("ar"), regions.of("PK"), regions.of("JP"));
