# Exercise 12 explained

These three small functions are what your build tools do for you every day.

1. **Only `VITE_` values reach the browser.** Vite copies every `import.meta.env.VITE_...` value into the bundle,
   and anyone can read the bundle. Everything else stays on your computer. `publicEnv` is that same filter.
2. **Hashed file names.** The hash comes from the content, so a changed file gets a new name, and an unchanged
   file keeps its old one. That lets the browser cache files forever: a new version is simply a new file name.
3. **Flat config.** ESLint reads an array of config objects, in order. Later objects add to or change earlier ones,
   so the recommended rules come first and your own rules after.

Another way for part 1, with a loop:

```js
const result = {};
for (const [key, value] of Object.entries(env)) {
  if (key.startsWith("VITE_")) result[key] = value;
}
return result;
```
