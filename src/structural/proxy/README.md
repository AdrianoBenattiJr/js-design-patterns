# Proxy

**Category:** Structural

A substitute object controls access to the real one: cache, lazy loading, permission, logging, remote call.

## When to use

- Expensive resources (video, image, DB).
- Access control or virtualization of a remote service.

## In JavaScript

`new Proxy(target, handlers)` is the language-native version for intercepting get/set/apply.

## How to run

```bash
node src/structural/proxy/index.js
```
