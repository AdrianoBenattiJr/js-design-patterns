import { isMain } from "../../_shared/demo.js";
/**
 * Revealing Module
 *
 * A variant of the Module Pattern: every function starts private
 * and at the end you "reveal" which ones enter the public API.
 */

export function createStore(initial = {}) {
  const state = { ...initial };

  function get(key) {
    return state[key];
  }

  function set(key, value) {
    state[key] = value;
    return get(key);
  }

  function keys() {
    return Object.keys(state);
  }

  function snapshot() {
    return { ...state };
  }

  return { get, set, keys, snapshot };
}

export function demo() {
  const store = createStore({ theme: "dark" });
  store.set("user", "Ana");
  console.log(store.snapshot());
  console.log("keys:", store.keys());
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
