import { isMain } from "../../_shared/demo.js";
/**
 * Middleware (onion / Express-style)
 *
 * Each function receives (ctx, next). It can run code before and after
 * calling next(), forming an "onion".
 */

export function compose(middlewares) {
  return function run(ctx) {
    let index = -1;

    function dispatch(i) {
      if (i <= index) {
        return Promise.reject(new Error("next() called twice"));
      }
      index = i;
      const fn = middlewares[i];
      if (!fn) return Promise.resolve();
      return Promise.resolve(fn(ctx, () => dispatch(i + 1)));
    }

    return dispatch(0);
  };
}

export function logger(ctx, next) {
  const start = Date.now();
  ctx.log.push("logger:in");
  return next().then(() => {
    ctx.log.push(`logger:out ${Date.now() - start}ms`);
  });
}

export function auth(ctx, next) {
  if (!ctx.user) {
    ctx.status = 401;
    ctx.log.push("auth:blocked");
    return;
  }
  ctx.log.push("auth:ok");
  return next();
}

export function handler(ctx, next) {
  ctx.status = 200;
  ctx.body = `hello ${ctx.user}`;
  ctx.log.push("handler");
  return next();
}

export async function demo() {
  const app = compose([logger, auth, handler]);

  const ok = { user: "Ana", log: [] };
  await app(ok);
  console.log("authorized:", ok);

  const blocked = { user: null, log: [] };
  await app(blocked);
  console.log("blocked:", blocked);
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
