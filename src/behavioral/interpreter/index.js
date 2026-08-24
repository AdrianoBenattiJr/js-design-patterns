import { isMain } from "../../_shared/demo.js";
/**
 * Interpreter
 *
 * Defines a simple grammar and an interpreter for it.
 * Each grammar rule becomes a class (expression tree).
 */

export class NumberExpr {
  constructor(value) {
    this.value = value;
  }

  interpret() {
    return this.value;
  }
}

export class AddExpr {
  constructor(left, right) {
    this.left = left;
    this.right = right;
  }

  interpret() {
    return this.left.interpret() + this.right.interpret();
  }
}

export class MulExpr {
  constructor(left, right) {
    this.left = left;
    this.right = right;
  }

  interpret() {
    return this.left.interpret() * this.right.interpret();
  }
}

export function parseSimple(tokens) {
  // Minimal grammar: N + N * N (no fancy precedence; * is applied left-to-right here)
  const values = tokens.filter((t) => t !== "+" && t !== "*").map(Number);
  const ops = tokens.filter((t) => t === "+" || t === "*");

  let expr = new NumberExpr(values[0]);
  for (let i = 0; i < ops.length; i += 1) {
    const next = new NumberExpr(values[i + 1]);
    expr = ops[i] === "*" ? new MulExpr(expr, next) : new AddExpr(expr, next);
  }
  return expr;
}

export function demo() {
  const expr = new AddExpr(
    new NumberExpr(2),
    new MulExpr(new NumberExpr(3), new NumberExpr(4))
  );
  console.log("2 + (3 * 4) =", expr.interpret());

  const parsed = parseSimple(["10", "+", "5", "*", "2"]);
  console.log("10 + 5 * 2 (left assoc.) =", parsed.interpret());
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
