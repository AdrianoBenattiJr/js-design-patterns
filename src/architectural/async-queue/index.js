import { isMain } from "../../_shared/demo.js";
/**
 * Async Queue (Producer–Consumer)
 *
 * Producers enqueue tasks; a worker processes them with limited concurrency.
 */

export class AsyncQueue {
  constructor(concurrency = 2) {
    this.concurrency = concurrency;
    this.pending = [];
    this.running = 0;
  }

  add(task) {
    return new Promise((resolve, reject) => {
      this.pending.push({ task, resolve, reject });
      this._next();
    });
  }

  async _next() {
    if (this.running >= this.concurrency) return;
    const item = this.pending.shift();
    if (!item) return;

    this.running += 1;
    try {
      item.resolve(await item.task());
    } catch (error) {
      item.reject(error);
    } finally {
      this.running -= 1;
      this._next();
    }
  }
}

export async function demo() {
  const queue = new AsyncQueue(2);
  const started = [];

  const job = (id, ms) => () =>
    new Promise((resolve) => {
      started.push(`start:${id}`);
      setTimeout(() => {
        started.push(`end:${id}`);
        resolve(id);
      }, ms);
    });

  const results = await Promise.all([
    queue.add(job("A", 40)),
    queue.add(job("B", 20)),
    queue.add(job("C", 10)),
  ]);

  console.log("results:", results);
  console.log("order:", started);
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
