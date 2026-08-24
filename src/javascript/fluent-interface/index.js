import { isMain } from "../../_shared/demo.js";
/**
 * Fluent Interface
 *
 * Methods return `this` (or a builder) to allow readable chaining,
 * like a DSL. Related to Builder.
 */

export class QueryBuilder {
  constructor() {
    this._table = "";
    this._select = ["*"];
    this._wheres = [];
    this._limit = null;
  }

  from(table) {
    this._table = table;
    return this;
  }

  select(...columns) {
    this._select = columns;
    return this;
  }

  where(column, op, value) {
    this._wheres.push(`${column} ${op} ${JSON.stringify(value)}`);
    return this;
  }

  limit(n) {
    this._limit = n;
    return this;
  }

  toSQL() {
    let sql = `SELECT ${this._select.join(", ")} FROM ${this._table}`;
    if (this._wheres.length) {
      sql += ` WHERE ${this._wheres.join(" AND ")}`;
    }
    if (this._limit != null) {
      sql += ` LIMIT ${this._limit}`;
    }
    return sql;
  }
}

export function demo() {
  const sql = new QueryBuilder()
    .from("users")
    .select("id", "name")
    .where("active", "=", true)
    .where("role", "=", "admin")
    .limit(10)
    .toSQL();

  console.log(sql);
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
