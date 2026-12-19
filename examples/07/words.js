const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
console.log(rtf.format(-1, "day"), "|", rtf.format(3, "hour"), "|", rtf.format(-2, "week"));

const plural = new Intl.PluralRules("en");
console.log([0, 1, 2].map((n) => `${n} ${plural.select(n) === "one" ? "message" : "messages"}`));

const ordinal = new Intl.PluralRules("en", { type: "ordinal" });
const ends = { one: "st", two: "nd", few: "rd", other: "th" };
console.log([1, 2, 3, 4, 11, 22].map((n) => n + ends[ordinal.select(n)]).join(" "));

const list = new Intl.ListFormat("en", { type: "conjunction" });
console.log(list.format(["Gemini", "Claude", "Llama"]));
console.log(new Intl.ListFormat("en", { type: "disjunction" }).format(["text", "image"]));
