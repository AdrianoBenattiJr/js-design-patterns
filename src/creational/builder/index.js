import { isMain } from "../../_shared/demo.js";
/**
 * Builder
 *
 * Builds complex objects step by step. Allows different representations
 * using the same construction process (fluent API).
 */

export class HttpRequest {
  constructor() {
    this.method = "GET";
    this.url = "";
    this.headers = {};
    this.body = null;
    this.timeout = 5000;
  }
}

export class HttpRequestBuilder {
  constructor() {
    this.request = new HttpRequest();
  }

  method(method) {
    this.request.method = method;
    return this;
  }

  url(url) {
    this.request.url = url;
    return this;
  }

  header(key, value) {
    this.request.headers[key] = value;
    return this;
  }

  json(payload) {
    this.request.headers["Content-Type"] = "application/json";
    this.request.body = JSON.stringify(payload);
    return this;
  }

  timeout(ms) {
    this.request.timeout = ms;
    return this;
  }

  build() {
    if (!this.request.url) {
      throw new Error("url is required");
    }
    return this.request;
  }
}

export function demo() {
  const req = new HttpRequestBuilder()
    .method("POST")
    .url("https://api.example.com/orders")
    .header("Authorization", "Bearer token")
    .json({ product: "shirt", qty: 2 })
    .timeout(8000)
    .build();

  console.log(req);
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
