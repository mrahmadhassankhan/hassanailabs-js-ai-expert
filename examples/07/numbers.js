const n = 1234567.891;

console.log(new Intl.NumberFormat("en-US").format(n));
console.log(new Intl.NumberFormat("de-DE").format(n));
console.log(new Intl.NumberFormat("en-IN").format(n)); // lakh grouping

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const yen = new Intl.NumberFormat("ja-JP", { style: "currency", currency: "JPY" });
console.log(money.format(19.5), yen.format(1950));

console.log(new Intl.NumberFormat("en", { notation: "compact" }).format(2_500_000));
console.log(new Intl.NumberFormat("en", { style: "percent" }).format(0.873));
console.log(new Intl.NumberFormat("en", { style: "unit", unit: "kilobyte" }).format(512));
