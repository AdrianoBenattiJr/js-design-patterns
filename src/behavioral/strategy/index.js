import { isMain } from "../../_shared/demo.js";
/**
 * Strategy
 *
 * A family of encapsulated, interchangeable algorithms.
 * The client picks the strategy at runtime.
 */

export class Cart {
  constructor(items, pricing) {
    this.items = items;
    this.pricing = pricing;
  }

  total() {
    const subtotal = this.items.reduce((sum, item) => sum + item.price * item.qty, 0);
    return this.pricing.quote(subtotal);
  }
}

export class RegularPricing {
  quote(subtotal) {
    return subtotal;
  }
}

export class MemberPricing {
  quote(subtotal) {
    return subtotal * 0.9;
  }
}

export class CouponPricing {
  constructor(percent) {
    this.percent = percent;
  }

  quote(subtotal) {
    return subtotal * (1 - this.percent / 100);
  }
}

export function demo() {
  const items = [
    { name: "shirt", price: 80, qty: 1 },
    { name: "cap", price: 40, qty: 2 },
  ];

  const regular = new Cart(items, new RegularPricing());
  const member = new Cart(items, new MemberPricing());
  const coupon = new Cart(items, new CouponPricing(25));

  console.log("regular: $", regular.total());
  console.log("member 10%: $", member.total());
  console.log("coupon 25%: $", coupon.total());
}

if (isMain(import.meta.url)) {
  Promise.resolve(demo()).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
