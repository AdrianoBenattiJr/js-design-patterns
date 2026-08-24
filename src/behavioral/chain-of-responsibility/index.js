import { isMain } from "../../_shared/demo.js";
/**
 * Chain of Responsibility
 *
 * Chains handlers. Each one decides to process the request or pass it on.
 * Avoids coupling the sender to a specific receiver.
 */

export class Handler {
  setNext(handler) {
    this.next = handler;
    return handler;
  }

  handle(request) {
    if (this.next) {
      return this.next.handle(request);
    }
    return `nobody handled: ${request.type}`;
  }
}

export class AuthHandler extends Handler {
  handle(request) {
    if (!request.token) {
      return "401: missing token";
    }
    return super.handle(request);
  }
}

export class RoleHandler extends Handler {
  handle(request) {
    if (request.role !== "admin") {
      return "403: admin only";
    }
    return super.handle(request);
  }
}

export class RateLimitHandler extends Handler {
  constructor(max = 2) {
    super();
    this.max = max;
    this.count = 0;
  }

  handle(request) {
    this.count += 1;
    if (this.count > this.max) {
      return "429: rate limit";
    }
    return super.handle(request);
  }
}

export class BusinessHandler extends Handler {
  handle(request) {
    return `200: ${request.type} request processed`;
  }
}

export function demo() {
  const auth = new AuthHandler();
  const role = new RoleHandler();
  const limit = new RateLimitHandler(2);
  const business = new BusinessHandler();

  auth.setNext(role).setNext(limit).setNext(business);

  console.log(auth.handle({ type: "refund", token: null, role: "admin" }));
  console.log(auth.handle({ type: "refund", token: "abc", role: "user" }));
  console.log(auth.handle({ type: "refund", token: "abc", role: "admin" }));
  console.log(auth.handle({ type: "refund", token: "abc", role: "admin" }));
  console.log(auth.handle({ type: "refund", token: "abc", role: "admin" }));
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
