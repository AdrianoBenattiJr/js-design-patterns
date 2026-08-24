import { isMain } from "../../_shared/demo.js";
/**
 * Singleton
 *
 * Guarantees a single global instance and a unique access point to it.
 * In modern JS, an ES module is already a natural singleton (evaluated once).
 * This version shows the classic pattern with a class + a private instance.
 */

let instance;

export class AppConfig {
  constructor(settings = {}) {
    if (instance) {
      return instance;
    }

    this.settings = {
      env: "development",
      apiUrl: "http://localhost:3000",
      ...settings,
    };

    instance = this;
  }

  get(key) {
    return this.settings[key];
  }

  set(key, value) {
    this.settings[key] = value;
  }
}

export function getAppConfig() {
  return instance ?? new AppConfig();
}

export function resetSingletonForTests() {
  instance = undefined;
}

export function demo() {
  const a = new AppConfig({ env: "production" });
  const b = new AppConfig({ env: "staging" });
  const c = getAppConfig();

  console.log("a === b:", a === b);
  console.log("b === c:", b === c);
  console.log("env (single instance):", a.get("env"));
  a.set("apiUrl", "https://api.example.com");
  console.log("apiUrl seen by b:", b.get("apiUrl"));
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
