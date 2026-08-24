# Object Pool

**Category:** Creational (complements GoF)

Keeps a set of reusable objects to avoid the cost of creating/destroying expensive instances.

## When to use

- Database connections, sockets, workers, audio/network buffers.
- Creation is expensive and demand comes in bursts.

## How to run

```bash
node src/creational/object-pool/index.js
```
