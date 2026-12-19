import { Temporal } from "@js-temporal/polyfill"; // until Temporal is built in

const jan31 = Temporal.PlainDate.from("2026-01-31");
console.log(jan31.add({ months: 1 }).toString()); // clamps to the end of February

const start = Temporal.PlainDate.from("2026-12-18");
console.log(start.until("2027-03-01").toString(), start.dayOfWeek, start.daysInMonth);

const meeting = Temporal.ZonedDateTime.from("2026-03-15T14:30[Asia/Karachi]");
console.log(meeting.withTimeZone("America/New_York").toString());

const length = Temporal.Duration.from({ hours: 1, minutes: 90 });
console.log(length.round({ largestUnit: "hour" }).toString(), length.total("minute"));

const instant = Temporal.Instant.from("2026-03-15T09:30:00Z");
console.log(instant.epochMilliseconds, Temporal.Now.timeZoneId());
