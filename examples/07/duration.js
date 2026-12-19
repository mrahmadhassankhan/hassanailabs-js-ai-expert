// Newest: format a length of time, like "1 hr, 30 min".
const format = new Intl.DurationFormat("en", { style: "short" });
console.log(format.format({ hours: 1, minutes: 30 }));
