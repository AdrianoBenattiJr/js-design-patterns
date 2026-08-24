# Chain of Responsibility

**Category:** Behavioral

A chain of handlers. Each one processes the request or forwards it to the next.

## When to use

- Middleware (Express, Koa), validation, logging, auth, support (L1 → L2 → L3).
- The sender should not know who will handle the request.

## How to run

```bash
node src/behavioral/chain-of-responsibility/index.js
```
