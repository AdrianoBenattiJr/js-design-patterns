import { isMain } from "../../_shared/demo.js";
/**
 * Object Pool
 *
 * Reuses a set of expensive instances (connections, workers, buffers)
 * instead of creating and destroying them all the time.
 */

export class DatabaseConnection {
  constructor(id) {
    this.id = id;
    this.inUse = false;
  }

  query(sql) {
    return `conn#${this.id} ran: ${sql}`;
  }
}

export class ConnectionPool {
  constructor(size = 2) {
    this.available = Array.from({ length: size }, (_, i) => new DatabaseConnection(i + 1));
    this.borrowed = new Set();
  }

  acquire() {
    const conn = this.available.pop();
    if (!conn) {
      throw new Error("pool exhausted");
    }
    conn.inUse = true;
    this.borrowed.add(conn);
    return conn;
  }

  release(conn) {
    if (!this.borrowed.has(conn)) {
      throw new Error("connection does not belong to the pool");
    }
    conn.inUse = false;
    this.borrowed.delete(conn);
    this.available.push(conn);
  }
}

export function demo() {
  const pool = new ConnectionPool(2);
  const a = pool.acquire();
  const b = pool.acquire();

  console.log(a.query("SELECT 1"));
  console.log(b.query("SELECT 2"));

  try {
    pool.acquire();
  } catch (error) {
    console.log("expected:", error.message);
  }

  pool.release(a);
  const c = pool.acquire();
  console.log("reused the same connection?", c === a);
  console.log(c.query("SELECT 3"));
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
