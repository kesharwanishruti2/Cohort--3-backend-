// Task 10 · Generic collection helpers  [Medium]
// Practises: chapters 14, 12, 9 of the TypeScript notes
//
// Every project ends up with a utils.ts full of array helpers. Write four of them generically, so
// they work for courses, users or chunks and the result types stay exact.
//
// Requirements:
//  - last(items) returns the last item, or undefined for an empty array.
//  - groupBy(items, getKey) groups items into a Record<string, T[]> using a key function.
//  - pluck(items, key) returns the values of one property, and an unknown key is a type error.
//  - uniqueBy(items, key) removes duplicates by a property, keeping the first one it sees.
//
// Done when: `npx tsc --noEmit` shows no errors for this file AND
//            `npx tsx tasks/10-generic-helpers.ts` prints only ✅

import assert from "node:assert/strict";
import { check, type Equal, type Expect } from "./_check.js";

// TODO: make all four generic. No `any`.
export function last(items) {
  throw new Error("TODO");
}

export function groupBy(items, getKey) {
  throw new Error("TODO");
}

export function pluck(items, key) {
  throw new Error("TODO");
}

export function uniqueBy(items, key) {
  throw new Error("TODO");
}

// ─────────────── Tests: don't edit below this line ───────────────

type Course = { id: string; track: string; price: number };
const courses: Course[] = [
  { id: "c1", track: "backend", price: 999 },
  { id: "c2", track: "genai", price: 1499 },
  { id: "c3", track: "backend", price: 499 },
  { id: "c1", track: "backend", price: 999 },
];

const lastNum = last([1, 2, 3]);
const prices = pluck(courses, "price");
const byTrack = groupBy(courses, (c) => c.track);
const unique = uniqueBy(courses, "id");

type _types = [
  Expect<Equal<typeof lastNum, number | undefined>>,
  Expect<Equal<typeof prices, number[]>>,
  Expect<Equal<typeof byTrack, Record<string, Course[]>>>,
  Expect<Equal<typeof unique, Course[]>>,
];

// Each line below must be a type error. (This function never runs; it only exists for the compiler.)
function mustNotCompile() {
  // @ts-expect-error "cost" is not a property of Course
  pluck(courses, "cost");
}

await check("last", () => {
  assert.equal(lastNum, 3);
  assert.equal(last([]), undefined);
});
await check("pluck", () => assert.deepEqual(prices, [999, 1499, 499, 999]));
await check("groupBy", () => assert.deepEqual(Object.keys(byTrack), ["backend", "genai"]));
await check("uniqueBy keeps the first", () => assert.deepEqual(pluck(unique, "id"), ["c1", "c2", "c3"]));
