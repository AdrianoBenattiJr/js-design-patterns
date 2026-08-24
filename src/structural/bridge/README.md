# Bridge

**Category:** Structural

Splits the **abstraction** (remote control) from the **implementation** (TV, radio) so both can vary without an explosion of subclasses.

## When to use

- Combinations of independent dimensions (platform × feature, driver × API).
- You want to swap the implementation at runtime.

## How to run

```bash
node src/structural/bridge/index.js
```
