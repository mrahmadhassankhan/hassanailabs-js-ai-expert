# Run these in examples/16/worker. They need a Cloudflare account, so this lesson only shows them.
npm install --save-dev wrangler          # once: Cloudflare's command line tool
npx wrangler dev                         # run the Worker on your computer, at http://localhost:8787
npx wrangler secret put GEMINI_API_KEY   # paste the key: Cloudflare keeps it encrypted, not in your code
npx wrangler deploy                      # put the Worker on the internet, on a workers.dev address
npx wrangler tail                        # watch the logs of the live Worker
