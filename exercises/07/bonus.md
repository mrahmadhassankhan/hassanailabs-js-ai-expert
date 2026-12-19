# Bonus exercise 7: a chat timestamp

Write `stamp(date, now)` for a chat app. If `date` is today, return the time, like `"9:30 AM"`. If it was yesterday,
return `"yesterday"`. Otherwise return a short date, like `"Mar 2"`. Then write `unread(n)` that returns
`"1 new message"` or `"5 new messages"` with `Intl.PluralRules`. Use the time zone `"UTC"` so the answers are the
same on every computer. A solution is in `bonus-solution.js`.
