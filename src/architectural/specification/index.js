import { isMain } from "../../_shared/demo.js";
/**
 * Specification
 *
 * Encapsulates a business rule as a composable object (and/or/not).
 * Useful for complex filters without a giant if.
 */

export class Spec {
  isSatisfiedBy() {
    throw new Error("isSatisfiedBy() must be implemented");
  }

  and(other) {
    return new AndSpec(this, other);
  }

  or(other) {
    return new OrSpec(this, other);
  }

  not() {
    return new NotSpec(this);
  }
}

class AndSpec extends Spec {
  constructor(left, right) {
    super();
    this.left = left;
    this.right = right;
  }

  isSatisfiedBy(candidate) {
    return this.left.isSatisfiedBy(candidate) && this.right.isSatisfiedBy(candidate);
  }
}

class OrSpec extends Spec {
  constructor(left, right) {
    super();
    this.left = left;
    this.right = right;
  }

  isSatisfiedBy(candidate) {
    return this.left.isSatisfiedBy(candidate) || this.right.isSatisfiedBy(candidate);
  }
}

class NotSpec extends Spec {
  constructor(inner) {
    super();
    this.inner = inner;
  }

  isSatisfiedBy(candidate) {
    return !this.inner.isSatisfiedBy(candidate);
  }
}

export class MinPriceSpec extends Spec {
  constructor(min) {
    super();
    this.min = min;
  }

  isSatisfiedBy(product) {
    return product.price >= this.min;
  }
}

export class InStockSpec extends Spec {
  isSatisfiedBy(product) {
    return product.stock > 0;
  }
}

export class CategorySpec extends Spec {
  constructor(category) {
    super();
    this.category = category;
  }

  isSatisfiedBy(product) {
    return product.category === this.category;
  }
}

export function demo() {
  const products = [
    { name: "shirt", price: 80, stock: 3, category: "clothing" },
    { name: "poster", price: 20, stock: 0, category: "decor" },
    { name: "sneakers", price: 250, stock: 1, category: "clothing" },
  ];

  const offer = new MinPriceSpec(50).and(new InStockSpec()).and(new CategorySpec("clothing"));
  const result = products.filter((product) => offer.isSatisfiedBy(product));
  console.log(result.map((product) => product.name));
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
