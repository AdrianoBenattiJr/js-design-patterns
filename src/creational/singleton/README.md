# Singleton

**Category:** Creational

Ensures a class has **only one instance** and provides a global access point to it.

## When to use

- Application config, logger, connection pool, in-memory cache.
- When multiple instances would cause inconsistent state.

## In JavaScript

ES modules (`import`/`export`) are already singletons: the file is evaluated once and exports are shared. The class implementation shows the classic pattern (useful in interviews and in code that needs to reset the instance in tests).

## How to run

```bash
node src/creational/singleton/index.js
```

## Caveat

Singleton hides dependencies and makes testing harder. Prefer dependency injection when the object does not truly need to be global.
