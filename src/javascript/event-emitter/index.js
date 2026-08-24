import { isMain } from "../../_shared/demo.js";
/**
 * Event Emitter
 *
 * Node.js-style EventEmitter: on / once / off / emit.
 * It is Observer with an idiomatic JS API.
 */

export class EventEmitter {
  constructor() {
    this.events = new Map();
  }

  on(event, handler) {
    if (!this.events.has(event)) {
      this.events.set(event, []);
    }
    this.events.get(event).push(handler);
    return this;
  }

  once(event, handler) {
    const wrap = (...args) => {
      this.off(event, wrap);
      handler(...args);
    };
    return this.on(event, wrap);
  }

  off(event, handler) {
    const list = this.events.get(event) ?? [];
    this.events.set(
      event,
      list.filter((item) => item !== handler)
    );
    return this;
  }

  emit(event, ...args) {
    const list = [...(this.events.get(event) ?? [])];
    list.forEach((handler) => handler(...args));
    return list.length;
  }
}

export function demo() {
  const emitter = new EventEmitter();

  emitter.on("data", (chunk) => console.log("on:", chunk));
  emitter.once("data", (chunk) => console.log("once:", chunk));

  emitter.emit("data", "a");
  emitter.emit("data", "b");
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
