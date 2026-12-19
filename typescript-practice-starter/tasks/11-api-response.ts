// Task 11 · ApiResponse<T> and pagination  [Medium]
// Practises: chapters 14, 8, 7 of the TypeScript notes
//
// Every endpoint in your API returns the same envelope: either { success: true, data } or {
// success: false, error }. Build the generic types and the helpers every controller will use.
//
// Requirements:
//  - ApiResponse<T>: { success: true; data: T } or { success: false; error: string }.
//  - Paginated<T>: { items: T[]; page: number; pageSize: number; total: number }.
//  - ok(data) and fail(error) build responses. unwrap returns the data or throws Error(error).
//  - mapData(res, fn) transforms the data of a success and passes a failure through untouched.
//  - paginate(items, page, pageSize): pages start at 1.
//
// Done when: `npx tsc --noEmit` shows no errors for this file AND
//            `npx tsx tasks/11-api-response.ts` prints only ✅

import assert from "node:assert/strict";
import { check, type Equal, type Expect } from "./_check.js";

// TODO 1
export type ApiResponse<T> = unknown;

// TODO 2
export type Paginated<T> = unknown;

// TODO 3: type and implement
export function ok(data) {
  throw new Error("TODO");
}
export function fail(error) {
  throw new Error("TODO");
}
export function unwrap(res) {
  throw new Error("TODO");
}

// TODO 4: transform successful data, pass failures through
export function mapData(res, fn) {
  throw new Error("TODO");
}

// TODO 5: page starts at 1
export function paginate(items, page, pageSize) {
  throw new Error("TODO");
}

// ─────────────── Tests: don't edit below this line ───────────────

const list = ok([{ title: "TS" }, { title: "K8s" }]);
const titles = mapData(list, (courses) => courses.map((c) => c.title));
const failed: ApiResponse<string[]> = fail("Course not found");
const page2 = paginate(["a", "b", "c", "d", "e"], 2, 2);
const value = unwrap(ok(42));

type _types = [
  Expect<Equal<typeof list, ApiResponse<{ title: string }[]>>>,
  Expect<Equal<typeof titles, ApiResponse<string[]>>>,
  Expect<Equal<typeof page2, Paginated<string>>>,
  Expect<Equal<typeof value, number>>,
];

// Each line below must be a type error. (This function never runs; it only exists for the compiler.)
function mustNotCompile() {
  // @ts-expect-error a failure has no data
  const mixed: ApiResponse<string> = { success: false, data: "x" };
}

await check("mapData transforms success", () => assert.deepEqual(titles, { success: true, data: ["TS", "K8s"] }));
await check("mapData passes failures through", () => assert.deepEqual(mapData(failed, (x) => x.length), { success: false, error: "Course not found" }));
await check("unwrap throws the error message", () => assert.throws(() => unwrap(failed), /Course not found/));
await check("paginate", () => assert.deepEqual(page2, { items: ["c", "d"], page: 2, pageSize: 2, total: 5 }));
