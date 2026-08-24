import { isMain } from "../../_shared/demo.js";
/**
 * Facade
 *
 * Offers a simple interface to a complex subsystem.
 * The client talks to the facade; the facade orchestrates the internal pieces.
 */

export class Inventory {
  reserve(sku, qty) {
    return `inventory: reserved ${qty}x ${sku}`;
  }
}

export class PaymentGateway {
  charge(card, amount) {
    return `payment: charged $${amount} on card ${card}`;
  }
}

export class Shipping {
  schedule(address) {
    return `shipping: scheduled delivery to ${address}`;
  }
}

export class Mailer {
  send(to, subject) {
    return `email: "${subject}" → ${to}`;
  }
}

export class CheckoutFacade {
  constructor() {
    this.inventory = new Inventory();
    this.payments = new PaymentGateway();
    this.shipping = new Shipping();
    this.mailer = new Mailer();
  }

  placeOrder({ sku, qty, card, amount, address, email }) {
    return [
      this.inventory.reserve(sku, qty),
      this.payments.charge(card, amount),
      this.shipping.schedule(address),
      this.mailer.send(email, "Order confirmed"),
    ];
  }
}

export function demo() {
  const checkout = new CheckoutFacade();
  const logs = checkout.placeOrder({
    sku: "BLACK-SHIRT",
    qty: 1,
    card: "**** 4242",
    amount: 129.9,
    address: "100 Main St",
    email: "ana@example.com",
  });

  logs.forEach((line) => console.log(line));
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
