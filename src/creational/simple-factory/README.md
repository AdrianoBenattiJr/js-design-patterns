# Simple Factory

**Category:** Creational (not GoF, widely used)

A central function decides which concrete class to create. Simpler than Factory Method and Abstract Factory.

## When to use

- A few known types, and the choice fits in a `switch`/`map`.
- You want to hide `new` from the rest of the code.

## How to run

```bash
node src/creational/simple-factory/index.js
```
