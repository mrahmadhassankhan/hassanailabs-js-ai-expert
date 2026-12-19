# Bonus exercise 12: a Vite plugin

A Vite plugin is an object with a `name` and some hooks. Write `banner(text)`, a plugin whose `generateBundle`
hook puts the comment `/* text */` at the top of every JavaScript chunk. Then run Vite's `build()` from code on
`examples/12/app` with `write: false`, and print the first line of the main chunk. A solution is in
`bonus-solution.js`.
