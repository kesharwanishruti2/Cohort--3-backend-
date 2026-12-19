// Task 09 · Derive, don't duplicate  [Easy]
// Practises: chapters 12 of the TypeScript notes
//
// The course type is nested several levels deep. The frontend team keeps copy-pasting pieces of
// it, and the copies drift. Derive every helper type from Course itself so there's one source of
// truth.
//
// Requirements:
//  - CourseKey: the union of Course's property names.
//  - Author, Module and Lesson: pointed at with indexed access, never written out by hand.
//  - LessonId: the type of a lesson's id, also derived.
//  - Implement totalDuration (sum of every lesson's minutes) and freeLessons.
//
// Done when: `npx tsc --noEmit` shows no errors for this file AND
//            `npx tsx tasks/09-derive-types.ts` prints only ✅

import assert from "node:assert/strict";
import { check, type Equal, type Expect } from "./_check.js";

export interface Course {
  id: string;
  title: string;
  price: number;
  author: { name: string; githubUsername: string };
  modules: {
    title: string;
    lessons: { id: string; title: string; durationMin: number; isFree: boolean }[];
  }[];
}

// TODO: derive each of these from Course. Don't write any shape by hand.
export type CourseKey = unknown;
export type Author = unknown;
export type Module = unknown;
export type Lesson = unknown;
export type LessonId = unknown;

// TODO: sum of all lessons' durationMin
export function totalDuration(course: Course): number {
  throw new Error("TODO");
}

// TODO: every lesson with isFree === true, across all modules
export function freeLessons(course: Course): Lesson[] {
  throw new Error("TODO");
}

// ─────────────── Tests: don't edit below this line ───────────────

type _types = [
  Expect<Equal<CourseKey, "id" | "title" | "price" | "author" | "modules">>,
  Expect<Equal<Author, { name: string; githubUsername: string }>>,
  Expect<Equal<Lesson, { id: string; title: string; durationMin: number; isFree: boolean }>>,
  Expect<Equal<Module["title"], string>>,
  Expect<Equal<LessonId, string>>,
];

const ts: Course = {
  id: "c_1", title: "TypeScript", price: 999,
  author: { name: "Ankur", githubUsername: "ankurdotio" },
  modules: [
    { title: "Basics", lessons: [{ id: "l1", title: "Why TS", durationMin: 12, isFree: true }, { id: "l2", title: "Inference", durationMin: 18, isFree: false }] },
    { title: "Generics", lessons: [{ id: "l3", title: "<T>", durationMin: 25, isFree: true }] },
  ],
};

await check("sums lesson minutes", () => assert.equal(totalDuration(ts), 55));
await check("finds free lessons", () => assert.deepEqual(freeLessons(ts).map((l) => l.id), ["l1", "l3"]));
