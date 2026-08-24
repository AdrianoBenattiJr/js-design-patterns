# Service Locator

**Category:** Architectural

A global "catalog" of services. It is DI's cousin anti-pattern: convenient, but `OrderService` hides that it needs a logger and payments.

## How to run

```bash
node src/architectural/service-locator/index.js
```
