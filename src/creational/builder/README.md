# Builder

**Category:** Creational

Separates the construction of a complex object from its representation, so the same process can produce different results.

## When to use

- Objects with many optional parameters (avoids telescoping constructors).
- Fluent APIs (`builder.method().url().json().build()`).

## How to run

```bash
node src/creational/builder/index.js
```
