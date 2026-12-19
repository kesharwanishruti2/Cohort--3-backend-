// Task 02 · Type a notification module  [Easy]
// Practises: chapters 6, 5 of the TypeScript notes
//
// The notification helpers have no types at all, so with strict on, every parameter is an error.
// Type the parameters, the callback and the rest parameter, and write one function type.
//
// Requirements:
//  - Logger is a function type: it receives a message string and returns nothing.
//  - buildNotification(userId, message, channel?, retries = 3): channel is an optional string and
//    retries is a number with a default.
//  - onDelivered's callback receives (userId: string, deliveredAt: Date) and returns nothing.
//  - notifyAll accepts any number of user id strings and returns how many there were.
//
// Done when: `npx tsc --noEmit` shows no errors for this file AND
//            `npx tsx tasks/02-notifications.ts` prints only ✅

import assert from "node:assert/strict";
import { check, type Equal, type Expect } from "./_check.js";

// TODO 1: a function type that receives a message (string) and returns nothing
export type Logger = unknown;

// TODO 2: type the parameters. `channel` is optional, `retries` defaults to 3
export function buildNotification(userId, message, channel, retries = 3) {
  return { userId, message, channel: channel ?? "email", retries };
}

// TODO 3: `cb` receives (userId: string, deliveredAt: Date) and returns nothing
export function onDelivered(userId: string, cb) {
  cb(userId, new Date());
}

// TODO 4: accept any number of user ids and return how many were notified
export function notifyAll(...userIds) {
  return userIds.length;
}

// ─────────────── Tests: don't edit below this line ───────────────

type _types = [
  Expect<Equal<Logger, (message: string) => void>>,
  Expect<Equal<ReturnType<typeof buildNotification>, { userId: string; message: string; channel: string; retries: number }>>,
  Expect<Equal<Parameters<typeof onDelivered>[1], (userId: string, deliveredAt: Date) => void>>,
  Expect<Equal<ReturnType<typeof notifyAll>, number>>,
];

// Each line below must be a type error. (This function never runs; it only exists for the compiler.)
function mustNotCompile() {
  // @ts-expect-error retries must be a number
  buildNotification("u_1", "hi", "sms", "3");
  // @ts-expect-error notifyAll only takes strings
  notifyAll("u_1", 2);
}

await check("defaults channel and retries", () => {
  assert.deepEqual(buildNotification("u_1", "Class starts in 10 min"), { userId: "u_1", message: "Class starts in 10 min", channel: "email", retries: 3 });
});
await check("calls the callback with a Date", () => {
  let got: unknown;
  onDelivered("u_7", (id, at) => { got = [id, at instanceof Date]; });
  assert.deepEqual(got, ["u_7", true]);
});
await check("counts user ids", () => {
  assert.equal(notifyAll("a", "b", "c"), 3);
});
