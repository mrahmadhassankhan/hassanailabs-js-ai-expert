const when = new Date("2026-03-15T09:30:00Z");

const long = new Intl.DateTimeFormat("en-GB", { dateStyle: "full", timeStyle: "short", timeZone: "Asia/Karachi" });
console.log(long.format(when));

const us = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium", timeStyle: "short", timeZone: "America/New_York",
});
console.log(us.format(when));

console.log(when.toLocaleString("en-US", { timeZone: "UTC" })); // the short way, same options
console.log(when.toLocaleDateString("fr-FR", { weekday: "long", month: "long", day: "numeric" }));
