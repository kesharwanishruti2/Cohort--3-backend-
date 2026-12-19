// Task 07 · Parse a webhook without as  [Hard]
// Practises: chapters 11, 8, 9 of the TypeScript notes
//
// A payment gateway POSTs JSON to your server. Anyone can send anything to that URL, so the body
// is untrusted. Turn the raw string into a typed PaymentEvent using only narrowing: no as, no any,
// no !.
//
// Requirements:
//  - Invalid JSON throws Invalid webhook: body is not JSON.
//  - event must be "payment.captured" or "payment.failed".
//  - paymentId must be a string, and amountPaise a positive integer.
//  - email is optional, but if it's present it must be a string.
//  - Every other problem throws an Error whose message starts with Invalid webhook:.
//  - Return a new object with only the known fields, so extra junk in the body is dropped.
//
// Done when: `npx tsc --noEmit` shows no errors for this file AND
//            `npx tsx tasks/07-webhook-parser.ts` prints only ✅

import assert from "node:assert/strict";
import { check, type Equal, type Expect } from "./_check.js";

export type PaymentEvent = {
  event: "payment.captured" | "payment.failed";
  paymentId: string;
  amountPaise: number;
  email?: string;
};

// TODO: no `any`, no `as`, no `!`. Start from `unknown` and narrow.
export function parsePaymentEvent(body: string): PaymentEvent {
  throw new Error("TODO");
}

// ─────────────── Tests: don't edit below this line ───────────────

await check("parses a valid captured event", () => {
  const e = parsePaymentEvent('{"event":"payment.captured","paymentId":"pay_1","amountPaise":49900,"email":"a@x.com"}');
  assert.deepEqual(e, { event: "payment.captured", paymentId: "pay_1", amountPaise: 49900, email: "a@x.com" });
});
await check("email is optional and junk is dropped", () => {
  const e = parsePaymentEvent('{"event":"payment.failed","paymentId":"pay_2","amountPaise":100,"hack":true}');
  assert.deepEqual(e, { event: "payment.failed", paymentId: "pay_2", amountPaise: 100 });
});
await check("rejects bad input", () => {
  assert.throws(() => parsePaymentEvent("{oops"), /Invalid webhook: body is not JSON/);
  assert.throws(() => parsePaymentEvent("null"), /^Error: Invalid webhook:/);
  assert.throws(() => parsePaymentEvent('{"event":"payment.refunded","paymentId":"p","amountPaise":1}'), /Invalid webhook:/);
  assert.throws(() => parsePaymentEvent('{"event":"payment.captured","amountPaise":1}'), /Invalid webhook:/);
  assert.throws(() => parsePaymentEvent('{"event":"payment.captured","paymentId":"p","amountPaise":"100"}'), /Invalid webhook:/);
  assert.throws(() => parsePaymentEvent('{"event":"payment.captured","paymentId":"p","amountPaise":-5}'), /Invalid webhook:/);
  assert.throws(() => parsePaymentEvent('{"event":"payment.captured","paymentId":"p","amountPaise":5,"email":42}'), /Invalid webhook:/);
});
