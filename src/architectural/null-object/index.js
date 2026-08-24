import { isMain } from "../../_shared/demo.js";
/**
 * Null Object
 *
 * Replaces `null` with an object that implements the same interface
 * with a "do nothing" behavior. Removes defensive ifs.
 */

export class ConsoleLogger {
  info(message) {
    console.log("[info]", message);
  }
}

export class NullLogger {
  info() {
    /* intentional silence */
  }
}

export class Checkout {
  constructor(logger) {
    this.logger = logger ?? new NullLogger();
  }

  pay() {
    this.logger.info("charge started");
    return "paid";
  }
}

export function demo() {
  console.log("with logger:");
  new Checkout(new ConsoleLogger()).pay();

  console.log("without logger (null object, no crash and no if):");
  console.log(new Checkout(null).pay());
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
