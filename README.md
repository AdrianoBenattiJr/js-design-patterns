# Design Patterns in JavaScript

A practical catalog of the main **design patterns** in modern JavaScript (ES Modules). Each pattern has an implementation, a runnable example, and a short README in English.

No dependencies. Node.js 18+.

## How to use

```bash
# list every pattern
node scripts/run-all.js --list

# run every example
node scripts/run-all.js

# run a group or a single pattern
node scripts/run-all.js creational
node scripts/run-all.js observer

# or run a file directly
node src/creational/singleton/index.js
```

## Structure

```
src/
  creational/      # how objects are created
  structural/      # how objects connect
  behavioral/      # how objects collaborate
  javascript/      # idiomatic language patterns
  architectural/   # architecture, DDD, and resilience
scripts/
  run-all.js       # demo runner
```

Each pattern folder contains `index.js` (code + `demo()`) and `README.md` (when to use it).

---

## Creational

| Pattern | Idea in one line |
| --- | --- |
| [Singleton](src/creational/singleton) | A single global instance |
| [Simple Factory](src/creational/simple-factory) | A function that decides which class to create |
| [Factory Method](src/creational/factory-method) | Subclasses choose the product |
| [Abstract Factory](src/creational/abstract-factory) | Families of compatible products |
| [Builder](src/creational/builder) | Step-by-step construction (fluent API) |
| [Prototype](src/creational/prototype) | New objects by cloning |
| [Object Pool](src/creational/object-pool) | Reuses expensive instances |
| [Lazy Initialization](src/creational/lazy-initialization) | Creates only on first use |

## Structural (GoF)

| Pattern | Idea in one line |
| --- | --- |
| [Adapter](src/structural/adapter) | Translates an incompatible interface |
| [Bridge](src/structural/bridge) | Splits abstraction from implementation |
| [Composite](src/structural/composite) | Tree: leaf and group share the same contract |
| [Decorator](src/structural/decorator) | Stacks responsibilities at runtime |
| [Facade](src/structural/facade) | A simple API in front of a subsystem |
| [Flyweight](src/structural/flyweight) | Shares state to save memory |
| [Proxy](src/structural/proxy) | Controls access (cache, auth, lazy) |

## Behavioral (GoF)

| Pattern | Idea in one line |
| --- | --- |
| [Chain of Responsibility](src/behavioral/chain-of-responsibility) | A chain of handlers |
| [Command](src/behavioral/command) | A request as an object, with undo |
| [Interpreter](src/behavioral/interpreter) | A mini-grammar as a tree |
| [Iterator](src/behavioral/iterator) | Traverses without exposing the collection |
| [Mediator](src/behavioral/mediator) | Colleagues talk only to the mediator |
| [Memento](src/behavioral/memento) | Snapshot / restore |
| [Observer](src/behavioral/observer) | 1:N, notifies on change |
| [State](src/behavioral/state) | Behavior changes with state |
| [Strategy](src/behavioral/strategy) | Interchangeable algorithms |
| [Template Method](src/behavioral/template-method) | Fixed skeleton, variable steps |
| [Visitor](src/behavioral/visitor) | A new operation without changing the classes |

## JavaScript

| Pattern | Idea in one line |
| --- | --- |
| [Module](src/javascript/module) | Encapsulation via closure |
| [Revealing Module](src/javascript/revealing-module) | Exposes only the public API |
| [Mixin](src/javascript/mixin) | Composes behavior without rigid inheritance |
| [Pub/Sub](src/javascript/pubsub) | Topics: producers do not know consumers |
| [Event Emitter](src/javascript/event-emitter) | `on` / `once` / `emit` |
| [Middleware](src/javascript/middleware) | Onion `(ctx, next)` Express-style |
| [Revealing Constructor](src/javascript/revealing-constructor) | Privileges only in the executor (Promises) |
| [Memoization](src/javascript/memoization) | Cache for a pure function |
| [Throttle / Debounce](src/javascript/throttle-debounce) | Controls bursts of events |
| [Fluent Interface](src/javascript/fluent-interface) | Chaining that reads like a sentence |

## Architectural and resilience

| Pattern | Idea in one line |
| --- | --- |
| [Dependency Injection](src/architectural/dependency-injection) | Dependencies come from outside |
| [Service Locator](src/architectural/service-locator) | A global catalog (use with care) |
| [Null Object](src/architectural/null-object) | An empty object instead of `null` |
| [Registry](src/architectural/registry) | Plugins by key |
| [Repository](src/architectural/repository) | A domain collection, persistence behind it |
| [Unit of Work](src/architectural/unit-of-work) | Logical transaction commit/rollback |
| [Specification](src/architectural/specification) | Composable `and/or/not` rules |
| [MVC](src/architectural/mvc) | Model / View / Controller |
| [Pipeline](src/architectural/pipeline) | `c(b(a(x)))` |
| [Circuit Breaker](src/architectural/circuit-breaker) | Fails fast when a service is down |
| [Retry](src/architectural/retry) | Tries again with backoff |
| [Async Queue](src/architectural/async-queue) | Limited concurrency |

---

## How to study

1. Run the demo.
2. Read the folder `README.md` (when to use / when not to).
3. Compare neighboring patterns: Factory Method vs Abstract Factory, Observer vs Pub/Sub, Strategy vs State, DI vs Service Locator.

## Code conventions

- Modern JavaScript, ESM (`"type": "module"`).
- No libraries — the goal is to see the pattern, not a framework.
- Each file exports the classes/functions and a `demo()`.
- Examples use everyday analogies (checkout, coffee, playlist, orders).

## License

MIT. See [LICENSE](LICENSE).
