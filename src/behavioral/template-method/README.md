# Template Method

**Category:** Behavioral

The base class fixes the order of steps (`generate` = header + body + footer). Subclasses fill in the gaps.

## When to use

- Pipelines that only vary in the middle: reports, parsers, ETL, integration tests.

## How to run

```bash
node src/behavioral/template-method/index.js
```
