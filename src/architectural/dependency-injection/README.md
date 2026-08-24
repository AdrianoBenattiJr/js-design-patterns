# Dependency Injection

**Category:** Architectural

The service does not `new Mailer()` internally: it receives the mailer ready-made. Tests inject a fake; production injects the real one.

## How to run

```bash
node src/architectural/dependency-injection/index.js
```
