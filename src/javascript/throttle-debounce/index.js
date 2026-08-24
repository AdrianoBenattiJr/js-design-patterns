import { isMain } from "../../_shared/demo.js";
/**
 * Throttle and Debounce
 *
 * Control how often calls happen:
 * - throttle: at most once per window (scroll, resize)
 * - debounce: wait for silence before firing (search, autosave)
 */

export function throttle(fn, wait) {
  let last = 0;
  let timer;

  return function throttled(...args) {
    const now = Date.now();
    const remaining = wait - (now - last);

    if (remaining <= 0) {
      last = now;
      fn.apply(this, args);
    } else {
      clearTimeout(timer);
      timer = setTimeout(() => {
        last = Date.now();
        fn.apply(this, args);
      }, remaining);
    }
  };
}

export function debounce(fn, wait) {
  let timer;

  return function debounced(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), wait);
  };
}

export async function demo() {
  const calls = [];
  const debounced = debounce((n) => calls.push(`debounced:${n}`), 40);
  const throttled = throttle((n) => calls.push(`throttled:${n}`), 40);

  for (let i = 1; i <= 5; i += 1) {
    debounced(i);
    throttled(i);
  }

  await new Promise((resolve) => setTimeout(resolve, 80));
  console.log(calls);
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
