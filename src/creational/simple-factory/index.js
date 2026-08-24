import { isMain } from "../../_shared/demo.js";
/**
 * Simple Factory
 *
 * Not part of GoF, but the most common "factory" in day-to-day code:
 * a function/class that hides which concrete type to instantiate.
 */

export class PixPayment {
  pay(amount) {
    return `PIX charge of $${amount.toFixed(2)} generated`;
  }
}

export class CreditCardPayment {
  pay(amount) {
    return `Card charged $${amount.toFixed(2)}`;
  }
}

export class BankTransferPayment {
  pay(amount) {
    return `Bank transfer of $${amount.toFixed(2)} issued`;
  }
}

export function createPayment(method) {
  switch (method) {
    case "pix":
      return new PixPayment();
    case "credit_card":
      return new CreditCardPayment();
    case "bank_transfer":
      return new BankTransferPayment();
    default:
      throw new Error(`unknown payment method: ${method}`);
  }
}

export function demo() {
  for (const method of ["pix", "credit_card", "bank_transfer"]) {
    const payment = createPayment(method);
    console.log(payment.pay(129.9));
  }
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
