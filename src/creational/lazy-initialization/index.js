import { isMain } from "../../_shared/demo.js";
/**
 * Lazy Initialization
 *
 * Defers creating an expensive resource until first use.
 * Combines well with Singleton and virtual Proxy.
 */

export class ReportEngine {
  constructor() {
    this._index = null;
  }

  get index() {
    if (!this._index) {
      console.log("building index (expensive)...");
      this._index = { pages: 1200, builtAt: Date.now() };
    }
    return this._index;
  }

  stats() {
    return `indexed pages: ${this.index.pages}`;
  }
}

export function demo() {
  const engine = new ReportEngine();
  console.log("created, no index yet:", engine._index);
  console.log(engine.stats());
  console.log(engine.stats());
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
