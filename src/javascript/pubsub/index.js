import { isMain } from "../../_shared/demo.js";
/**
 * Pub/Sub
 *
 * Decouples producers and consumers through named channels (topics).
 * Unlike classic Observer: the publisher does not know the subscribers.
 */

export class EventBus {
  constructor() {
    this.topics = new Map();
  }

  subscribe(topic, handler) {
    if (!this.topics.has(topic)) {
      this.topics.set(topic, new Set());
    }
    this.topics.get(topic).add(handler);
    return () => this.topics.get(topic)?.delete(handler);
  }

  publish(topic, payload) {
    const handlers = this.topics.get(topic);
    if (!handlers) return 0;
    handlers.forEach((handler) => handler(payload));
    return handlers.size;
  }
}

export function demo() {
  const bus = new EventBus();

  bus.subscribe("order.created", (order) => {
    console.log("email:", `order ${order.id} created`);
  });
  bus.subscribe("order.created", (order) => {
    console.log("inventory:", `reserve ${order.sku}`);
  });
  bus.subscribe("order.canceled", (order) => {
    console.log("finance:", `refund ${order.id}`);
  });

  bus.publish("order.created", { id: 42, sku: "SHIRT" });
  bus.publish("order.canceled", { id: 42 });
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
