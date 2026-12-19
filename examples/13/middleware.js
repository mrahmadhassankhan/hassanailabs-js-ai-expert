// A middleware chain, like Express: each step does its work, then calls next().
function compose(steps) {
  return (ctx) => {
    const run = (i) => (i < steps.length ? steps[i](ctx, () => run(i + 1)) : undefined);
    return run(0);
  };
}

const log = async (ctx, next) => {
  console.log("start", ctx.path);
  await next();
  console.log("end", ctx.path, ctx.status);
};
const auth = async (ctx, next) => {
  if (!ctx.user) return void (ctx.status = 401); // stop here: next() is never called
  await next();
};
const handler = async (ctx) => {
  ctx.status = 200;
  ctx.body = `hello ${ctx.user}`;
};

const app = compose([log, auth, handler]);
await app({ path: "/chat", user: "sara" });
await app({ path: "/chat" });
