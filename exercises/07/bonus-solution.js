// Bonus 7: chat timestamps. Run: node bonus-solution.js
const timeZone = "UTC";
const day = new Intl.DateTimeFormat("en-CA", { timeZone }); // en-CA writes 2026-03-15, easy to compare
const time = new Intl.DateTimeFormat("en-US", { timeStyle: "short", timeZone });
const short = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone });
const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
const plural = new Intl.PluralRules("en");

export function stamp(date, now) {
  if (day.format(date) === day.format(now)) return time.format(date);
  const yesterday = new Date(now.getTime() - 86_400_000);
  if (day.format(date) === day.format(yesterday)) return rtf.format(-1, "day");
  return short.format(date);
}

export function unread(n) {
  return `${n} new ${plural.select(n) === "one" ? "message" : "messages"}`;
}

const now = new Date("2026-03-15T18:00:00Z");
console.log(stamp(new Date("2026-03-15T09:30:00Z"), now));
console.log(stamp(new Date("2026-03-14T22:00:00Z"), now));
console.log(stamp(new Date("2026-03-02T08:00:00Z"), now));
console.log(unread(1), "|", unread(5));
