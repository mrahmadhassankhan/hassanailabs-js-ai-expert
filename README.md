# JavaScript for AI: Expert

A free course in 16 video lessons. It starts where the Intermediate course ends: how JavaScript really runs, the
advanced parts of the language, TypeScript and the build tools, security, a production AI app, and a deploy to
Cloudflare Workers. Every lesson has an exercise with an automatic check.

The exercises in this folder are meant to be published as their own repo, named `hassanailabs-js-ai-expert`.

## What you need

- **Node.js 22 or newer**. Check with `node --version`.
- A code editor. The videos use VS Code.
- Run `npm install` once in this folder. It installs the tools that lessons 7, 10, 11 and 12 use: the Temporal
  polyfill, `ws`, TypeScript, Vite, ESLint and Prettier.
- No API key is needed for the exercises or the examples. Lesson 15 uses a practice server with the same shape as the
  Gemini API, and lesson 16 tests the Worker in Node. A Gemini key and a Cloudflare account are only needed if you
  want to deploy your capstone for real.

## The lessons

| Lesson | Topic | Exercise |
|---|---|---|
| 1 | The event loop and microtasks | `exercises/01` |
| 2 | Memory and garbage collection | `exercises/02` |
| 3 | Performance and profiling | `exercises/03` |
| 4 | Generators and iterators, and review of lessons 1 to 4 | `exercises/04` |
| 5 | Symbol, WeakMap, WeakRef and BigInt | `exercises/05` |
| 6 | Proxy and Reflect | `exercises/06` |
| 7 | Intl and Temporal | `exercises/07` |
| 8 | Streams, and review of lessons 5 to 8 | `exercises/08` |
| 9 | Worker threads and Web Workers | `exercises/09` |
| 10 | WebSockets and server-sent events | `exercises/10` |
| 11 | TypeScript | `exercises/11` |
| 12 | Bundlers and tooling, and review of lessons 9 to 12 | `exercises/12` |
| 13 | Design patterns | `exercises/13` |
| 14 | Security | `exercises/14` |
| 15 | A production AI app: streaming, tools, rate limits and caching | `exercises/15` |
| 16 | Deploy to Cloudflare Workers, your capstone, and review of lessons 13 to 16 | `exercises/16` |

The code shown in each video is in `examples/<lesson number>/`, so you can run it yourself. In lesson 15, run an
example with `node run.js stream.js`: it starts the practice server, runs the example and stops the server.

## How to do an exercise

1. Watch the lesson until the "Your turn" card, then pause the video.
2. Open `exercises/<number>/starter.js` and read the comments: each one says what a function must do.
3. In a terminal, go to that folder and run `node check.js`. Every line says PASS or FAIL, and a FAIL says what it
   expected and what it got.
4. Change `starter.js`, save, and run `node check.js` again, until every line says PASS.
5. Then watch the solution in the video, and compare with `solution.js`.

To see all exercises at once, run `npm run check` in this folder. `npm run check -- solution.js` checks the solutions.
Exercises 10 and 11 use packages from npm (`ws`, and `tsc` for the type check), so run `npm install` first.

## When you are stuck

1. Read the FAIL message again: it names the value it wanted.
2. Open `hints.md` in the exercise folder. It has three hints, each one giving away a little more.
3. Still stuck? Read `explanation.md`, which explains the solution and shows another way to write it.
4. Then compare your file with `solution.js` line by line.
5. If an example behaves differently on your computer, check your Node version first. Timings change from run to
   run, so look at how they grow, not at the exact numbers.

Each folder also has `bonus.md`, a harder task with no check, and `bonus-solution.js`. Lessons 4, 8, 12 and 16 add a
`review.md` with questions on the lessons before them.

## Keys and secrets

Never put a key in your code, in a file you commit, or in front-end code. For Node, copy a `.env.example` to `.env`
and run with `node --env-file=.env`. For a Worker, use `npx wrangler secret put GEMINI_API_KEY`, and `.dev.vars` on
your own computer. `.env` and `.dev.vars` are in `.gitignore`.

## What comes next

This course covers 124 of the 518 topics in the full JavaScript list, and with the Beginner and Intermediate courses
you have seen all 518. Next, build and ship your capstone from lesson 16. More free courses are at hassanailabs.com.
