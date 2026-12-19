// Task 01 · Kill the anys in the cart  [Easy]
// Practises: chapters 2, 4, 5, 6 of the TypeScript notes
//
// A teammate wrote the checkout total in a hurry and typed everything as any. It works, but
// nothing protects it: a price sent as a string or a coupon without a discount compiles fine. Give
// it real types without changing the logic.
//
// Requirements:
//  - CartItem has courseId (string), price (number) and quantity (number).
//  - Coupon has code (string) and percentOff (number).
//  - cartTotal takes an array of CartItem and an optional Coupon, and returns a number.
//  - No any left anywhere in the file, including inside the reduce callback.
//
// Done when: `npx tsc --noEmit` shows no errors for this file AND
//            `npx tsx tasks/01-cart-total.ts` prints only ✅

import assert from "node:assert/strict";
import { check, type Equal, type Expect } from "./_check.js";

// TODO: describe one item in the cart
export type CartItem = any;

// TODO: describe a coupon
export type Coupon = any;

// TODO: replace every `any` below. Keep the logic the same.
export function cartTotal(items: any, coupon?: any): any {
  const subtotal = items.reduce((sum: any, item: any) => sum + item.price * item.quantity, 0);
  if (coupon === undefined) return subtotal;
  return subtotal - (subtotal * coupon.percentOff) / 100;
}

// ─────────────── Tests: don't edit below this line ───────────────

type _types = [
  Expect<Equal<CartItem, { courseId: string; price: number; quantity: number }>>,
  Expect<Equal<Coupon, { code: string; percentOff: number }>>,
  Expect<Equal<ReturnType<typeof cartTotal>, number>>,
];

// Each line below must be a type error. (This function never runs; it only exists for the compiler.)
function mustNotCompile() {
  // @ts-expect-error price must be a number
  cartTotal([{ courseId: "c_1", price: "499", quantity: 1 }]);
  // @ts-expect-error a coupon needs percentOff
  cartTotal([], { code: "KODR50" });
}

await check("adds price × quantity", () => {
  assert.equal(cartTotal([{ courseId: "c_1", price: 499, quantity: 2 }, { courseId: "c_2", price: 1000, quantity: 1 }]), 1998);
});
await check("applies the coupon", () => {
  assert.equal(cartTotal([{ courseId: "c_1", price: 1000, quantity: 1 }], { code: "KODR50", percentOff: 50 }), 500);
});
