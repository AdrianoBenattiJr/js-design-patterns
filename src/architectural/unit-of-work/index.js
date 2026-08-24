import { isMain } from "../../_shared/demo.js";
/**
 * Unit of Work
 *
 * Groups several changes and commits them or rolls them back
 * as a logical transaction.
 */

export class UnitOfWork {
  constructor(store) {
    this.store = store;
    this.identity = new Map(store.entries());
    this.newItems = new Map();
    this.dirty = new Map();
    this.removed = new Set();
  }

  get(id) {
    if (this.removed.has(id)) return null;
    return this.dirty.get(id) ?? this.newItems.get(id) ?? this.identity.get(id) ?? null;
  }

  insert(entity) {
    this.newItems.set(entity.id, entity);
  }

  update(entity) {
    this.dirty.set(entity.id, entity);
  }

  delete(id) {
    this.removed.add(id);
    this.newItems.delete(id);
    this.dirty.delete(id);
  }

  commit() {
    for (const id of this.removed) {
      this.store.delete(id);
    }
    for (const [id, entity] of this.newItems) {
      this.store.set(id, entity);
    }
    for (const [id, entity] of this.dirty) {
      this.store.set(id, entity);
    }
    this.newItems.clear();
    this.dirty.clear();
    this.removed.clear();
    this.identity = new Map(this.store.entries());
  }

  rollback() {
    this.newItems.clear();
    this.dirty.clear();
    this.removed.clear();
  }
}

export function demo() {
  const store = new Map([[1, { id: 1, name: "Ana" }]]);
  const uow = new UnitOfWork(store);

  uow.insert({ id: 2, name: "Bruno" });
  uow.update({ id: 1, name: "Ana Clara" });
  console.log("before commit, store:", [...store.values()]);
  uow.commit();
  console.log("after commit:", [...store.values()]);

  uow.delete(2);
  console.log("get 2 (not committed yet):", uow.get(2));
  uow.rollback();
  console.log("after rollback, store:", [...store.values()]);
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
