# Circuit Breaker

**Category:** Resilience

States: **closed** (normal) → **open** (fail fast) → **half-open** (probe). Avoids hammering a service that is already down.

## How to run

```bash
node src/architectural/circuit-breaker/index.js
```
