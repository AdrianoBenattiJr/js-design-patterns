import { isMain } from "../../_shared/demo.js";
/**
 * Memoization
 *
 * Caches the result of a pure function by argument list.
 * Avoids recomputing expensive work.
 */

export function memoize(fn) {
  const cache = new Map();
  const memoized = function memoized(...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) {
      return cache.get(key);
    }
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };
  return memoized;
}

export function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

export function demo() {
  console.log("naive 20:", fibonacci(20));

  let fib;
  fib = memoize((n) => (n <= 1 ? n : fib(n - 1) + fib(n - 2)));

  console.log("memo 35:", fib(35));
  console.log("second call 35 (cache):", fib(35));
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
