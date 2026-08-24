# Revealing Constructor

**Category:** JavaScript (Promises)

The constructor "reveals" privileged capabilities (`resolve`/`reject`) only to the executor. The public object cannot complete itself later.

## When to use

- Promises, streams, resource handles that the consumer must not resolve.

## How to run

```bash
node src/javascript/revealing-constructor/index.js
```
