# Bonus exercise 14: a signed cookie

Write `sign(value, secret)`, which returns `value + "." + signature`, where the signature is an HMAC-SHA256 of the
value in base64url (use `createHmac` from `node:crypto`). Then write `verify(cookie, secret)`, which returns the
value when the signature is right and `null` when anything was changed. Compare signatures with
`timingSafeEqual`. A solution is in `bonus-solution.js`.
