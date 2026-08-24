# Prototype

**Category:** Creational

Creates new objects by **cloning** an existing prototype. In JS this fits the language prototype chain, but the GoF pattern is about an explicit copy (`clone()`).

## When to use

- Creating from a model is cheaper than rebuilding.
- You want variations of an object without coupling the client to the concrete class.

## How to run

```bash
node src/creational/prototype/index.js
```
