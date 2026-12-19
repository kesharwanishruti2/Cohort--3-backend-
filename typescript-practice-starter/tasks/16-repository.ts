// Task 16 · Mini project: a generic in-memory repository  [Hard]
// Practises: chapters 14, 16, 10, 9 of the TypeScript notes
//
// Write the data layer once and reuse it for every entity. createRepository<T>() should work for
// courses, users or anything else with an id, without classes. The tests use it for courses, but
// nothing in your code may know about courses.
//
// Requirements:
//  - Repository<T> has: create(input) where input is T without id; findById(id) → T | undefined;
//    update(id, patch) where patch is any subset of T except id, throwing "<id> not found" if
//    missing; remove(id) → boolean; list(where?).
//  - list(where) returns items where every field given in where is === equal.
//  - Ids are generated as `${prefix}_${n}`, with n starting at 1.
//  - T must have id: string: createRepository<{ title: string }> is a type error.
//
// Done when: `npx tsc --noEmit` shows no errors for this file AND
//            `npx tsx tasks/16-repository.ts` prints only ✅

import assert from "node:assert/strict";
import { check, type Equal, type Expect } from "./_check.js";

// TODO 1: the Repository<T> type described in the task
export type Repository<T extends { id: string }> = unknown;

// TODO 2: implement. Store items in a Map<string, T> inside the function.
export function createRepository<T extends { id: string }>(prefix: string): Repository<T> {
  throw new Error("TODO");
}

// ─────────────── Tests: don't edit below this line ───────────────

interface Course { id: string; title: string; price: number; published: boolean }

const courses = createRepository<Course>("c");
const ts = courses.create({ title: "TypeScript", price: 999, published: true });
const k8s = courses.create({ title: "Kubernetes", price: 1999, published: false });

type _types = [
  Expect<Equal<typeof ts, Course>>,
  Expect<Equal<ReturnType<typeof courses.findById>, Course | undefined>>,
  Expect<Equal<ReturnType<typeof courses.list>, Course[]>>,
];

// Each line below must be a type error. (This function never runs; it only exists for the compiler.)
function mustNotCompile() {
  // @ts-expect-error the repository generates ids
  courses.create({ id: "x", title: "Docker", price: 499, published: true });
  // @ts-expect-error price must be a number
  courses.update(ts.id, { price: "free" });
  // @ts-expect-error ids can't be changed
  courses.update(ts.id, { id: "c_99" });
  // @ts-expect-error entities need an id
  createRepository<{ title: string }>("x");
}

await check("generates ids", () => assert.deepEqual([ts.id, k8s.id], ["c_1", "c_2"]));
await check("findById", () => {
  assert.equal(courses.findById("c_2")?.title, "Kubernetes");
  assert.equal(courses.findById("c_9"), undefined);
});
await check("update merges and keeps the id", () => {
  const updated = courses.update("c_2", { published: true });
  assert.deepEqual(updated, { id: "c_2", title: "Kubernetes", price: 1999, published: true });
  assert.throws(() => courses.update("c_9", { price: 1 }), /c_9 not found/);
});
await check("list filters by every given field", () => {
  courses.create({ title: "Docker", price: 499, published: false });
  assert.deepEqual(courses.list({ published: true }).map((c) => c.id), ["c_1", "c_2"]);
  assert.deepEqual(courses.list({ published: true, price: 999 }).map((c) => c.id), ["c_1"]);
  assert.equal(courses.list().length, 3);
});
await check("remove", () => {
  assert.equal(courses.remove("c_3"), true);
  assert.equal(courses.remove("c_3"), false);
});
