import { isMain } from "../../_shared/demo.js";
/**
 * Retry
 *
 * Re-runs a failed operation with backoff (exponential).
 * Combines well with Circuit Breaker.
 */

export async function retry(fn, { retries = 3, delay = 20, factor = 2 } = {}) {
  let lastError;
  let wait = delay;

  for (let attempt = 1; attempt <= retries; attempt += 1) {
    try {
      return await fn(attempt);
    } catch (error) {
      lastError = error;
      if (attempt === retries) break;
      await new Promise((resolve) => setTimeout(resolve, wait));
      wait *= factor;
    }
  }

  throw lastError;
}

export async function demo() {
  let n = 0;
  const result = await retry(
    async (attempt) => {
      n += 1;
      console.log("attempt", attempt);
      if (n < 3) throw new Error("failed");
      return "success";
    },
    { retries: 4, delay: 15 }
  );

  console.log(result);
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
