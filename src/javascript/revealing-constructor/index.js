import { isMain } from "../../_shared/demo.js";
/**
 * Revealing Constructor
 *
 * Used in Promises and EventTargets: the constructor receives an
 * executor function with powers (resolve/reject) that the external consumer does not have.
 */

export class Task {
  constructor(executor) {
    this.status = "pending";
    this.result = undefined;

    const resolve = (value) => {
      if (this.status !== "pending") return;
      this.status = "done";
      this.result = value;
    };

    const reject = (reason) => {
      if (this.status !== "pending") return;
      this.status = "failed";
      this.result = reason;
    };

    executor(resolve, reject);
  }
}

export function demo() {
  const task = new Task((resolve, reject) => {
    const ok = true;
    if (ok) resolve("file processed");
    else reject(new Error("failed"));
  });

  console.log(task.status, task.result);

  const locked = new Task((resolve) => resolve("internal"));
  console.log("consumer has no resolve:", typeof locked.resolve);
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
