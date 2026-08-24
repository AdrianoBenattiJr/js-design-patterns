import { isMain } from "../../_shared/demo.js";
/**
 * Proxy
 *
 * Replaces a real object with a substitute that controls access:
 * lazy load, cache, permission, logging, remote call.
 */

export class VideoService {
  load(id) {
    console.log(`(network) downloading video ${id}...`);
    return { id, title: `Lesson ${id}`, bytes: 12_000_000 };
  }
}

export class VideoProxy {
  constructor(service, user) {
    this.service = service;
    this.user = user;
    this.cache = new Map();
  }

  load(id) {
    if (!this.user.premium && id.startsWith("pro-")) {
      throw new Error("premium-only content");
    }

    if (this.cache.has(id)) {
      console.log(`(cache) hit ${id}`);
      return this.cache.get(id);
    }

    const video = this.service.load(id);
    this.cache.set(id, video);
    return video;
  }
}

export function demo() {
  const proxy = new VideoProxy(new VideoService(), { premium: true });
  console.log(proxy.load("js-101").title);
  console.log(proxy.load("js-101").title);

  const free = new VideoProxy(new VideoService(), { premium: false });
  try {
    free.load("pro-patterns");
  } catch (error) {
    console.log("blocked:", error.message);
  }
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
