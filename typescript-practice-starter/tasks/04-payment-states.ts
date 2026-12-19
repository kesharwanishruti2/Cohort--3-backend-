// Task 04 · Payment states as a discriminated union  [Medium]
// Practises: chapters 7, 8 of the TypeScript notes
//
// Payments move through four states, and each state carries different data: only a paid payment
// has a paymentId, only a failed one has a reason. Model it so impossible payments can't be
// written, then describe each state with an exhaustive switch.
//
// Requirements:
//  - Payment is a union discriminated on status. Every member has orderId (string) and amount
//    (number in rupees).
//  - created: nothing extra. paid: paymentId (string), paidAt (Date). failed: reason (string).
//    refunded: paymentId, refundId (strings).
//  - describePayment returns exactly: Order o_1: waiting for ₹499 · Order o_1: paid (pay_1) ·
//    Order o_1: failed (card declined) · Order o_1: refunded (rfnd_1).
//  - The switch ends with a default that assigns to a never variable.
//  - hasPaymentId returns true for paid and refunded payments.
//
// Done when: `npx tsc --noEmit` shows no errors for this file AND
//            `npx tsx tasks/04-payment-states.ts` prints only ✅

import assert from "node:assert/strict";
import { check, type Equal, type Expect } from "./_check.js";

// TODO 1: model a payment as a union discriminated on `status`
export type Payment = unknown;

// TODO 2: one line per status, using a switch with an exhaustive `never` check
export function describePayment(p: Payment): string {
  throw new Error("TODO");
}

// TODO 3: true only for payments that carry a paymentId
export function hasPaymentId(p: Payment): boolean {
  throw new Error("TODO");
}

// ─────────────── Tests: don't edit below this line ───────────────

type _types = [Expect<Equal<Payment["status"], "created" | "paid" | "failed" | "refunded">>];

const paid: Payment = { status: "paid", orderId: "o_1", amount: 499, paymentId: "pay_1", paidAt: new Date() };
// Each line below must be a type error. (This function never runs; it only exists for the compiler.)
function mustNotCompile() {
  // @ts-expect-error a paid payment must have a paymentId
  const missingId: Payment = { status: "paid", orderId: "o_1", amount: 499, paidAt: new Date() };
  // @ts-expect-error "pending" is not a status
  const badStatus: Payment = { status: "pending", orderId: "o_1", amount: 499 };
  // @ts-expect-error only failed payments have a reason
  const createdWithReason: Payment = { status: "created", orderId: "o_1", amount: 499, reason: "?" };
}

await check("describes every status", () => {
  assert.equal(describePayment({ status: "created", orderId: "o_1", amount: 499 }), "Order o_1: waiting for ₹499");
  assert.equal(describePayment(paid), "Order o_1: paid (pay_1)");
  assert.equal(describePayment({ status: "failed", orderId: "o_1", amount: 499, reason: "card declined" }), "Order o_1: failed (card declined)");
  assert.equal(describePayment({ status: "refunded", orderId: "o_1", amount: 499, paymentId: "pay_1", refundId: "rfnd_1" }), "Order o_1: refunded (rfnd_1)");
});
await check("knows which payments have a paymentId", () => {
  assert.equal(hasPaymentId(paid), true);
  assert.equal(hasPaymentId({ status: "created", orderId: "o_2", amount: 1 }), false);
});
