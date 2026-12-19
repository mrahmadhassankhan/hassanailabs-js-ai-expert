# Bonus exercise 6: an object that saves itself

Write `autoSave(object, save)`. It returns a proxy. Every time a property is set, the proxy calls
`save({ ...target })` with a copy of the whole object, but only if the value really changed. Then use
`Proxy.revocable` to make `autoSaveFor(object, save)` that returns `{ settings, stop }`: after `stop()`, the settings
can no longer be used. Try it with `settings.temperature = 0.4` twice (one save) and then a read after `stop()`.
A solution is in `bonus-solution.js`.
