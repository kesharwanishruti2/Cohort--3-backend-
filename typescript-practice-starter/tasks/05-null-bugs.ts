// Task 05 · Bug hunt: null and undefined  [Easy]
// Practises: chapters 9, 8 of the TypeScript notes
//
// This file compiles without a single error, and still has three runtime bugs. Each one comes from
// silencing TypeScript with ! or from using || where ?? was meant. Fix all three.
//
// Requirements:
//  - cityOf returns "Unknown" for users without an address, instead of crashing.
//  - projectLimit keeps a plan's maxProjects: 0 as 0, and defaults to 3 only when there is no
//    plan.
//  - getUser throws Error("User u_9 not found") for unknown ids, instead of returning undefined
//    disguised as a User.
//  - No non-null assertions (!) left in the file.
//
// Done when: `npx tsc --noEmit` shows no errors for this file AND
//            `npx tsx tasks/05-null-bugs.ts` prints only ✅

import assert from "node:assert/strict";
import { check, type Equal, type Expect } from "./_check.js";

export type User = {
  id: string;
  name: string;
  address?: { city: string };
  plan?: { maxProjects: number };
};

const users: User[] = [
  { id: "u_1", name: "Aman", address: { city: "Bhopal" }, plan: { maxProjects: 0 } },
  { id: "u_2", name: "Riya" },
];

// BUG 1: crashes for users without an address
export function cityOf(user: User): string {
  return user.address!.city;
}

// BUG 2: a plan with maxProjects 0 becomes 3
export function projectLimit(user: User): number {
  return user.plan?.maxProjects || 3;
}

// BUG 3: returns undefined (typed as User!) for unknown ids
export function getUser(id: string): User {
  return users.find((u) => u.id === id)!;
}

// ─────────────── Tests: don't edit below this line ───────────────

await check("cityOf handles a missing address", () => {
  assert.equal(cityOf(getUser("u_1")), "Bhopal");
  assert.equal(cityOf(getUser("u_2")), "Unknown");
});
await check("projectLimit keeps 0 and defaults to 3", () => {
  assert.equal(projectLimit(getUser("u_1")), 0);
  assert.equal(projectLimit(getUser("u_2")), 3);
});
await check("getUser throws for unknown ids", () => {
  assert.throws(() => getUser("u_9"), /User u_9 not found/);
});
