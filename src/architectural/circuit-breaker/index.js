import { isMain } from "../../_shared/demo.js";
/**
 * Circuit Breaker
 *
 * Protects the system against cascading failures. After N errors,
 * it "opens" the circuit and fails fast until the cooldown period.
 */

export class CircuitBreaker {
  constructor(fn, { threshold = 3, cooldown = 100 } = {}) {
    this.fn = fn;
    this.threshold = threshold;
    this.cooldown = cooldown;
    this.failures = 0;
    this.state = "closed";
    this.openedAt = 0;
  }

  async exec(...args) {
    if (this.state === "open") {
      if (Date.now() - this.openedAt >= this.cooldown) {
        this.state = "half-open";
      } else {
        throw new Error("circuit open");
      }
    }

    try {
      const result = await this.fn(...args);
      this.failures = 0;
      this.state = "closed";
      return result;
    } catch (error) {
      this.failures += 1;
      if (this.failures >= this.threshold) {
        this.state = "open";
        this.openedAt = Date.now();
      }
      throw error;
    }
  }
}

export async function demo() {
  let attempts = 0;
  const unstable = async () => {
    attempts += 1;
    if (attempts < 4) throw new Error("service down");
    return "ok";
  };

  const breaker = new CircuitBreaker(unstable, { threshold: 2, cooldown: 30 });

  for (let i = 0; i < 5; i += 1) {
    try {
      const result = await breaker.exec();
      console.log(`attempt ${i + 1}:`, result, "state:", breaker.state);
    } catch (error) {
      console.log(`attempt ${i + 1}:`, error.message, "state:", breaker.state);
    }
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
