import { isMain } from "../../_shared/demo.js";
/**
 * Decorator
 *
 * Attaches extra responsibilities to an object dynamically,
 * without changing the original class. Wrappers that implement the same interface.
 */

export class Coffee {
  cost() {
    return 5;
  }

  description() {
    return "coffee";
  }
}

export class CoffeeDecorator {
  constructor(coffee) {
    this.coffee = coffee;
  }

  cost() {
    return this.coffee.cost();
  }

  description() {
    return this.coffee.description();
  }
}

export class Milk extends CoffeeDecorator {
  cost() {
    return super.cost() + 1.5;
  }

  description() {
    return `${super.description()} + milk`;
  }
}

export class Chocolate extends CoffeeDecorator {
  cost() {
    return super.cost() + 2;
  }

  description() {
    return `${super.description()} + chocolate`;
  }
}

export class WhippedCream extends CoffeeDecorator {
  cost() {
    return super.cost() + 2.5;
  }

  description() {
    return `${super.description()} + whipped cream`;
  }
}

export function demo() {
  let order = new Coffee();
  order = new Milk(order);
  order = new Chocolate(order);
  order = new WhippedCream(order);

  console.log(order.description());
  console.log("total: $", order.cost().toFixed(2));
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
