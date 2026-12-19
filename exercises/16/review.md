# Review: lessons 13 to 16

Try each question before you read the answer.

1. **What does dependency injection make easier?**
   Testing. A class or function that gets its model, store or clock from outside can get fakes in a test, so the
   test needs no network and gives the same result on every run.
2. **Why use a placeholder like `?` in a SQL query instead of building the string?**
   The database treats the value as data, never as SQL, so an input like `' OR 1=1 --` cannot change the query.
   That stops SQL injection.
3. **Why does a production AI app stream its answers?**
   The user reads the first words at once, instead of staring at nothing until the whole answer is ready.
4. **What should a client do when it gets a 429?**
   Wait and try again, with a wait that grows each time (exponential backoff, best with some random jitter), and
   use the `Retry-After` header when the server sends one.
5. **Where does the API key of a Cloudflare Worker live?**
   In a secret, set with `npx wrangler secret put`. The Worker reads it from `env`. It is never in the code,
   in `wrangler.toml`, or in the repo.
