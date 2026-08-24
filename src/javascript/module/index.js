import { isMain } from "../../_shared/demo.js";
/**
 * Module Pattern (classic pre-ESM)
 *
 * Encapsulates private state via closure and exposes a public API.
 * Still useful when you want real privacy without #private fields.
 */

export function createCounter(start = 0) {
  let value = start;

  function dump() {
    return value;
  }

  return {
    inc() {
      value += 1;
      return dump();
    },
    dec() {
      value -= 1;
      return dump();
    },
    value: dump,
  };
}

export function demo() {
  const counter = createCounter(10);
  console.log(counter.inc());
  console.log(counter.inc());
  console.log(counter.dec());
  console.log("public API:", Object.keys(counter));
  console.log("internal value is not a property:", counter.value());
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
