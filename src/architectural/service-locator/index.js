import { isMain } from "../../_shared/demo.js";
/**
 * Service Locator
 *
 * A directory of services. The client asks "give me the Logger".
 * It works, but it hides dependencies — explicit DI is usually better.
 */

export class ServiceLocator {
  constructor() {
    this.services = new Map();
  }

  set(name, service) {
    this.services.set(name, service);
  }

  get(name) {
    if (!this.services.has(name)) {
      throw new Error(`missing service: ${name}`);
    }
    return this.services.get(name);
  }
}

export const locator = new ServiceLocator();

export class OrderService {
  checkout(id) {
    const logger = locator.get("logger");
    const payments = locator.get("payments");
    logger.info(`checkout ${id}`);
    return payments.charge(id, 99);
  }
}

export function demo() {
  locator.set("logger", { info: (msg) => console.log("[locator]", msg) });
  locator.set("payments", { charge: (id, amount) => `charged order ${id}: $${amount}` });

  console.log(new OrderService().checkout(7));
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
