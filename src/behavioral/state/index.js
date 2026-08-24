import { isMain } from "../../_shared/demo.js";
/**
 * State
 *
 * The object changes its behavior when internal state changes,
 * as if it had changed class. Each state is a strategy for the life cycle.
 */

export class Order {
  constructor() {
    this.state = new DraftState(this);
    this.history = [];
  }

  setState(state) {
    this.state = state;
  }

  log(event) {
    this.history.push(`${this.state.name}: ${event}`);
  }

  pay() {
    this.state.pay();
  }

  ship() {
    this.state.ship();
  }

  cancel() {
    this.state.cancel();
  }
}

class DraftState {
  constructor(order) {
    this.order = order;
    this.name = "draft";
  }

  pay() {
    this.order.log("payment approved");
    this.order.setState(new PaidState(this.order));
  }

  ship() {
    this.order.log("cannot ship before payment");
  }

  cancel() {
    this.order.log("canceled");
    this.order.setState(new CanceledState(this.order));
  }
}

class PaidState {
  constructor(order) {
    this.order = order;
    this.name = "paid";
  }

  pay() {
    this.order.log("already paid");
  }

  ship() {
    this.order.log("shipped");
    this.order.setState(new ShippedState(this.order));
  }

  cancel() {
    this.order.log("refunded");
    this.order.setState(new CanceledState(this.order));
  }
}

class ShippedState {
  constructor(order) {
    this.order = order;
    this.name = "shipped";
  }

  pay() {
    this.order.log("already paid");
  }

  ship() {
    this.order.log("already shipped");
  }

  cancel() {
    this.order.log("cannot cancel after shipping");
  }
}

class CanceledState {
  constructor(order) {
    this.order = order;
    this.name = "canceled";
  }

  pay() {
    this.order.log("order canceled");
  }

  ship() {
    this.order.log("order canceled");
  }

  cancel() {
    this.order.log("already canceled");
  }
}

export function demo() {
  const order = new Order();
  order.ship();
  order.pay();
  order.ship();
  order.cancel();
  order.history.forEach((line) => console.log(line));
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
