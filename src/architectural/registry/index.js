import { isMain } from "../../_shared/demo.js";
/**
 * Registry
 *
 * A global (or module-level) catalog of services/strategies identified by key.
 * Useful for plugins and decoupling "who creates" from "who uses".
 */

export class Registry {
  constructor() {
    this.items = new Map();
  }

  register(key, value) {
    this.items.set(key, value);
  }

  resolve(key) {
    if (!this.items.has(key)) {
      throw new Error(`not registered: ${key}`);
    }
    return this.items.get(key);
  }
}

export const formatters = new Registry();
formatters.register("json", (data) => JSON.stringify(data));
formatters.register("csv", (rows) => rows.map((row) => row.join(",")).join("\n"));
formatters.register("upper", (text) => String(text).toUpperCase());

export function demo() {
  console.log(formatters.resolve("json")({ ok: true }));
  console.log(formatters.resolve("csv")([["id", "name"], [1, "Ana"]]));
  console.log(formatters.resolve("upper")("pattern"));
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
